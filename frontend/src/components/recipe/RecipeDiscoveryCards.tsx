import Image from "next/image";
import Link from "next/link";
import type { RecipeLink } from "@/lib/recipe-collections";
import styles from "./RecipeDiscoveryCards.module.css";

type DiscoveryRecipe = RecipeLink & { imageUrl?: string | null; prepMinutes?: number };
export function RecipeDiscoveryCards({ recipes }: { recipes: DiscoveryRecipe[] }) {
  return <ul className={styles.grid}>{recipes.map(recipe => (
    <li key={recipe.slug} className={styles.card}>
      <Link href={`/receitas/${encodeURIComponent(recipe.slug)}`} className={styles.link}>
        {recipe.imageUrl ? <div className={styles.image}><Image src={recipe.imageUrl} alt={recipe.title} fill sizes="(min-width: 900px) 25vw, (min-width: 600px) 45vw, 100vw" /></div> : null}
        <strong>{recipe.title}</strong>
        {recipe.prepMinutes && recipe.prepMinutes > 0 ? <span>{recipe.prepMinutes} min</span> : null}
        <span>Ver receita →</span>
      </Link>
    </li>
  ))}</ul>;
}
