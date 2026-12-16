import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RecipeArtwork } from "@/components/art/RecipeArtwork";
import styles from "../../../receitas/[slug]/page.module.css";

export const metadata: Metadata = {
  title: "Prévia editorial — Kutelo",
  description: "Proposta de integração editorial entre Receitando e Kutelo Blog.",
  robots: { index: false, follow: false },
};

const originalUrl = "https://blog.kutelo.com.br/receita/mousse-de-limao";
const imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg/960px-Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg";
const imageSource = "https://commons.wikimedia.org/wiki/File:Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg";
const kuteloUrl = "https://www.kutelo.com.br/";
const kuteloIcon = "https://www.kutelo.com.br/icons/favicon.svg";

export default function KuteloPreviewPage() {
  return (
    <article className={`home-container page-shell ${styles.page}`}>
      <nav aria-label="Navegação estrutural" className={styles.breadcrumb}>
        <Link href="/receitas">Receitas</Link><span aria-hidden="true">/</span>
        <span>Sobremesas</span><span aria-hidden="true">/</span>
        <span aria-current="page">Mousse de limão</span>
      </nav>
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Sobremesas · Seleção editorial</p>
          <h1>Mousse de limão cremosa</h1>
          <p className={styles.description}>Uma sobremesa gelada que combina a textura cremosa com o frescor cítrico do limão.</p>
          <dl className={styles.facts}>
            <div><dt>Tempo total</dt><dd>2 h 10 min</dd></div>
            <div><dt>Rendimento</dt><dd>6 porções</dd></div>
            <div><dt>Dificuldade</dt><dd>Fácil</dd></div>
          </dl>
          <div className={styles.tags}><span>Limão</span><span>Sobremesa gelada</span><span>Sem forno</span></div>
          <div style={{ borderTop: "1px solid #ffffff40", paddingTop: 16, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ background: "#fff", width: 54, height: 54, flexShrink: 0, display: "grid", placeItems: "center", borderRadius: 13 }}><Image unoptimized src={kuteloIcon} alt="" width={38} height={38} style={{ objectFit: "contain" }}/></span>
            <div style={{ flex: "1 1 160px" }}>
              <p className={styles.sourceNote}>Crédito editorial</p>
              <p style={{ margin: "4px 0", fontWeight: 750 }}>Kutelo Blog · Waldemir Melo</p>
              <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "#fffaf2", fontSize: 13, textUnderlineOffset: 4 }}>Ver publicação original <RecipeArtwork kind="arrow" size={14}/></a>
            </div>
          </div>
        </div>
        <figure className={styles.visual} style={{ margin: 0, minWidth: 0, width: "100%", overflow: "hidden", background: "#e9c9a0" }}>
          <Image unoptimized src={imageUrl} alt="Mousse de limão com cobertura de chocolate, fotografia ilustrativa" fill sizes="(min-width: 800px) 45vw, 100vw" className={styles.recipeImage} style={{ objectFit: "cover" }} loading="eager"/>
          <figcaption className={styles.imageCredit}>Foto ilustrativa (variação com chocolate): <a href={imageSource} target="_blank" rel="noreferrer">Simplus Menegati</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></figcaption>
        </figure>
      </header>

      <div className={styles.content}>
        <section className={styles.ingredients} aria-labelledby="ingredientes-previa">
          <p className={styles.sectionNumber}>01</p>
          <h2 id="ingredientes-previa">Ingredientes</h2>
          <ul>{["Leite condensado", "Creme de leite", "Limão-taiti", "Raspas de limão"].map((item) => <li key={item}><span className={styles.check} aria-hidden="true"/><span><strong>{item}</strong></span></li>)}</ul>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--home-cinza)" }}>Quantidades serão incorporadas após a autorização editorial.</p>
        </section>
        <section className={styles.instructions} aria-labelledby="preparo-previa">
          <p className={styles.sectionNumber}>02</p>
          <h2 id="preparo-previa">Modo de preparo</h2>
          <p style={{ lineHeight: 1.7, color: "var(--home-cinza)", margin: "0 0 20px" }}>O conteúdo completo será disponibilizado após a aprovação do Kutelo Blog. Por enquanto, consulte o passo a passo na fonte original.</p>
          <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "var(--home-cafe)", fontWeight: 750, textUnderlineOffset: 4 }}>Ler a receita no Kutelo Blog <RecipeArtwork kind="arrow" size={16}/></a>
        </section>
      </div>

      <aside aria-label="Proposta de divulgação do Kutelo" style={{ background: "#fff", color: "#272727", border: "1px solid var(--home-linha)", borderRadius: 24, padding: "clamp(24px, 4.2vw, 48px)", display: "flex", flexWrap: "wrap", gap: 26, alignItems: "center" }}>
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <p style={{ color: "#686868", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 800, margin: "0 0 15px" }}>Receitando + Kutelo · Proposta de parceria</p>
          <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 20 }}><Image unoptimized src={kuteloIcon} alt="" width={56} height={56} style={{ objectFit: "contain", flexShrink: 0 }}/><div><p style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-.045em", lineHeight: 1.2, margin: 0 }}>Kutelo</p><p style={{ fontSize: 12, color: "#686868", margin: "4px 0 0" }}>Sistema de gestão para restaurantes</p></div></div>
          <h2 style={{ fontFamily: "var(--font-editorial), Georgia, serif", fontWeight: 600, fontSize: "clamp(22px, 3vw, 32px)", margin: "0 0 10px", letterSpacing: "-.03em" }}>Mais tempo para o seu restaurante.</h2>
          <p style={{ margin: 0, maxWidth: 540, color: "#505050", lineHeight: 1.65 }}>Conheça o sistema de gestão para restaurantes, lanchonetes e delivery. Organize sua operação em um só lugar.</p>
        </div>
        <a href={kuteloUrl} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 12, background: "#272727", color: "#ffffff", padding: "16px 24px", borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>Conhecer o Kutelo <RecipeArtwork kind="arrow" size={18}/></a>
      </aside>
      <p style={{ textAlign: "center", fontSize: 12, color: "var(--home-cinza)", margin: 0 }}>Prévia editorial para avaliação da parceria. Fora do catálogo público de receitas.</p>
    </article>
  );
}
