// Install as a Shopify custom pixel with Analytics permission required.
const projectToken = 'phc_pgnm26qvSe6DsvpwZYv3oLxafda2CLG3datb6NzQ7TWX';
let privacy = init.customerPrivacy;
let previousPage;
api.customerPrivacy.subscribe('visitorConsentCollected', event => {
  privacy = event.customerPrivacy;
  if (!privacy?.analyticsProcessingAllowed) previousPage = undefined;
});

function allowed(event) {
  return privacy?.analyticsProcessingAllowed === true && event.clientId &&
    navigator.doNotTrack !== '1' && navigator.globalPrivacyControl !== true;
}

function capture(event, name, path, properties = {}) {
  const location = event.context.document.location;
  return fetch('https://us.i.posthog.com/i/v0/e/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
    body: JSON.stringify({
      api_key: projectToken,
      distinct_id: event.clientId,
      event: name,
      timestamp: event.timestamp,
      properties: {
        $host: location.hostname,
        $current_url: location.origin + path,
        $pathname: path,
        $process_person_profile: false,
        source: 'shopify_storefront',
        shopify_event_id: event.id,
        ...properties,
      },
    }),
  }).catch(() => {});
}

// Limit URLs to public catalogue routes. Checkout and cart URLs can carry tokens.
function publicPath(pathname) {
  const path = pathname.replace(/^\/[a-z]{2}(?:-[a-z]{2})?(?=\/)/i, '').replace(/\/$/, '') || '/';
  if (/^\/(?:checkouts?|orders)(?:\/|$)/.test(path)) return '/checkout';
  if (/^\/cart(?:\/|$)/.test(path)) return '/cart';
  if (path === '/' || /^\/(?:password|pages\/[a-z0-9-]+|products\/[a-z0-9-]+|collections\/[a-z0-9-]+)$/.test(path)) return path;
}

function pageViewed(event) {
  if (!allowed(event)) return;
  const url = new URL(event.context.document.location.href);
  const soft = event.name === 'wo1:route_viewed';
  const path = publicPath(soft ? event.customData.path : url.pathname);
  if (!path) { previousPage = undefined; return; }
  const filter = soft ? event.customData.category : url.searchParams.get('category');
  const category = ['Tops', 'Bottoms'].includes(filter) ? filter : undefined;
  const key = JSON.stringify([path, category]);
  if (key === previousPage) return;
  previousPage = key;
  capture(event, '$pageview', path, { category });
  const product = /^\/(?:products\/|pages\/shop-)([a-z0-9-]+)$/.exec(path);
  if (product) capture(event, 'product_viewed', path, { product_handle: product[1] });
}

analytics.subscribe('page_viewed', pageViewed);
analytics.subscribe('wo1:route_viewed', event => {
  if (typeof event.customData?.path === 'string') pageViewed(event);
});
analytics.subscribe('product_added_to_cart', event => {
  if (!allowed(event)) return;
  const line = event.data.cartLine;
  if (!line?.merchandise) return;
  const path = publicPath(event.context.document.location.pathname) || '/cart';
  return capture(event, event.name, path, {
    product_id: line.merchandise.product?.id,
    variant_id: line.merchandise.id,
    quantity: line.quantity,
  });
});
for (const name of ['checkout_started', 'checkout_completed']) {
  analytics.subscribe(name, event => {
    if (!allowed(event)) return;
    const price = event.data.checkout?.totalPrice;
    return capture(event, name, '/checkout', { total: price?.amount, currency: price?.currencyCode });
  });
}
