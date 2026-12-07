import type { Metadata } from "next";

import { RecipesCatalog } from "@/components/recipe/RecipesCatalog";
import { ApiError } from "@/services/api-client";
import { listRecipes } from "@/services/recipes.service";
import type {
  RecipeCatalogResponse,
  RecipeCatalogSort,
  RecipeDifficulty,
} from "@/types/recipe";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Receitas fáceis e rápidas para o dia a dia",
  description: "Explore receitas fáceis, rápidas, doces e salgadas. Encontre ingredientes, tempo de preparo e passo a passo para cozinhar em casa.",
  alternates: { canonical: "https://receitando.miguelpita.com.br/receitas" },
  openGraph: {
    title: "Receitas fáceis e rápidas para o dia a dia | Receitando",
    description: "Explore receitas doces e salgadas, com ingredientes e modo de preparo.",
    url: "https://receitando.miguelpita.com.br/receitas",
    type: "website", locale: "pt_BR", siteName: "Receitando",
  },
};

const INITIAL_RECIPE_LIMIT = 36;

type RecipesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function difficultyFrom(value: string): RecipeDifficulty | undefined {
  const normalized = value.toUpperCase();
  return normalized === "FACIL" || normalized === "MEDIA" || normalized === "DIFICIL"
    ? normalized
    : undefined;
}

function sortFrom(value: string, hasQuery: boolean): RecipeCatalogSort {
  const allowed: RecipeCatalogSort[] = [
    "relevance",
    "recent",
    "popular",
    "quick",
    "title",
  ];
  if (allowed.includes(value as RecipeCatalogSort)) {
    if (value === "relevance" && !hasQuery) return "recent";
    return value as RecipeCatalogSort;
  }
  return hasQuery ? "relevance" : "recent";
}

function positiveNumber(value: string): number | undefined {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function getCatalogError(error: unknown): string {
  if (error instanceof ApiError && error.kind === "connection") {
    return "Não foi possível carregar o catálogo. Confira se a API está ligada e tente novamente.";
  }
  return "Não foi possível carregar o catálogo agora. Tente novamente.";
}

function emptyCatalog(
  filters: RecipeCatalogResponse["filters"],
): RecipeCatalogResponse {
  return {
    items: [],
    pagination: {
      total: 0,
      limit: INITIAL_RECIPE_LIMIT,
      offset: 0,
      hasMore: false,
    },
    filters,
  };
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const params = await searchParams;
  const query = firstParam(params.q);
  const source = firstParam(params.source).toLowerCase();
  const mealType = firstParam(params.mealType);
  const difficulty = difficultyFrom(firstParam(params.difficulty));
  const maxPrepMinutes = positiveNumber(firstParam(params.maxPrepMinutes));
  const sort = sortFrom(firstParam(params.sort), Boolean(query));

  const initialFilters: RecipeCatalogResponse["filters"] = {
    query,
    source,
    mealType,
    difficulty: difficulty ?? "",
    maxPrepMinutes: maxPrepMinutes ?? null,
    sort,
  };

  let catalog = emptyCatalog(initialFilters);
  let catalogTotal = 0;
  let errorMessage = "";

  try {
    catalog = await listRecipes({
      limit: INITIAL_RECIPE_LIMIT,
      query: query || undefined,
      source: source || undefined,
      mealType: mealType || undefined,
      difficulty,
      maxPrepMinutes,
      sort,
    });
    catalogTotal = catalog.pagination.total;

    const hasInitialFilters = Boolean(
      query || source || mealType || difficulty || maxPrepMinutes,
    );

    if (hasInitialFilters) {
      try {
        const allRecipes = await listRecipes({
          limit: 1,
          sort: "recent",
        });
        catalogTotal = allRecipes.pagination.total;
      } catch {
        // O catálogo filtrado continua funcional mesmo se o total global não carregar.
      }
    }
  } catch (error: unknown) {
    errorMessage = getCatalogError(error);
  }

  const isMainCatalog = !query && !source && !mealType && !difficulty && !maxPrepMinutes && !firstParam(params.sort);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: catalog.items.map((recipe, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://receitando.miguelpita.com.br/receitas/${encodeURIComponent(recipe.slug)}`,
    })),
  };

  return (
    <>
      {isMainCatalog && catalog.items.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <RecipesCatalog
        catalogTotal={catalogTotal}
        initialCatalog={catalog}
        initialError={errorMessage}
      />
    </>
  );
}
