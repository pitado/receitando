import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";

const BASE = "https://santareceita.com.br";
const SOURCE = "santareceita.com.br";
const LICENSE = "Reprodução autorizada pelo Santa Receita com crédito e link da receita";
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

export function slugOf(value) {
  try {
    const url = new URL(value, BASE);
    if (url.origin !== BASE || url.search || url.hash) return null;
    const slug = url.pathname.replace(/^\/|\/$/g, "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(slug)) return null;
    if (/^(politica-de-privacidade|termos-de-uso|sobre-nos|fale-conosco)$/.test(slug)) return null;
    return slug;
  } catch { return null; }
}

export function normalize(value) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim();
}
function clean(value) {
  return typeof value === "string" ? value.replace(/<[^>]*>/g, " ")
    .replace(/&(?:nbsp|amp|quot|apos|lt|gt);/g, entity => ({
      "&nbsp;":" ", "&amp;":"&", "&quot;":'"', "&apos;":"'", "&lt;":"<", "&gt;":">"
    })[entity]).replace(/&#(\d+);/g, (all, n) => {
      const code = Number(n); return code <= 0x10ffff ? String.fromCodePoint(code) : all;
    }).replace(/\s+/g, " ").trim() : "";
}
export function links(html) {
  const result = new Set();
  for (const match of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const slug = slugOf(match[1]); if (slug) result.add(slug);
  }
  return [...result];
}
function nodes(value) {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (!value || typeof value !== "object") return [];
  return [value, ...nodes(value["@graph"]), ...nodes(value.mainEntity)];
}
function steps(value) {
  if (Array.isArray(value)) return value.flatMap(steps);
  if (typeof value === "string") return value.split(/\r?\n/).map(clean).filter(Boolean);
  if (!value || typeof value !== "object") return [];
  return value.itemListElement ? steps(value.itemListElement) : steps(value.text);
}
function duration(value) {
  const m = typeof value === "string" && /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(value);
  return m ? Number(m[1] || 0)*60 + Number(m[2] || 0) + Math.ceil(Number(m[3] || 0)/60) : 0;
}
export function ingredient(raw) {
  const original = clean(raw);
  let name = original.replace(/\s*\(\d+(?:[.,]\d+)?\s*(?:g|kg|ml|l)\)\s*$/i, "");
  name = name.replace(/^\s*(?:\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?|[½¼¾])(?:\s+(?:e\s+)?\d+\s*\/\s*\d+)?\s*/i, "");
  name = name.replace(/^(?:(?:xícaras?|xic(?:ara)?s?|colher(?:es)?|colheres|copo(?:s)?|lata(?:s)?|caixa(?:s)?|pacote(?:s)?|pitada(?:s)?|unidade(?:s)?|dentes?|fatias?|gramas?|quilos?|kg|g|ml|litros?|l)\b\s*(?:\([^)]*\))?\s*(?:de\s+)?)/i, "");
  name = name.replace(/\s+(?:a gosto|quanto baste|para untar|opcional)$/i, "").trim();
  const normalized = normalize(name);
  if (!normalized || normalized.length > 160 || !/[a-z]/.test(normalized)) return null;
  return { raw: original, name, normalized, optional: /\bopcional\b/i.test(original) ? 1 : 0 };
}
export function parseRecipe(html, slug) {
  let candidates = [];
  for (const match of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { candidates.push(...nodes(JSON.parse(match[1].trim()))); } catch { /* outros blocos podem ser válidos */ }
  }
  const recipe = candidates.find(x => [x["@type"]].flat().includes("Recipe"));
  if (!recipe) return null;
  const title = clean(recipe.name);
  const raw = Array.isArray(recipe.recipeIngredient) ? recipe.recipeIngredient : [];
  const ingredients = raw.map(ingredient);
  const instructions = steps(recipe.recipeInstructions);
  if (!title || title.length > 250 || ingredients.length < 2 || ingredients.some(x => !x) || !instructions.length) return null;
  const category = clean([recipe.recipeCategory].flat()[0]) || "Receitas";
  const author = [recipe.author].flat()[0];
  const authorName = clean(typeof author === "object" ? author?.name : author) || "Santa Receita";
  const yieldText = clean(String([recipe.recipeYield].flat()[0] ?? ""));
  const servings = /^\s*(\d+)(?:\s*(?:porções|porção|pessoas|unidades))?\s*$/i.exec(yieldText);
  const minutes = duration(recipe.totalTime) || duration(recipe.prepTime) + duration(recipe.cookTime);
  return { slug, title, description: clean(recipe.description) || title, ingredients, instructions,
    category, author: authorName, servings: servings ? Number(servings[1]) : 0, minutes,
    url: BASE + "/" + slug };
}

async function get(url) {
  if (new URL(url).origin !== BASE) throw new Error("Domínio não autorizado");
  await delay(750);
  for (let i=0;i<3;i++) {
    try {
      const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000),
        headers: { "User-Agent": "ReceitandoCatalogSync/1.0 (+https://receitando.miguelpita.com.br)" } });
      if (r.status >= 300 && r.status < 400) {
        const target = new URL(r.headers.get("location"), url);
        if (target.origin !== BASE || target.pathname.replace(/\/$/, "") !== new URL(url).pathname.replace(/\/$/, "")) throw new Error("Redirecionamento inesperado");
        const redirected = await fetch(target, { redirect:"error", signal: AbortSignal.timeout(20000) });
        if (!redirected.ok) throw new Error("HTTP "+redirected.status);
        return await redirected.text();
      }
      if (!r.ok) throw new Error("HTTP "+r.status);
      return await r.text();
    } catch (e) { if (i===2) throw e; await delay(2000*(i+1)); }
  }
}

async function insert(client, recipe) {
  await client.query("BEGIN");
  try {
    const id = "santa-"+recipe.slug, slug = "santa-receita-"+recipe.slug;
    const inserted = await client.query(
      "INSERT INTO recipes (id,slug,title,description,instructions,prep_minutes,servings,meal_type,difficulty,source_type,source_name,external_source,external_id,external_category,source_url,source_author,source_license,source_language,imported_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'FACIL','OPEN_DATASET','Santa Receita',$9,$10,$8,$11,$12,$13,'pt-BR',$14) ON CONFLICT DO NOTHING RETURNING id",
      [id,slug,recipe.title,recipe.description,recipe.instructions.map((s,i)=>(i+1)+". "+s).join("\n"),recipe.minutes,recipe.servings,recipe.category,SOURCE,recipe.slug,recipe.url,recipe.author,LICENSE,new Date().toISOString()]);
    if (!inserted.rowCount) { await client.query("ROLLBACK"); return false; }
    const grouped = new Map();
    for (const ing of recipe.ingredients) {
      const existing = await client.query(
        "SELECT id FROM ingredients WHERE normalized_name=$1 UNION ALL SELECT ingredient_id FROM ingredient_aliases WHERE normalized_alias=$1 LIMIT 1", [ing.normalized]);
      let ingredientId = existing.rows[0]?.id;
      if (!ingredientId) {
        const created = await client.query("INSERT INTO ingredients (id,name,normalized_name,category) VALUES ($1,$2,$3,'outros') ON CONFLICT (normalized_name) DO UPDATE SET normalized_name=EXCLUDED.normalized_name RETURNING id",
          [randomUUID(),ing.name,ing.normalized]);
        ingredientId = created.rows[0].id;
      }
      const previous = grouped.get(ingredientId);
      grouped.set(ingredientId, previous ? {raw:previous.raw+"; "+ing.raw,optional:Math.min(previous.optional,ing.optional)} : ing);
    }
    for (const [ingredientId, ing] of grouped) {
      await client.query("INSERT INTO recipe_ingredients (id,recipe_id,ingredient_id,optional,raw_text) VALUES ($1,$2,$3,$4,$5)",
        [randomUUID(),id,ingredientId,ing.optional,ing.raw]);
    }
    await client.query("COMMIT"); return true;
  } catch (error) { await client.query("ROLLBACK"); throw error; }
}

async function main() {
  const apply = process.argv.includes("--apply");
  const pageLimit = Number(process.env.SANTA_PAGES || "64");
  const maxNew = Number(process.env.SANTA_MAX_NEW || "50");
  if (!Number.isSafeInteger(pageLimit) || pageLimit<1 || pageLimit>100 ||
      !Number.isSafeInteger(maxNew) || maxNew<1 || maxNew>1000) throw new Error("Limites inválidos");
  if (apply && (!process.env.POSTGRES_IMPORT_URL || process.env.ALLOW_SANTA_WRITE!=="true")) throw new Error("Escrita exige credencial e autorização explícita");
  let client;
  const known = new Set();
  const stats = {mode:apply?"apply":"dry-run",discovered:0,existing:0,valid:0,inserted:0,skipped:0,errors:0};
  try {
    if (process.env.POSTGRES_IMPORT_URL) {
      const {Client} = await import("pg");
      client = new Client({connectionString:process.env.POSTGRES_IMPORT_URL});
      await client.connect();
      const data = await client.query("SELECT external_id,source_url,slug FROM recipes WHERE external_source=$1 OR source_name='Santa Receita'",[SOURCE]);
      for (const r of data.rows) {
        if (r.external_id) known.add(r.external_id.replace(/\/$/,""));
        if (r.source_url) known.add(slugOf(r.source_url));
        if (r.slug?.startsWith("santa-receita-")) known.add(r.slug.slice(14));
      }
    }
    const found = new Set();
    for (let page=1;page<=pageLimit;page++) {
      const html = await get(BASE+(page===1?"/":"/pagina/"+page));
      const pageLinks=links(html);
      if (!pageLinks.length) throw new Error("Nenhum link encontrado na página "+page);
      pageLinks.forEach(slug=>found.add(slug));
    }
    stats.discovered=found.size;
    for (const slug of found) {
      if (known.has(slug)) {stats.existing++;continue;}
      if (stats.valid>=maxNew) break;
      try {
        const recipe=parseRecipe(await get(BASE+"/"+slug),slug);
        if (!recipe) { stats.skipped++; console.log("Sem Recipe JSON-LD válido:",slug); continue; }
        stats.valid++;
        if (apply && await insert(client,recipe)) stats.inserted++;
        console.log(apply?"Processada:":"Validada:",slug);
      } catch (error) { stats.errors++; console.error("Falha em",slug, error.message); }
    }
    console.log(JSON.stringify(stats));
    if (!stats.valid && found.size>stats.existing) throw new Error("Nenhuma nova receita validada; confira o formato do site");
    if (stats.errors) throw new Error("Importação parcial: confira os erros e execute novamente");
  } finally { if (client) await client.end(); }
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  main().catch(error=>{console.error(error.message);process.exitCode=1;});
}
