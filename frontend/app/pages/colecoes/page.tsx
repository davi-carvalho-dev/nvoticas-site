import Image from "next/image";
import type { Metadata } from "next";
import SiteLayout from "../../../components/site-layout";
import "../../../css/colecoes.css";

export const metadata: Metadata = {
  title: "Coleções",
};

export default function CollectionsPage() {
  return (
    <SiteLayout showHomeLink showFooter={false}>
      <main className="content-main">
        <div className="main-container">
          <h2 className="">Coleções</h2>
          <div className="main-cards">
            <article className="cards-items">
              <Image
                src="/img/oculos/tokai-filtro-azul-feminino-preto-de-frente.webp"
                alt="Imagem da lente Tokai 1.76 Ultrafina"
                width={1200}
                height={675}
                sizes="100vw"
              />
              <h2>Tokai 1.76</h2>
              <p></p>
            </article>

            <article className="cards-items">
              <Image
                src="/img/oculos/oculos-de-sol-panther-lente-polarizada-cinza-escuro.webp"
                alt="Imagem da armação Panther"
                width={1200}
                height={426}
                sizes="100vw"
              />
              <h2>Panther</h2>
              <p></p>
            </article>

            <article className="cards-items">
              <Image
                src="/img/oculos/infantil-flexivel-com-grau-preto-e-vermelho.webp"
                alt="Imagem da armação Infantil"
                width={1015}
                height={388}
                sizes="100vw"
              />
              <h2>Infantil</h2>
              <p></p>
            </article>
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
