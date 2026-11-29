import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Receitas por ingredientes: o que cozinhar com o que você tem?",
  description: "Informe os ingredientes que você tem em casa e descubra quais receitas consegue preparar, o que ainda falta e novas ideias para aproveitar seus alimentos.",
  alternates: { canonical: "https://receitando.miguelpita.com.br/combinar" },
  openGraph: {
    title: "Receitas por ingredientes | Receitando",
    description: "Informe o que você tem em casa e descubra quais receitas consegue preparar.",
    url: "https://receitando.miguelpita.com.br/combinar",
    type: "website", locale: "pt_BR", siteName: "Receitando",
  },
  robots: { index: true, follow: true },
};

import { IngredientMatcher } from "@/components/ingredient/IngredientMatcher";

import styles from "./page.module.css";

type CombinePageProps = {
  searchParams: Promise<{
    ingredientes?: string | string[];
  }>;
};

function parseIngredients(value?: string | string[]): string[] {
  const rawValue = Array.isArray(value) ? value[0] : value;
  if (!rawValue) return [];

  return rawValue
    .split(",")
    .map((ingredient) => ingredient.trim())
    .filter(Boolean)
    .slice(0, 30);
}

export default async function CombinePage({ searchParams }: CombinePageProps) {
  const params = await searchParams;
  const initialIngredients = parseIngredients(params.ingredientes);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>
            O que dá pra <span>fazer?</span>
          </h1>
          <p className={styles.description}>
            Conte o que tem em casa e descubra as receitas que mais combinam com a sua cozinha agora.
          </p>
          <details className={styles.explainer}>
            <summary>Como calculamos a compatibilidade?</summary>
            <p>
              Comparamos os ingredientes obrigatórios da receita com a sua lista. Itens básicos como água, sal, pimenta e óleo não reduzem a pontuação quando estão marcados como básicos no catálogo. Quantidades e unidades ainda não entram no cálculo.
            </p>
          </details>
        </div>
      </section>

      <section className={styles.matcherSection}>
        <div className={styles.container}>
          <IngredientMatcher initialIngredients={initialIngredients} />
        </div>
      </section>
    </div>
  );
}
