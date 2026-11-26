/* Consent Mode v2 (padrão: negado) + carregamento do GTM */
(function () {
  function gtag() { window.dataLayer.push(arguments); }
  var saved = null;
  try { saved = localStorage.getItem('consent'); } catch (e) {}
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  if (saved === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
  window.setConsent = function (v) {
    try { localStorage.setItem('consent', v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v });
    window.dataLayer.push({ event: 'consent_choice', consent_analytics: v });
  };
  var id = window.SITE_CONFIG.gtmId;
  if (!/^GTM-[A-Z0-9]+$/.test(id)) return;
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  document.head.appendChild(s);
})();
