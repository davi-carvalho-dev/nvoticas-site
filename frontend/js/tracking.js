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

    // Tag do Google (gtag.js) carregada dinamicamente
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18596001728';
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'AW-18596001728');

    //  Meta Pixel Code (Instagram / Facebook Ads) 

    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '30104963175858252'); 
    fbq('track', 'PageView');
