import type { Metadata, Viewport } from "next";
import SiteLayout from "../../../components/site-layout";
import "../../../css/informacoes.css";

export const metadata: Metadata = {
  title: "Informações | Nv Óticas",
  description:
    "Conheça a Nv Óticas: armações e lentes selecionadas, produção sob demanda e atendimento próximo para encontrar o óculos ideal para você.",
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function InformationPage() {
  return (
    <SiteLayout showHomeLink currentPage="informacoes">
      <main className="information-page">
        <section className="interior-hero" aria-labelledby="information-title">
          <div className="interior-hero-content">
            <p className="eyebrow">Sobre a Nv Óticas</p>
            <h1 id="information-title">
              Um jeito mais pessoal
              <br />
              <em>de olhar o mundo.</em>
            </h1>
            <p>
              Uma ótica tradicional e despojada, com escolhas que acompanham o seu estilo e as suas
              necessidades.
            </p>
          </div>
          <span className="interior-index" aria-hidden="true">
            01 / NV
          </span>
        </section>

        <section className="visit-section" aria-labelledby="visit-title">
          <div className="visit-details">
            <p className="eyebrow">Visite a nossa loja</p>
            <h2 id="visit-title">Um bom olhar começa de perto.</h2>
            <p className="visit-context">
              Venha conhecer nossas opções de armações e conversar com a equipe sobre lentes para o
              que você procura.
            </p>

            <div className="visit-item">
              <span className="visit-label">Horário de funcionamento</span>
              <p>
                Segunda a sexta
                <br />
                <strong>10h30 às 16h</strong>
              </p>
            </div>

            <div className="visit-item">
              <span className="visit-label">Endereço</span>
              <address>
                Rua Neri Pinheiro, 267
                <br />
                Centro, Rio de Janeiro
              </address>
            </div>

            <a
              className="visit-directions"
              href="https://www.google.com/maps/search/?api=1&query=Rua%20Neri%20Pinheiro%2C%20267%20-%20Centro%2C%20Rio%20de%20Janeiro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir rotas no Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="visit-map">
            <iframe
              src="https://www.google.com/maps?q=Rua%20Neri%20Pinheiro%2C%20267%20-%20Centro%2C%20Rio%20de%20Janeiro&output=embed"
              title="Mapa da Nv Óticas na Rua Neri Pinheiro, 267, Centro do Rio de Janeiro"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        <section className="information-intro" aria-labelledby="purpose-title">
          <div>
            <p className="eyebrow">Nosso propósito</p>
            <h2 id="purpose-title">
              Cada olhar é único.
              <br />
              Seu óculos também pode ser.
            </h2>
          </div>
          <div className="information-copy">
            <p>
              A Nv Óticas reúne modelos variados de armações e lentes para ajudar você a encontrar
              uma combinação que tenha a ver com sua personalidade.
            </p>
            <p>
              Quando a escolha pede algo específico, trabalhamos com produção sob demanda,
              considerando as necessidades de cada cliente.
            </p>
          </div>
        </section>

        <section className="information-values" aria-label="O que você encontra na Nv Óticas">
          <article className="information-card">
            <span>01</span>
            <h3>Estilo próprio</h3>
            <p>Opções para diferentes gostos, com design pensado para expressar quem você é.</p>
          </article>
          <article className="information-card">
            <span>02</span>
            <h3>Escolha cuidadosa</h3>
            <p>Orientação próxima para encontrar armações e lentes de acordo com o que você procura.</p>
          </article>
          <article className="information-card">
            <span>03</span>
            <h3>Sob demanda</h3>
            <p>
              Possibilidade de produção conforme as necessidades do cliente e a combinação
              escolhida.
            </p>
          </article>
        </section>

        <section className="information-cta" aria-labelledby="information-cta-title">
          <div>
            <p className="eyebrow">Atendimento Nv</p>
            <h2 id="information-cta-title">Vamos encontrar o seu?</h2>
          </div>
          <a
            className="hero-button"
            href="https://wa.me/5521999340647?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Nv%20%C3%93ticas%20e%20gostaria%20de%20saber%20mais."
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale pelo WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
    </SiteLayout>
  );
}
