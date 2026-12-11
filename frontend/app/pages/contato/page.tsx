import type { Metadata, Viewport } from "next";
import ContactForm from "../../../components/contact-form";
import SiteLayout from "../../../components/site-layout";
import "../../../css/contato.css";

export const metadata: Metadata = {
  title: "Contato | Nv Óticas",
  description:
    "Entre em contato com a Nv Óticas pelo WhatsApp ou e-mail para tirar dúvidas e solicitar seu orçamento de óculos, armações e lentes.",
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function ContactPage() {
  return (
    <SiteLayout showHomeLink currentPage="contato">
      <main className="contact-page">
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="contact-hero-copy">
            <p className="eyebrow">Estamos aqui para ajudar</p>
            <h1 id="contact-title">
              Vamos conversar
              <br />
              sobre o seu <em>próximo olhar.</em>
            </h1>
            <p>
              Fale com a Nv Óticas para tirar dúvidas sobre armações e lentes ou pedir um orçamento.
            </p>
          </div>

          <div className="contact-panel">
            <p className="eyebrow">Fale com a gente</p>
            <h2>Como podemos ajudar?</h2>
            <ContactForm />
          </div>
        </section>

        <section className="contact-note" aria-label="Outras formas de contato">
          <span className="eyebrow">Prefere outro canal?</span>
          <a
            className="contact-option"
            href="https://api.whatsapp.com/send/?phone=5521999340647&text=Ol%C3%A1%2C+vim+pelo+site+da+Nv+%C3%93ticas+e+gostaria+de+saber+mais.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-option-icon" aria-hidden="true">
              ↗
            </span>
            <span>
              <small>WhatsApp</small>
              <strong>(21) 99934-0647</strong>
            </span>
            <span className="contact-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <a className="contact-option" href="mailto:oticas.nv1@gmail.com?subject=Contato%20-%20Nv%20%C3%93ticas">
            <span className="contact-option-icon" aria-hidden="true">
              @
            </span>
            <span>
              <small>E-mail</small>
              <strong>oticas.nv1@gmail.com</strong>
            </span>
            <span className="contact-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </section>
      </main>
    </SiteLayout>
  );
}
