document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const submitId = form.querySelector('id')
  const submitBtn = form.querySelector('.contact-submit');
  const originalBtnHTML = submitBtn.innerHTML;

  // Elemento de feedback visual logo abaixo do botão de envio
  const feedbackEl = document.createElement('p');
  feedbackEl.className = 'form-feedback';
  feedbackEl.setAttribute('aria-live', 'polite');
  form.appendChild(feedbackEl);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Bloqueia cliques duplicados enquanto aguarda resposta da API
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    feedbackEl.textContent = '';

    const formData = new FormData(form);
    const payload = {
      nome: formData.get('nome')?.trim(),
      telefone: formData.get('telefone')?.trim(),
      email: formData.get('email')?.trim() || null,
      assunto: formData.get('assunto'),
      mensagem: formData.get('mensagem')?.trim(),
      consentimento: formData.get('consentimento') === 'true',
    };

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
      }

    // Dispara conversão simultânea no Google Ads e no Meta Pixel
    window.NvTracking?.trackLeadForm();

      feedbackEl.textContent = 'Solicitação enviada com sucesso! Em breve entraremos em contato.';
      form.reset();
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      feedbackEl.textContent = 'Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  });
});