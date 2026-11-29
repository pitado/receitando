import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { slugOf } from "./sync-santa-receita.mjs";

const BASE = "https://santareceita.com.br";
const API = "https://api.receitando.miguelpita.com.br/api/recipe-submission-images/";
const BUCKET = "receitando-recipe-images";
const MAX = 12 * 1024 * 1024;
const LICENSE = "Reprodução de fotografias próprias autorizada pelo Santa Receita com crédito e link";
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

function flatten(value) {
  if (Array.isArray(value)) return value.flatMap(flatten);
  if (!value || typeof value !== "object") return [];
  return [value,...flatten(value["@graph"]),...flatten(value.mainEntity)];
}
function name(value) {
  return typeof value === "string" ? value.trim() : typeof value?.name === "string" ? value.name.trim() : "";
}
export function safeImageUrl(value) {
  try {
    const url = new URL(value,BASE);
    if (url.protocol !== "https:" || url.port || url.username || url.password) return null;
    // CDN constatado no JSON-LD da fonte e já utilizado pelas receitas do Receitando.
    if (url.hostname === "pqqojywezkftgvmkqxye.supabase.co" && /^\/storage\/v1\/object\/public\/recipe-images\/imported\/[a-f0-9]{64}$/i.test(url.pathname) && !url.search && !url.hash) return url.href;
    if (
      !["santareceita.com.br","www.santareceita.com.br"].includes(url.hostname) ||
      !/\.(jpe?g|png|webp)$/i.test(url.pathname) ||
      !/^\/(?:wp-content\/uploads\/|uploads\/|images\/|img\/|storage\/)/i.test(url.pathname) ||
      /(?:placeholder|default[-_]|logo[-_.]|avatar|favicon)/i.test(url.pathname)) return null;
    url.hash="";
    return url.href;
  } catch { return null; }
}
export function extractImage(html, expectedSlug) {
  const nodes = [];
  for (const block of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {nodes.push(...flatten(JSON.parse(block[1].trim())));} catch {}
  }
  const recipe = nodes.find(node=>[node["@type"]].flat().includes("Recipe"));
  if (process.argv.includes("--probe")) {
    console.log("Recipe image diagnostic:",JSON.stringify({name:recipe?.name,url:recipe?.url,image:recipe?.image}).slice(0,1500));
  }
  if (!recipe || !name(recipe.name) || !expectedSlug) return null;
  if (recipe.url && slugOf(recipe.url) !== expectedSlug) return null;
  for (const candidate of [recipe.image].flat()) {
    if (!candidate) continue;
    let data = typeof candidate === "string" ? {url:candidate} : candidate;
    if (data["@id"]) data = {...nodes.find(node=>node["@id"]===data["@id"]),...data};
    const url = safeImageUrl(data.contentUrl || data.url);
    if (!url) continue;
    const author = name(data.creator || data.author || data.copyrightHolder);
    const credit = name(data.creditText || data.copyrightNotice);
    // A autorização exclui fotos de terceiros. Créditos externos explícitos não entram.
    if ([author,credit].some(value=>value && !/^santa\s*receita$/i.test(value))) continue;
    if (data.license && !/santareceita\.com\.br/i.test(String(data.license))) continue;
    return {url,author:author || null,alt:name(recipe.name)};
  }
  return null;
}

export function imageType(bytes) {
  if (bytes.length < 16) return null;
  if (bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return {mime:"image/jpeg",ext:"jpg"};
  if (bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return {mime:"image/png",ext:"png"};
  if (bytes.toString("ascii",0,4)==="RIFF" && bytes.toString("ascii",8,12)==="WEBP") return {mime:"image/webp",ext:"webp"};
  return null;
}

async function boundedBody(response,limit) {
  if (Number(response.headers.get("content-length"))>limit || !response.body) throw new Error("Tamanho ou corpo inválido");
  const reader=response.body.getReader(); const parts=[]; let size=0;
  try {
    while (true) {
      const {done,value}=await reader.read(); if(done)break;
      size+=value.length; if(size>limit)throw new Error("Arquivo excede limite");
      parts.push(Buffer.from(value));
    }
    return Buffer.concat(parts);
  } finally {await reader.cancel().catch(()=>{});}
}

async function sourceFetch(url,kind) {
  const valid = kind==="image" ? safeImageUrl(url) : slugOf(url) ? url : null;
  if(!valid)throw new Error("URL fora da fonte autorizada");
  let current=valid;
  for(let redirect=0;redirect<3;redirect++){
    const r=await fetch(current,{redirect:"manual",signal:AbortSignal.timeout(25000),headers:{"User-Agent":"ReceitandoCatalogSync/1.0 (+https://receitando.miguelpita.com.br)"}});
    if(r.status>=300&&r.status<400){
      const target=new URL(r.headers.get("location"),current).href;
      await r.body?.cancel();
      if(kind==="image" ? !safeImageUrl(target) : slugOf(target)!==slugOf(valid))throw new Error("Redirecionamento fora da fonte");
      current=target;continue;
    }
    if(!r.ok){await r.body?.cancel();throw new Error("HTTP "+r.status);}
    return r;
  }
  throw new Error("Excesso de redirecionamentos");
}

async function upload(bytes,type,key) {
  const account=process.env.CLOUDFLARE_ACCOUNT_ID;
  const token=process.env.CLOUDFLARE_API_TOKEN;
  if(!/^[a-f0-9]{32}$/i.test(account||"")||!token)throw new Error("Credenciais R2 ausentes");
  const response=await fetch("https://api.cloudflare.com/client/v4/accounts/"+account+"/r2/buckets/"+BUCKET+"/objects/"+key,{
    method:"PUT",headers:{Authorization:"Bearer "+token,"Content-Type":type.mime},body:bytes,signal:AbortSignal.timeout(45000)
  });
  if(!response.ok)throw new Error("R2 upload HTTP "+response.status);
  await response.body?.cancel();
  const url=API+key;
  const check=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(25000)});
  if(!check.ok || !check.headers.get("content-type")?.startsWith(type.mime)){await check.body?.cancel();throw new Error("Imagem indisponível pela API HTTP "+check.status);}
  const served=await boundedBody(check,MAX);
  if(!served.equals(bytes))throw new Error("Imagem publicada difere do arquivo original");
  return url;
}

async function main() {
  const apply=process.argv.includes("--apply");
  const probe=process.argv.includes("--probe");
  const max=Number(process.env.SANTA_IMAGE_LIMIT||"500");
  if(!Number.isSafeInteger(max)||max<1||max>2000)throw new Error("Limite inválido");
  if(apply && (!process.env.POSTGRES_IMPORT_URL || process.env.ALLOW_SANTA_IMAGE_WRITE!=="true"))throw new Error("Credenciais ou autorização de escrita ausentes");
  let client;
  const stats={mode:apply?"apply":probe?"probe":"dry-run",pending:0,processed:0,updated:0,valid:0,skipped:0,errors:0};
  try{
    let rows;
    if(probe)rows=[{id:"probe",title:"Patê de Peixe Defumado",source_url:BASE+"/pate-de-peixe-defumado"}];
    else{
      if(!process.env.POSTGRES_IMPORT_URL)throw new Error("NEON_IMPORT_URL ausente");
      const {Client}=await import("pg");
      client=new Client({connectionString:process.env.POSTGRES_IMPORT_URL});
      await client.connect();
      const data=await client.query("SELECT id,title,source_url FROM recipes WHERE external_source='santareceita.com.br' AND image_url IS NULL AND source_url IS NOT NULL ORDER BY imported_at DESC NULLS LAST,id LIMIT $1",[max]);
      rows=data.rows;
    }
    stats.pending=rows.length;
    for(const row of rows){
      await pause(750);
      stats.processed++;
      try{
        const slug=slugOf(row.source_url);if(!slug){stats.skipped++;continue;}
        const page=await sourceFetch(row.source_url,"page");
        const html=(await boundedBody(page,3*1024*1024)).toString("utf8");
        const image=extractImage(html,slug);
        if(!image){stats.skipped++;console.log("Sem foto elegível:",slug);continue;}
        const bytes=await boundedBody(await sourceFetch(image.url,"image"),MAX);
        const type=imageType(bytes);
        if(!type){stats.skipped++;console.log("Formato não suportado:",slug);continue;}
        stats.valid++;
        if(apply){
          // Prefixo já servido pelo Worker; subpasta exclusiva do catálogo.
          const key="submissions/catalog/santa-receita/"+createHash("sha256").update(bytes).digest("hex")+"."+type.ext;
          // O CDN autorizado já consta na configuração de imagens e CSP do frontend.
          // Reutilizar a URL validada evita duplicar centenas de objetos e dependência de escrita R2.
          const url=new URL(image.url).hostname==="pqqojywezkftgvmkqxye.supabase.co" ? image.url : await upload(bytes,type,key);
          const updated=await client.query("UPDATE recipes SET image_url=$1,image_source='Santa Receita',image_author=$2,image_page_url=$3,image_license=$4,image_alt=$5,updated_at=$6 WHERE id=$7 AND image_url IS NULL AND external_source='santareceita.com.br'",[url,image.author,row.source_url,LICENSE,row.title,new Date().toISOString(),row.id]);
          stats.updated+=updated.rowCount;
        }
        console.log("Foto validada:",slug);
      }catch(error){
        stats.errors++;
        console.error("Falha em",row.id,error.message);
        if(/R2 upload HTTP (401|403)|Credenciais R2/.test(error.message))throw new Error("A credencial Cloudflare não permite gravar objetos no R2");
      }
      if(stats.processed%25===0)console.log(JSON.stringify(stats));
    }
    console.log(JSON.stringify(stats));
    if(probe && stats.valid!==1)throw new Error("A foto de teste não passou na validação");
    if(stats.errors)throw new Error("Algumas fotos falharam; reexecução segura");
  }finally{if(client)await client.end();}
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(error=>{console.error(error.message);process.exitCode=1;});
