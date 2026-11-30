window.OFFER_TRACKING = {
  offerName: 'Facilita Lava e Seca Inverter',
  metaPixelId: '',
  cashflowScriptUrl: '',
  cashflowOfferId: '',
  serverEventsEndpoint: '',
  checkouts: { basico: '', completo: '' }
};

// The browser Pixel ID is public by design. CAPI access tokens are intentionally
// not stored here: they must remain in a server-side secret store.
(function initialiseBrowserTracking() {
  const config = window.OFFER_TRACKING;
  if (!config || !config.metaPixelId) return;

  !function(f,b,e,v,n,t,s) {
    if (f.fbq) return;
    n=f.fbq=function(){n.callMethod ? n.callMethod.apply(n,arguments) : n.queue.push(arguments)};
    if (!f._fbq) f._fbq=n;
    n.push=n;
    n.loaded=!0;
    n.version='2.0';
    n.queue=[];
    t=b.createElement(e);
    t.async=!0;
    t.src=v;
    s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', config.metaPixelId);
  window.fbq('track', 'PageView');

  if (config.cashflowScriptUrl && config.cashflowOfferId) {
    const script = document.createElement('script');
    script.src = config.cashflowScriptUrl;
    script.dataset.offer = config.cashflowOfferId;
    script.async = true;
    script.dataset.nowprocket = '';
    script.dataset.noMinify = '1';
    script.dataset.noOptimize = '1';
    script.dataset.cfasync = 'false';
    document.head.appendChild(script);
  }
}());
