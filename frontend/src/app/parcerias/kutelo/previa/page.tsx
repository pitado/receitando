import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RecipeArtwork } from "@/components/art/RecipeArtwork";
import styles from "../../../receitas/[slug]/page.module.css";

export const metadata: Metadata = {
  title: "Prévia editorial — Receitando + Kutelo",
  description: "Demonstração de como as receitas do Kutelo Blog e a divulgação do Kutelo aparecem no Receitando.",
  robots: { index: false, follow: false },
};

const originalUrl = "https://blog.kutelo.com.br/receita/mousse-de-limao";
const imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg/960px-Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg";
const imageSource = "https://commons.wikimedia.org/wiki/File:Sobremesa_de_mousse_de_lim%C3%A3o_com_bombom_de_chocolate.jpg";
const kuteloUrl = "https://www.kutelo.com.br/";
const kuteloIcon = "https://www.kutelo.com.br/icons/favicon.svg";
const kuteloLaranja = "#f97316";
const kuteloLaranjaEscuro = "#c2410c";
const kuteloCreme = "#fff7ed";
const kuteloBorda = "#fed7aa";
const kuteloTinta = "#1c1917";
const kuteloFonte = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const etapas: { titulo: string; texto: string }[] = [
  { titulo: "Lista em lote", texto: "O Receitando envia a lista das receitas do Kutelo Blog que deseja republicar." },
  { titulo: "Autorização por escrito", texto: "O Kutelo analisa e autoriza cada receita individualmente. Nada é importado antes dessa confirmação." },
  { titulo: "Publicação com crédito", texto: "Somente as receitas autorizadas entram no catálogo — título, ingredientes, medidas e preparo — com crédito visível ao Kutelo Blog e link para a publicação original." },
  { titulo: "Fotos da própria receita", texto: "As imagens autorizadas são exibidas e armazenadas apenas junto da receita correspondente." },
  { titulo: "Divulgação do Kutelo", texto: "As páginas das receitas trazem o Kutelo em espaço de destaque. Os dois formatos desta prévia são sugestões — o formato final é definido em conjunto." },
  { titulo: "Remoção a pedido", texto: "Se o Kutelo solicitar, a receita e suas imagens são retiradas do Receitando." },
];

function RotuloEspaco({ children }: { children: ReactNode }) {
  return (
    <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 10px", fontSize: 11, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--home-cinza)" }}>
      <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 99, background: kuteloLaranja, flexShrink: 0 }}/>
      {children}
    </p>
  );
}

const iconeKutelo = (tamanho: number, caixa: number, raio: number): ReactNode => (
  <span style={{ background: "#fff", width: caixa, height: caixa, flexShrink: 0, display: "grid", placeItems: "center", borderRadius: raio }}>
    <Image unoptimized src={kuteloIcon} alt="" width={tamanho} height={tamanho} style={{ objectFit: "contain" }}/>
  </span>
);

function MarcaKutelo({ icone, texto, cor = kuteloTinta }: { icone: number; texto: number; cor?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(icone * 0.28), fontFamily: kuteloFonte }}>
      <Image unoptimized src={kuteloIcon} alt="" width={icone} height={icone} style={{ objectFit: "contain", flexShrink: 0 }}/>
      <span style={{ fontSize: texto, fontWeight: 800, letterSpacing: "-.035em", lineHeight: 1, color: cor }}>Kutelo</span>
    </span>
  );
}

const botaoKutelo: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, background: kuteloTinta, color: "#fff", padding: "15px 24px", borderRadius: 12, textDecoration: "none", fontWeight: 800, whiteSpace: "nowrap", fontFamily: kuteloFonte };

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
          <p className={styles.eyebrow}>Sobremesas · Parceria Kutelo Blog</p>
          <h1>Mousse de limão cremosa</h1>
          <p className={styles.description}>Uma sobremesa gelada que combina a textura cremosa com o frescor cítrico do limão.</p>
          <dl className={styles.facts}>
            <div><dt>Tempo total</dt><dd>2 h 10 min</dd></div>
            <div><dt>Rendimento</dt><dd>6 porções</dd></div>
            <div><dt>Dificuldade</dt><dd>Fácil</dd></div>
          </dl>
          <div className={styles.tags}><span>Limão</span><span>Sobremesa gelada</span><span>Sem forno</span></div>
          <div style={{ borderTop: "1px solid #ffffff40", paddingTop: 16, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            {iconeKutelo(38, 54, 13)}
            <div style={{ flex: "1 1 160px" }}>
              <p className={styles.sourceNote}>Receita de</p>
              <p style={{ margin: "4px 0", fontWeight: 750 }}>Kutelo Blog · Waldemir Melo</p>
              <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "#fffaf2", fontSize: 13, textUnderlineOffset: 4 }}>Ver publicação original <RecipeArtwork kind="arrow" size={14}/></a>
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase", background: "#fffaf2", color: "var(--home-cafe-esc)", padding: "6px 10px", borderRadius: 99 }}>Aguardando autorização</span>
          </div>
        </div>
        <figure className={styles.visual} style={{ margin: 0, minWidth: 0, width: "100%", overflow: "hidden", background: "#e9c9a0" }}>
          <Image unoptimized src={imageUrl} alt="Mousse de limão com cobertura de chocolate, fotografia ilustrativa" fill sizes="(min-width: 800px) 45vw, 100vw" className={styles.recipeImage} style={{ objectFit: "cover" }} loading="eager"/>
          <figcaption className={styles.imageCredit}>Foto ilustrativa: <a href={imageSource} target="_blank" rel="noreferrer">Simplus Menegati</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Após a autorização, entra a foto do Kutelo Blog.</figcaption>
        </figure>
      </header>

      <section aria-label="Espaço de destaque do Kutelo — faixa no topo da receita">
        <RotuloEspaco>Espaço Kutelo · sugestão 1 — faixa abaixo do título</RotuloEspaco>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px", background: kuteloCreme, border: `1px solid ${kuteloBorda}`, borderLeft: `6px solid ${kuteloLaranja}`, borderRadius: 16, padding: "16px clamp(16px, 3vw, 24px)", fontFamily: kuteloFonte }}>
          <MarcaKutelo icone={30} texto={21}/>
          <p style={{ flex: "1 1 240px", margin: 0, color: "#44403c", lineHeight: 1.5, fontSize: 15 }}>
            <strong style={{ color: kuteloTinta }}>Tem restaurante, lanchonete ou delivery?</strong> PDV, cardápio digital e app próprio, sem comissão por pedido.
          </p>
          <a href={kuteloUrl} target="_blank" rel="noreferrer" style={{ color: kuteloLaranjaEscuro, fontWeight: 800, textUnderlineOffset: 4, whiteSpace: "nowrap" }}>Conhecer o Kutelo <RecipeArtwork kind="arrow" size={14}/></a>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.ingredients} aria-labelledby="ingredientes-previa">
          <p className={styles.sectionNumber}>01</p>
          <h2 id="ingredientes-previa">Ingredientes</h2>
          <ul>{["Leite condensado", "Creme de leite", "Limão-taiti", "Raspas de limão"].map((item) => <li key={item}><span className={styles.check} aria-hidden="true"/><span><strong>{item}</strong></span></li>)}</ul>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--home-cinza)" }}>As medidas entram somente depois da autorização por escrito do Kutelo Blog.</p>
        </section>
        <section className={styles.instructions} aria-labelledby="preparo-previa">
          <p className={styles.sectionNumber}>02</p>
          <h2 id="preparo-previa">Modo de preparo</h2>
          <p style={{ lineHeight: 1.7, color: "var(--home-cinza)", margin: "0 0 20px" }}>O passo a passo será publicado aqui após a autorização. Até lá, o leitor é direcionado à publicação original.</p>
          <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "var(--home-cafe)", fontWeight: 750, textUnderlineOffset: 4 }}>Ler a receita no Kutelo Blog <RecipeArtwork kind="arrow" size={16}/></a>
        </section>
      </div>

      <section aria-label="Espaço de destaque do Kutelo — bloco ao fim da receita">
        <RotuloEspaco>Espaço Kutelo · sugestão 2 — bloco ao fim da receita</RotuloEspaco>
        <div style={{ background: kuteloLaranja, color: kuteloTinta, borderRadius: 24, padding: "clamp(24px, 4.2vw, 48px)", display: "flex", flexWrap: "wrap", gap: 26, alignItems: "center", fontFamily: kuteloFonte, position: "relative", overflow: "hidden" }}>
          <span aria-hidden="true" style={{ position: "absolute", right: -60, top: -60, width: 220, height: 220, borderRadius: 999, background: "#ffffff1f" }}/>
          <div style={{ flex: "1 1 360px", minWidth: 0, position: "relative" }}>
            <span style={{ display: "inline-flex", background: "#fff", borderRadius: 14, padding: "10px 16px 10px 12px", marginBottom: 22, boxShadow: "0 6px 18px #7c2d1226" }}>
              <MarcaKutelo icone={34} texto={26}/>
            </span>
            <h2 style={{ fontFamily: kuteloFonte, fontWeight: 800, fontSize: "clamp(24px, 3.2vw, 34px)", lineHeight: 1.15, margin: "0 0 10px", letterSpacing: "-.035em", color: kuteloTinta }}>Venda mais, sem comissão por pedido.</h2>
            <p style={{ margin: 0, maxWidth: 560, color: "#292524", lineHeight: 1.6, fontSize: 16 }}>PDV, cardápio digital, cozinha, delivery e app próprio para o seu restaurante, tudo no navegador. Teste grátis por 7 dias.</p>
          </div>
          <a href={kuteloUrl} target="_blank" rel="noreferrer" style={{ ...botaoKutelo, position: "relative" }}>Conhecer o Kutelo <RecipeArtwork kind="arrow" size={18}/></a>
        </div>
      </section>

      <section aria-labelledby="como-funciona" style={{ background: "var(--home-papel)", border: "1px solid var(--home-linha)", borderRadius: 24, padding: "clamp(24px, 4vw, 44px)" }}>
        <p style={{ color: "var(--home-cinza)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 800, margin: "0 0 12px" }}>Receitando + Kutelo</p>
        <h2 id="como-funciona" style={{ fontFamily: "var(--font-editorial), Georgia, serif", fontWeight: 600, fontSize: "clamp(22px, 3vw, 30px)", margin: "0 0 24px", letterSpacing: "-.03em", color: "var(--home-tinta)" }}>Como a parceria funciona</h2>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {etapas.map((etapa, i) => (
            <li key={etapa.titulo} style={{ background: "#fffaf2", border: "1px solid var(--home-linha)", borderRadius: 16, padding: 18 }}>
              <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 800, color: "var(--home-cafe)" }}>{String(i + 1).padStart(2, "0")}</p>
              <p style={{ margin: "0 0 6px", fontWeight: 800, color: "var(--home-tinta)" }}>{etapa.titulo}</p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--home-cinza)" }}>{etapa.texto}</p>
            </li>
          ))}
        </ol>
        <p style={{ margin: "20px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--home-cinza)" }}><strong style={{ color: "var(--home-tinta)" }}>Sitemap:</strong> quando o Kutelo Blog tiver um sitemap, o Receitando pode usá-lo só para montar as listas de aprovação e verificar se as publicações originais continuam no ar.</p>
      </section>

      <p style={{ textAlign: "center", fontSize: 12, color: "var(--home-cinza)", margin: 0 }}>Prévia para avaliação da parceria. Fora do catálogo público e dos mecanismos de busca.</p>
    </article>
  );
}
