import test from "node:test";
import assert from "node:assert/strict";
import { safeImageUrl, extractImage, imageType } from "./sync-santa-images.mjs";
const url="https://santareceita.com.br/wp-content/uploads/2026/11/pate.jpg";
const html=image=>'<script type="application/ld+json">'+JSON.stringify({"@type":"Recipe",name:"Patê",image})+'</script>';
test("extracts only images associated with the recipe",()=>{
  assert.equal(extractImage(html([url]),"pate-de-peixe").url,url);
  assert.equal(extractImage(html({url,creator:{name:"Terceiro"}}),"pate-de-peixe"),null);
  assert.equal(extractImage(html({url,creator:{name:"Santa Receita"}}),"pate-de-peixe").author,"Santa Receita");
  assert.equal(extractImage("<p>sem receita</p>","pate-de-peixe"),null);
});
test("rejects external, non-image and placeholder URLs",()=>{
  for(const u of ["http://santareceita.com.br/wp-content/uploads/a.jpg","https://santareceita.com.br.evil.test/wp-content/uploads/a.jpg","https://santareceita.com.br/wp-content/uploads/logo.png","https://santareceita.com.br/wp-content/uploads/a.svg","https://santareceita.com.br/admin/a.jpg"])assert.equal(safeImageUrl(u),null);
});
test("validates image binary signatures",()=>{
  assert.equal(imageType(Buffer.alloc(50)),null);
  assert.equal(imageType(Buffer.concat([Buffer.from([255,216,255]),Buffer.alloc(20)])).ext,"jpg");
});

test("accepts only the verified CDN path and content hash",()=>{
  const cdn="https://pqqojywezkftgvmkqxye.supabase.co/storage/v1/object/public/recipe-images/imported/"+"a".repeat(64);
  assert.equal(safeImageUrl(cdn),cdn);
  assert.equal(extractImage(html([cdn]),"pate-de-peixe").url,cdn);
  assert.equal(safeImageUrl(cdn+"?x=1"),null);
  assert.equal(safeImageUrl(cdn.replace("/imported/","/other/")),null);
});
