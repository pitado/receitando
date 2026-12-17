import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RecipeArtwork } from "@/components/art/RecipeArtwork";
import { RecipeActions } from "@/components/recipe/RecipeActions";
import { RecipeShoppingList } from "@/components/recipe/RecipeShoppingList";
import type { RecipeIngredient } from "@/types/recipe";
import styles from "../../../receitas/[slug]/page.module.css";

export const metadata: Metadata = {
  title: "Mousse de limão cremosa — Receitando",
  description: "Prévia da receita do Kutelo Blog no Receitando.",
  robots: { index: false, follow: false },
};

// Receita do Kutelo Blog. A foto é carregada direto do servidor do Kutelo (não é copiada);
// o modo de preparo está escrito com palavras próprias.
const receita = {
  titulo: "Mousse de limão cremosa",
  descricao: "Sobremesa gelada feita no liquidificador, com só quatro ingredientes e o frescor do limão-taiti.",
  categoria: "Sobremesa",
  autor: "Waldemir Melo",
  fonte: "Kutelo Blog",
  url: "https://blog.kutelo.com.br/receita/mousse-de-limao",
  foto: "https://pub-1a04fc2fd85e4e16b000e3652fdd0d1c.r2.dev/kuteloblog/uploads/2026-10/1000185372-bqKygqs.webp",
  fotoAlt: "Mousse de limão cremosa servida em taça",
  tempo: "2 h 10 min",
  porcoes: 6,
  tags: ["Limão", "Mousse de limão", "Sobremesa rápida"],
};

const ingredientes: RecipeIngredient[] = [
  { ingredientId: "kutelo-leite-condensado", name: "Leite condensado", normalizedName: "leite condensado", category: "laticinios", quantity: 395, unit: "g", optional: false, rawText: "395 g de leite condensado" },
  { ingredientId: "kutelo-creme-de-leite", name: "Creme de leite", normalizedName: "creme de leite", category: "laticinios", quantity: 200, unit: "g", optional: false, rawText: "200 g de creme de leite" },
  { ingredientId: "kutelo-suco-limao", name: "Limão", normalizedName: "limao", category: "frutas", quantity: 0.5, unit: "xícara", optional: false, rawText: "½ xícara de suco de limão-taiti (cerca de 4 limões)" },
  { ingredientId: "kutelo-raspas-limao", name: "Limão", normalizedName: "limao", category: "frutas", quantity: null, unit: null, optional: false, rawText: "Raspas da casca de limão a gosto" },
];

const passos = [
  "No liquidificador, bata o leite condensado com o creme de leite por cerca de 1 minuto, até ficar homogêneo.",
  "Sem desligar, despeje o suco de limão aos poucos. A mistura vai engrossar.",
  "Distribua em 6 taças, cubra e leve à geladeira por no mínimo 2 horas, até firmar.",
  "Na hora de servir, finalize com raspas de limão por cima.",
];

// Identidade do Kutelo, conforme www.kutelo.com.br: Inter, laranja #f97316, grafite #111827.
const kuteloUrl = "https://www.kutelo.com.br/";
const kuteloIcon = "https://www.kutelo.com.br/icons/favicon.svg";
const kuteloLaranja = "#f97316";
const kuteloLaranjaEscuro = "#ea580c";
const kuteloDegrade = "linear-gradient(135deg, #fb923c, #ea580c)";
const kuteloTinta = "#111827";
const kuteloTexto = "#4b5563";
const kuteloFonte = "var(--font-inter), Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";
const kuteloFundo = "linear-gradient(135deg, #fff7ed 0%, #ffffff 55%, #fff7ed 100%)";

function IconeKutelo({ tamanho }: { tamanho: number }) {
  return (
    <span aria-hidden="true" style={{ width: tamanho, height: tamanho, flexShrink: 0, display: "grid", placeItems: "center", borderRadius: Math.round(tamanho * 0.3), background: kuteloDegrade, boxShadow: "0 6px 16px rgba(249, 115, 22, .35)" }}>
      <Image unoptimized src={kuteloIcon} alt="" width={Math.round(tamanho * 0.61)} height={Math.round(tamanho * 0.61)} style={{ objectFit: "contain" }}/>
    </span>
  );
}

function MarcaKutelo({ icone, texto }: { icone: number; texto: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(icone * 0.28), fontFamily: kuteloFonte }}>
      <IconeKutelo tamanho={icone}/>
      <span style={{ fontSize: texto, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1, color: kuteloTinta }}>Kutelo</span>
    </span>
  );
}

const botaoKutelo: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, background: kuteloLaranja, color: "#fff", padding: "12px 22px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 15, whiteSpace: "nowrap", fontFamily: kuteloFonte, boxShadow: "0 8px 22px rgba(249, 115, 22, .32)" };

export default function KuteloPreviewPage() {
  return (
    <article className={`container page-shell ${styles.page}`}>
      <nav aria-label="Navegação estrutural" className={styles.breadcrumb}><Link href="/receitas">Receitas</Link><span aria-hidden="true">/</span><span aria-current="page">{receita.titulo}</span></nav>
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{receita.categoria} · Receita de fonte externa</p>
          <div className={styles.titleRow}><h1>{receita.titulo}</h1></div>
          <p className={styles.description}>{receita.descricao}</p>
          <RecipeActions steps={passos} title={receita.titulo}/>
          <dl className={styles.facts}>
            <div><dt>Preparo</dt><dd>{receita.tempo}</dd></div>
            <div><dt>Rendimento</dt><dd>{receita.porcoes} porções</dd></div>
            <div><dt>Origem</dt><dd><a href={receita.url} rel="noreferrer" target="_blank">{receita.fonte} <RecipeArtwork kind="arrow" size={14}/></a></dd></div>
          </dl>
          <p className={styles.sourceNote}>Receita de {receita.autor}, publicada originalmente no {receita.fonte} · <a href={receita.url} rel="noreferrer" target="_blank">ver publicação original <RecipeArtwork kind="arrow" size={14}/></a></p>
          <div className={styles.tags}>{receita.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div aria-label={`Foto de ${receita.titulo}`} className={styles.visual}>
          <Image unoptimized alt={receita.fotoAlt} className={styles.recipeImage} fill sizes="(min-width: 800px) 45vw, 100vw" src={receita.foto} loading="eager"/>
          <p className={styles.imageCredit}>Imagem: {receita.fonte} · <a href={receita.url} rel="noreferrer" target="_blank">fonte <RecipeArtwork kind="arrow" size={14}/></a></p>
        </div>
      </header>

      <aside aria-label="Oferecimento Kutelo" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 22px", background: kuteloFundo, border: "1px solid #fed7aa", borderRadius: 18, padding: "16px clamp(16px, 3vw, 24px)", fontFamily: kuteloFonte, boxShadow: "0 4px 14px rgba(249, 115, 22, .08)" }}>
        <MarcaKutelo icone={36} texto={20}/>
        <p style={{ flex: "1 1 240px", margin: 0, color: kuteloTexto, lineHeight: 1.5, fontSize: 15 }}>
          <strong style={{ color: kuteloTinta, fontWeight: 800 }}>Tem restaurante?</strong> Faça ele <strong style={{ color: kuteloLaranja, fontWeight: 800 }}>vender mais</strong> sem pagar comissão por pedido.
        </p>
        <a href={kuteloUrl} target="_blank" rel="noreferrer" style={botaoKutelo}>Testar grátis</a>
      </aside>

      <div className={styles.content}>
        <section aria-labelledby="ingredients-title" className={styles.ingredients}><p className={styles.sectionNumber}>01</p><h2 id="ingredients-title">Ingredientes</h2><ul>{ingredientes.map((item) => <li key={item.ingredientId}><span className={styles.check} aria-hidden="true"/><span><strong>{item.rawText}</strong></span></li>)}</ul></section>
        <section aria-labelledby="instructions-title" className={styles.instructions}><p className={styles.sectionNumber}>02</p><h2 id="instructions-title">Modo de preparo</h2><ol>{passos.map((passo, index) => <li key={passo}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{passo}</p></li>)}</ol></section>
      </div>

      <aside aria-label="Conheça o Kutelo" style={{ background: kuteloFundo, color: kuteloTinta, border: "1px solid #ffedd5", borderRadius: 24, padding: "clamp(24px, 4.2vw, 52px)", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between", fontFamily: kuteloFonte, position: "relative", overflow: "hidden" }}>
        <span aria-hidden="true" style={{ position: "absolute", right: -90, top: -90, width: 280, height: 280, borderRadius: 999, background: "radial-gradient(circle, rgba(251, 146, 60, .22), rgba(251, 146, 60, 0) 70%)" }}/>
        <div style={{ flex: "1 1 380px", minWidth: 0, position: "relative" }}>
          <MarcaKutelo icone={40} texto={24}/>
          <p style={{ display: "flex", width: "fit-content", alignItems: "center", gap: 8, margin: "22px 0 16px", background: "#fff", color: kuteloLaranjaEscuro, fontSize: 13, fontWeight: 700, padding: "7px 14px", borderRadius: 999, border: "1px solid #fed7aa", boxShadow: "0 4px 14px rgba(249, 115, 22, .12)" }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 99, background: "#22c55e" }}/>Soluções inteligentes para restaurantes
          </p>
          <h2 style={{ fontFamily: kuteloFonte, fontWeight: 900, fontSize: "clamp(28px, 4vw, 42px)", lineHeight: 1.05, margin: "0 0 10px", letterSpacing: "-.035em", color: kuteloTinta }}>
            Faça o seu restaurante <span style={{ color: kuteloLaranja }}>vender mais</span>
          </h2>
          <p style={{ margin: "0 0 12px", fontWeight: 800, fontSize: "clamp(17px, 2vw, 20px)", color: "#374151", letterSpacing: "-.01em" }}>sem pagar comissão por pedido.</p>
          <p style={{ margin: 0, maxWidth: 540, color: kuteloTexto, lineHeight: 1.6, fontSize: 16 }}>Cardápio digital com QR Code, delivery próprio, cozinha, caixa e entregas conversando em tempo real.</p>
        </div>
        <a href={kuteloUrl} target="_blank" rel="noreferrer" style={{ ...botaoKutelo, position: "relative", padding: "16px 28px", fontSize: 16 }}>Testar 7 dias grátis</a>
      </aside>

      <section aria-label="Ferramentas da receita" className={styles.tools}><RecipeShoppingList ingredients={ingredientes}/></section>
    </article>
  );
}
