
/* ==========================================
   NOVA VARONIL - SISTEMA DE RASTREAMENTO
   ========================================== */

window.dataLayer = window.dataLayer || [];

/* EVENTOS DE CONVERSÃO */

window.NvTracking = {

  // CONVERSÃO WHATSAPP
  trackWhatsApp() {
    window.dataLayer.push({
      event: 'nv_whatsapp',
      content_name: 'WhatsApp'
    });
  },

  // CONVERSÃO FORMULÁRIO
  trackLeadForm() {
    window.dataLayer.push({
      event: 'nv_lead_form',
      content_name: 'Formulario Contato'
    });
  }

};


/* ==========================================
   RASTREAMENTO AUTOMÁTICO WHATSAPP
   ========================================== */

document.addEventListener('click', (event) => {

  const link = event.target.closest('a');

  if (!link) return;

  const href = link.getAttribute('href') || '';

  if (
    href.includes('api.whatsapp.com') ||
    href.includes('wa.me')
  ) {
    window.NvTracking.trackWhatsApp();
  }

});


/* ==========================================
   META PIXEL - FACEBOOK / INSTAGRAM ADS
   ========================================== */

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
