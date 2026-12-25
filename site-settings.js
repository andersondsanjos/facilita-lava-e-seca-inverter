window.OFFER_TRACKING = {
  offerName: 'Facilita Lava e Seca Inverter',
  metaPixelId: '',
  cashflowScriptUrl: '',
  cashflowOfferId: '',
  serverEventsEndpoint: '',
  checkouts: { basico: '', completo: '' }
};
(function () { const c=window.OFFER_TRACKING;if(!c||!c.metaPixelId)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init',c.metaPixelId);window.fbq('track','PageView');if(c.cashflowScriptUrl&&c.cashflowOfferId){const s=document.createElement('script');s.src=c.cashflowScriptUrl;s.dataset.offer=c.cashflowOfferId;s.async=true;s.dataset.nowprocket='';s.dataset.noMinify='1';s.dataset.noOptimize='1';s.dataset.cfasync='false';document.head.appendChild(s)}}());
