import Image from "next/image";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import SiteLayout from "../components/site-layout";
import "../css/products.css";

export const metadata: Metadata = {
  title: "Óculos, armações e lentes | Nv Óticas",
  description:
    "Descubra armações e lentes selecionadas pela Nv Óticas. Conheça as coleções e entre em contato para encontrar seu próximo óculos.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Nv Óticas",
    title: "Óculos, armações e lentes | Nv Óticas",
    description:
      "Descubra armações e lentes selecionadas pela Nv Óticas. Conheça as coleções e entre em contato para encontrar seu próximo óculos.",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function HomePage() {
  return (
    <SiteLayout showHomeLink={false}>
      <main>
        <section className="hero-container" aria-labelledby="hero-title">
          <video className="hero-video" autoPlay muted loop playsInline>
            <source src="/videos/eyewear_hero_9x16_1080p_silent.mp4" type="video/mp4" />
          </video>
          <div className="hero-vignette" />
          <div className="hero-grain" />

          <div className="hero-content">
            <p className="eyebrow">Visão &nbsp;•&nbsp; estilo &nbsp;•&nbsp; precisão</p>
            <h1 id="hero-title">
              Seu olhar,
              <br />
              <em>em outra direção.</em>
            </h1>
            <p className="hero-description">
              Curadoria de lentes e armações para quem vê o mundo com personalidade.
            </p>
            <a
              className="hero-button"
              href="https://wa.me/5521999340647?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Nv%20%C3%93ticas%20e%20gostaria%20de%20saber%20mais."
            >
              Entre em contato
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="products-container">
          <div className="products-grid">
            <Link href="/pages/tokai.html" className="product-card">
              <Image
                src="/img/oculos/tokai-filtro-azul-feminino-preto-de-frente.webp"
                alt="imagem da lente tokai 1.76"
                width={600}
                height={400}
                sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"
              />
              <h2>Tokai 1.76</h2>
              <p>
                Lentes Tokai,indicadas para quem tem grau alto e quer lentes mais finas e leves do
                que as convencionais.
              </p>
            </Link>
            <Link href="/pages/infantil.html" className="product-card">
              <Image
                src="/img/oculos/infantil-flexivel-com-grau-preto-e-vermelho.webp"
                alt="armação infantil"
                width={600}
                height={400}
                sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"
              />
              <h2>Infantil</h2>
              <p>
                Armação flexível e resistente: hastes que dobram sem quebrar, ideais para crianças
                ativas.
              </p>
            </Link>
            <Link href="/pages/panther.html" className="product-card">
              <Image
                src="/img/oculos/oculos-de-sol-panther-lente-polarizada-cinza-escuro.webp"
                alt="imagem da armação panther"
                width={600}
                height={400}
                sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"
              />
              <h2>Panther</h2>
              <p>
                É ideal para dirigir, pescar, praticar esportes ao ar livre ou passear com conforto,
                proteção e estilo para o dia a dia.
              </p>
            </Link>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
