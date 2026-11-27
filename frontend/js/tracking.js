const TRACKING_CONFIG = {
  googleConversions: {
    whatsapp: 'AW-18596001728/oU4vCKSI3cAdEMDvoaNF',
    leadForm: 'AW-18596001728/ArhcCKeI3cAdEMDvoaNF',
  },
};

window.NvTracking = {
  trackWhatsApp() {
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        send_to: TRACKING_CONFIG.googleConversions.whatsapp,
      });
    }

    if (typeof fbq === 'function') {
      fbq('track', 'Contact', { content_name: 'WhatsApp' });
    }
  },

  trackLeadForm() {
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        send_to: TRACKING_CONFIG.googleConversions.leadForm,
      });
    }

    if (typeof fbq === 'function') {
      fbq('track', 'Lead', { content_name: 'Formulario Contato' });
    }
  },
};

// Captura cliques em qualquer botão de WhatsApp do site sem precisar de onclick no HTML
document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href') || '';
  if (href.includes('api.whatsapp.com') || href.includes('wa.me')) {
    window.NvTracking.trackWhatsApp();
  }
});