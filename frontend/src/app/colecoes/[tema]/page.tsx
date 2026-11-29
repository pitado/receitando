import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { recipeCollections } from "@/lib/recipe-collections";
import { getRecipeBySlug } from "@/services/recipes.service";
import { ApiError } from "@/services/api-client";
import { RecipeDiscoveryCards } from "@/components/recipe/RecipeDiscoveryCards";

type Props = { params: Promise<{ tema: string }> };
export function generateStaticParams() {
  return recipeCollections.map(item => ({ tema: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tema } = await params;
  const collection = recipeCollections.find(item => item.slug === tema);
  if (!collection) return { robots: { index: false, follow: true } };
  const url = `https://receitando.miguelpita.com.br/colecoes/${tema}`;
  return { title: collection.title, description: collection.description,
    alternates: { canonical: url },
    openGraph: { title: collection.title + " | Receitando", description: collection.description, url, type: "website", siteName: "Receitando", locale: "pt_BR" } };
}
export default async function CollectionPage({ params }: Props) {
  const { tema } = await params;
  const collection = recipeCollections.find(item => item.slug === tema);
  if (!collection) notFound();
  const recipes = (await Promise.all(collection.recipes.map(async item => {
    try { return await getRecipeBySlug(item.slug); }
    catch (error) { if (error instanceof ApiError && error.status === 404) return null; throw error; }
  }))).filter(item => item !== null);
  if (!recipes.length) notFound();
  return <div className="container page-shell">
    <nav aria-label="Navegação estrutural"><Link href="/receitas">Receitas</Link> / {collection.title}</nav>
    <h1>{collection.title}</h1>
    <p>{collection.intro}</p>
    <RecipeDiscoveryCards recipes={recipes} />
    <p>Tem outros ingredientes? <Link href="/combinar">Descubra o que cozinhar com o que você tem em casa.</Link></p>
    <nav aria-label="Outras coleções"><h2>Explore outras receitas</h2><ul>{recipeCollections.filter(item => item.slug !== tema).map(item => <li key={item.slug}><Link href={`/colecoes/${item.slug}`}>{item.title}</Link></li>)}</ul></nav>
  </div>;
}
export const dynamic = "force-dynamic";
