export interface RecipeLink { slug: string; title: string }
export interface RecipeCollection {
  slug: string;
  title: string;
  description: string;
  intro: string;
  recipes: RecipeLink[];
}

const recipe = (slug: string, title: string): RecipeLink => ({ slug: "santa-receita-" + slug, title });

export const recipeCollections: RecipeCollection[] = [
  {
    slug: "inhame", title: "Receitas com inhame",
    description: "Descubra como preparar inhame em receitas como cuscuz com coco e purê. Veja ingredientes e modo de preparo.",
    intro: "O inhame pode entrar tanto em preparações doces como em acompanhamentos salgados. Experimente estas ideias e confira os ingredientes de cada prato antes de começar.",
    recipes: [recipe("cuscuz-de-inhame-com-coco","Cuscuz de Inhame com Coco"),recipe("pure-de-inhame","Purê de Inhame")],
  },
  {
    slug: "coco", title: "Receitas com coco",
    description: "Encontre receitas com coco, de cuscuz a beijinho e bala de coco. Confira ideias para preparar em casa.",
    intro: "Coco ralado, leite de coco e outras formas do ingrediente podem trazer textura e sabor a doces e preparações do dia a dia. Confira as versões indicadas em cada receita.",
    recipes: [recipe("cuscuz-de-inhame-com-coco","Cuscuz de Inhame com Coco"),recipe("bala-de-coco-macia","Bala de Coco Macia"),recipe("beijinho-doce","Beijinho Doce"),recipe("baba-de-moca","Baba de Moça"),recipe("arroz-doce-com-leite-condensado","Arroz Doce com Leite Condensado"),recipe("batida-de-coco","Batida de Coco")],
  },
  {
    slug: "maizena", title: "Receitas com maizena (amido de milho)",
    description: "Veja receitas com amido de milho, como brevidade, bolo de maizena e lanche na sanduicheira.",
    intro: "O amido de milho é usado para dar leveza a massas e engrossar preparações. Descubra receitas com esse ingrediente e confira as quantidades no modo de preparo.",
    recipes: [recipe("bolo-brevidade-de-maizena","Bolo Brevidade de Maizena"),recipe("brevidade-de-maizena","Brevidade de Maizena"),recipe("bolo-nuvem-de-maizena","Bolo Nuvem de Maizena"),recipe("bolo-de-maizena-de-liquidificador","Bolo de Maizena de Liquidificador"),recipe("lanche-de-maizena-na-sanduicheira","Lanche de Maizena na Sanduicheira")],
  },
  {
    slug: "arroz", title: "Receitas com arroz",
    description: "Descubra ideias de pratos com arroz, desde arroz carreteiro até arroz doce e refeições de uma panela.",
    intro: "O arroz pode ser a base de um prato principal ou de uma sobremesa. Confira se cada receita pede arroz cru ou já cozido antes de aproveitar o que tem em casa.",
    recipes: [recipe("almoco-em-uma-so-panela","Almoço em uma só Panela"),recipe("arroz-carreteiro","Arroz Carreteiro"),recipe("arroz-agrega","Arroz Agrega"),recipe("arroz-doce-caramelizado","Arroz Doce Caramelizado"),recipe("arroz-doce-cremoso-com-acucar-queimado","Arroz Doce Cremoso com Açúcar Queimado")],
  },
  {
    slug: "frango", title: "Receitas com frango",
    description: "Encontre ideias com frango para almoço e jantar, incluindo empadão, escondidinho, frango assado e airfryer.",
    intro: "Do forno à airfryer, estas preparações oferecem diferentes formas de usar frango. Escolha conforme o corte e os ingredientes disponíveis na sua cozinha.",
    recipes: [recipe("empadao-de-frango-cremoso","Empadão de Frango Cremoso"),recipe("escondidinho-de-frango","Escondidinho de Frango"),recipe("espetinho-de-frango-grelhado","Espetinho de Frango Grelhado"),recipe("frango-assado-com-alho-e-gengibre","Frango Assado com Alho e Gengibre"),recipe("frango-empanado-na-airfryer","Frango Empanado na Airfryer")],
  },
  {
    slug: "natal", title: "Receitas de Natal para a ceia",
    description: "Planeje a ceia de Natal com receitas de lombo, farofa, sobremesas, rabanada, bolotone e chocotone.",
    intro: "Monte a ceia escolhendo um prato principal, acompanhamentos e sobremesas. Confira as receitas disponíveis, seus ingredientes e o modo de preparo para organizar a lista de compras.",
    recipes: [recipe("lombo-assado-receita-de-natal","Lombo Assado (Receita de Natal)"),recipe("farofa-de-maracuja-receita-de-natal-e-ano-novo","Farofa de Maracujá (Receita de Natal e Ano Novo)"),recipe("tender-com-molho-de-mel-e-mostarda-receita-de-natal","Tender com Molho de Mel e Mostarda (Receita de Natal)"),recipe("rabanada-na-frigideira","Rabanada na Frigideira"),recipe("bolotone-fofinho","Bolotone Fofinho"),recipe("chocotone-delicioso","Chocotone Delicioso"),recipe("bolo-panetone","Bolo Panetone"),recipe("pave-de-nozes-receita-de-natal","Pavê de Nozes (Receita de Natal)")],
  },
];

export function collectionsForRecipe(slug: string) {
  return recipeCollections.filter(collection => collection.recipes.some(item => item.slug === slug));
}

export function relatedFromCollections(slug: string): RecipeLink[] {
  const seen = new Set([slug]);
  return collectionsForRecipe(slug).flatMap(collection => collection.recipes).filter(item => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  }).slice(0, 6);
}
