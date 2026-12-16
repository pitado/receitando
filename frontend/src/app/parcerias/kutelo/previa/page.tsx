import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../../receitas/[slug]/page.module.css";

export const metadata: Metadata = {
  title: "Prévia de integração — Kutelo",
  description: "Demonstração visual de uma proposta de parceria editorial.",
  robots: { index: false, follow: false },
};

const originalUrl = "https://blog.kutelo.com.br/receita/mousse-de-limao";
const kuteloUrl = "https://kutelo.com.br/";

export default function KuteloPreviewPage() {
  return (
    <article className={`container page-shell ${styles.page}`}>
      <nav aria-label="Navegação estrutural" className={styles.breadcrumb}>
        <Link href="/receitas">Receitas</Link><span aria-hidden="true">/</span>
        <span aria-current="page">Prévia de parceria</span>
      </nav>
      <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
        Demonstração visual · Proposta em avaliação
      </p>
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Sobremesas · Conteúdo editorial</p>
          <h1>Mousse de limão cremosa</h1>
          <p className={styles.description}>Uma sobremesa gelada, com o contraste entre a cremosidade e o frescor cítrico do limão.</p>
          <dl className={styles.facts}>
            <div><dt>Tempo total</dt><dd>2 h 10 min</dd></div>
            <div><dt>Dificuldade</dt><dd>Fácil</dd></div>
            <div><dt>Rendimento</dt><dd>6 porções</dd></div>
          </dl>
          <div style={{ borderTop: "1px solid #ffffff38", paddingTop: 16 }}>
            <p className={styles.sourceNote}>Crédito editorial proposto</p>
            <p style={{ margin: "5px 0", fontWeight: 750, fontSize: "1.15rem" }}>Kutelo Blog · Waldemir Melo</p>
            <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", fontSize: "0.88rem", textUnderlineOffset: 4 }}>Ver receita original ↗</a>
          </div>
        </div>
        <figure className={styles.visual} style={{ margin: 0, background: "#d8cbb0" }}>
          <svg role="img" aria-label="Ilustração editorial de uma taça de mousse de limão" viewBox="0 0 640 480" style={{ display: "block", width: "100%", height: "100%", position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="table" x2="1" y2="1"><stop stopColor="#f4e9d6"/><stop offset="1" stopColor="#afad88"/></linearGradient>
              <radialGradient id="cream"><stop stopColor="#ffffe6"/><stop offset="1" stopColor="#dfd9a0"/></radialGradient>
              <linearGradient id="glass" x2="1" y2="0"><stop stopColor="#f8f4da"/><stop offset=".42" stopColor="#b8ba86"/><stop offset=".72" stopColor="#e4e3b0"/><stop offset="1" stopColor="#89966b"/></linearGradient>
              <radialGradient id="lime"><stop stopColor="#c0d078"/><stop offset=".75" stopColor="#7a923f"/><stop offset="1" stopColor="#43592b"/></radialGradient>
            </defs>
            <rect width="640" height="480" fill="url(#table)"/>
            <path d="M0 330 640 120v360H0Z" fill="#f7eedc" opacity=".35"/>
            <ellipse cx="324" cy="387" rx="185" ry="38" fill="#574e33" opacity=".16"/>
            <ellipse cx="305" cy="370" rx="176" ry="52" fill="#ece6d5" stroke="#b5af94" strokeWidth="2"/>
            <ellipse cx="305" cy="367" rx="140" ry="34" fill="none" stroke="#c5bea5" strokeWidth="2"/>
            <path d="M195 170C200 244 222 302 272 314L272 348Q305 362 338 348V314C388 302 410 244 415 170Z" fill="url(#glass)" stroke="#8e946b" strokeWidth="2"/>
            <path d="M201 185Q305 223 409 185C397 247 374 292 336 302Q305 314 274 302C236 292 213 247 201 185Z" fill="#e8e6b1"/>
            <ellipse cx="305" cy="170" rx="110" ry="42" fill="url(#cream)" stroke="#faf8df" strokeWidth="5"/>
            <path d="M225 197Q225 265 269 295M387 198Q386 261 343 294" fill="none" stroke="#fffef1" strokeOpacity=".7" strokeWidth="5"/>
            <path d="M275 165q24-22 48-8m-10 21q24-22 46-11m-68-14q-15 16-35 18" stroke="#799040" strokeWidth="4" fill="none" strokeLinecap="round"/>
            <path d="M303 166q-17-30 7-49q27 18-7 49Z" fill="#62783a"/>
            <path d="M303 166q31-34 55-16q-12 29-55 16Z" fill="#8b9f52"/>
            <ellipse cx="475" cy="340" rx="56" ry="36" fill="url(#lime)" transform="rotate(-18 475 340)"/>
            <ellipse cx="514" cy="367" rx="47" ry="30" fill="#739044" transform="rotate(-16 514 367)"/>
            <ellipse cx="514" cy="363" rx="39" ry="25" fill="#dce49d" transform="rotate(-16 514 363)"/>
            <path d="M514 363l-32-8m32 8-15-22m15 22 21-22m-21 22 35 2m-35-2 5 23m-5-23-30 16" stroke="#f8f5d7" strokeWidth="2"/>
          </svg>
          <figcaption className={styles.imageCredit}>Ilustração original para a demonstração</figcaption>
        </figure>
      </header>
      <aside aria-label="Divulgação proposta do Kutelo" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 22, padding: "clamp(20px, 3.5vw, 36px)", display: "flex", gap: 22, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: "1 1 250px", minWidth: 0 }}>
          <p style={{ margin: "0 0 7px", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--color-text-muted)" }}>Espaço de divulgação · Proposta</p>
          <h2 style={{ margin: "0 0 8px", fontSize: "clamp(1.45rem, 3vw, 2rem)", fontFamily: "var(--font-editorial), Georgia, serif" }}>Seu restaurante, conectado ao Kutelo.</h2>
          <p style={{ margin: 0, color: "var(--color-text-muted)", lineHeight: 1.6 }}>Centralize pedidos, delivery e operação do restaurante em uma plataforma de gestão.</p>
        </div>
        <a href={kuteloUrl} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "var(--home-cafe-esc)", color: "#fffaf2", padding: "14px 22px", borderRadius: 10, textDecoration: "none", fontWeight: 700 }}>Conhecer o Kutelo ↗</a>
      </aside>
      <div className={styles.content}>
        <section className={styles.ingredients}>
          <p className={styles.sectionNumber}>01 · Exemplo de apresentação</p>
          <h2>Ingredientes</h2>
          <ul>{["Limão", "Leite condensado", "Creme de leite"].map((item) => <li key={item}><span className={styles.check} aria-hidden="true"/><span>{item}</span></li>)}</ul>
          <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}>As medidas e demais informações serão incluídas após aprovação editorial.</p>
        </section>
        <section className={styles.instructions}>
          <p className={styles.sectionNumber}>02 · Exemplo de apresentação</p>
          <h2>Modo de preparo</h2>
          <p style={{ lineHeight: 1.65, color: "var(--color-text-muted)" }}>O passo a passo completo, as fotografias e os créditos definitivos serão disponibilizados somente após autorização do Kutelo Blog.</p>
          <a href={originalUrl} target="_blank" rel="noreferrer" style={{ color: "var(--color-primary-dark)", fontWeight: 700, textUnderlineOffset: 4 }}>Consultar a publicação original ↗</a>
        </section>
      </div>
      <p style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", margin: 0 }}>Material demonstrativo. A parceria está em negociação; esta página não integra o catálogo de receitas.</p>
    </article>
  );
}
