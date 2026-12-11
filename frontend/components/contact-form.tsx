"use client";

import { useState, type FormEvent } from "react";

type SubmissionStatus = "idle" | "success" | "error";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    setIsSubmitting(true);
    setStatus("idle");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      });

      if (!response.ok) {
        throw new Error(`Erro HTTP ao enviar o contato: ${response.status}`);
      }

      window.NvTracking?.trackLeadForm();
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Erro ao enviar formulário de contato:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  const feedback =
    status === "success"
      ? "Solicitação enviada com sucesso! Em breve entraremos em contato."
      : status === "error"
        ? "Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp."
        : "";

  return (
    <form className="contact-form" action="/api/contato" method="post" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Nome</label>
        <input
          id="contact-name"
          name="nome"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-phone">WhatsApp</label>
          <input
            id="contact-phone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            minLength={10}
            maxLength={20}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">
            E-mail <span>(opcional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-subject">Assunto</label>
        <select id="contact-subject" name="assunto" defaultValue="" required>
          <option value="" disabled>
            Selecione uma opção
          </option>
          <option value="orcamento">Orçamento</option>
          <option value="armacoes">Armações</option>
          <option value="lentes">Lentes</option>
          <option value="outro">Outro assunto</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Mensagem</label>
        <textarea id="contact-message" name="mensagem" rows={4} maxLength={2000} required />
      </div>

      <label className="form-consent" htmlFor="contact-consent">
        <input
          id="contact-consent"
          name="consentimento"
          type="checkbox"
          value="true"
          required
        />
        <span>
          Autorizo o uso dos dados informados para receber uma resposta sobre esta solicitação.
        </span>
      </label>

      <button className="contact-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Enviar solicitação"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-feedback" data-state={status} role="status" aria-live="polite">
        {feedback}
      </p>
    </form>
  );
}
