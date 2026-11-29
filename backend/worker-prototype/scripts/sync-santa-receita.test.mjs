import test from "node:test";
import assert from "node:assert/strict";
import { ingredient, links, parseRecipe, slugOf } from "./sync-santa-receita.mjs";

test("catalog discovery deduplicates and rejects external links and pagination",()=>{
  assert.deepEqual(links('<a href="/bolo-de-milho/">Bolo</a><a href="https://santareceita.com.br/bolo-de-milho">Bolo</a><a href="/pagina/2">Next</a><a href="https://other.test/bolo-de-milho">Other</a>'),["bolo-de-milho"]);
  assert.equal(slugOf("https://santareceita.com.br/bolo-de-milho?utm=1"),null);
});
test("canonical ingredient strips quantity and unit but preserves original text",()=>{
  assert.deepEqual(ingredient("1 xícara (chá) de açúcar (200g)"),{raw:"1 xícara (chá) de açúcar (200g)",name:"açúcar",normalized:"acucar",optional:0});
});
test("recipe schema extracts nested instructions, attribution and real time",()=>{
  const html='<script type="application/ld+json">'+JSON.stringify({"@graph":[{"@type":"Recipe",name:"Bolo de teste",description:"Bolo",recipeIngredient:["2 ovos","100g de farinha"],recipeInstructions:[{"@type":"HowToSection",itemListElement:[{"@type":"HowToStep",text:"Misture."},{"@type":"HowToStep",text:"Asse."}]}],totalTime:"PT1H15M",recipeYield:"8 porções",author:{name:"Autor"},recipeCategory:"Bolos"}]})+'</script>';
  const r=parseRecipe(html,"bolo-de-teste");
  assert.equal(r.minutes,75);
  assert.equal(r.servings,8);
  assert.equal(r.author,"Autor");
  assert.deepEqual(r.instructions,["Misture.","Asse."]);
  assert.equal(r.ingredients[1].normalized,"farinha");
  assert.equal(r.url,"https://santareceita.com.br/bolo-de-teste");
});
test("incomplete or non-recipe pages never import",()=>{
  assert.equal(parseRecipe("<h1>Contato</h1>","fale-conosco"),null);
  assert.equal(parseRecipe('<script type="application/ld+json">{"@type":"Recipe","name":"Bolo"}</script>',"bolo"),null);
});
