import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const pixel = readFileSync(new URL('./posthog.js', import.meta.url), 'utf8');
function sandbox(consent, navigator = {}) {
  const handlers = new Map();
  const requests = [];
  const subscribe = (name, callback) => handlers.set(name, callback);
  runInNewContext(pixel, {
    init: { customerPrivacy: { analyticsProcessingAllowed: consent } },
    navigator, URL, analytics: { subscribe }, api: { customerPrivacy: { subscribe } },
    fetch: async (_, options) => requests.push(JSON.parse(options.body)),
  });
  function emit(name, path = '/', data = {}, customData = {}) {
    handlers.get(name)({ name, data, customData, clientId: 'anonymous-shopper', id: 'shopify-event',
      context: { document: { location: new URL(path, 'https://wonof1.com') } } });
  }
  const allow = value => handlers.get('visitorConsentCollected')({ customerPrivacy: { analyticsProcessingAllowed: value } });
  return { emit, allow, requests };
}

test('sends only while analytics is allowed, including after consent changes', () => {
  const { emit, allow, requests } = sandbox(undefined);
  emit('page_viewed');
  allow(true);
  emit('page_viewed');
  allow(false);
  emit('checkout_started');
  allow(true);
  emit('page_viewed');
  assert.deepEqual(requests.map(x => x.event), ['$pageview', '$pageview']);
  for (const signal of [{ doNotTrack: '1' }, { globalPrivacyControl: true }]) {
    const blocked = sandbox(true, signal);
    blocked.emit('page_viewed');
    assert.equal(blocked.requests.length, 0);
  }
});

test('records filtered collections and product navigation once per visit', () => {
  const { emit, requests } = sandbox(true);
  emit('page_viewed', '/pages/women?category=Tops&email=private');
  emit('wo1:route_viewed', '/', {}, { path: '/pages/women', category: 'Tops' });
  emit('wo1:route_viewed', '/', {}, { path: '/products/boxy-tee' });
  emit('page_viewed', '/products/boxy-tee?tracking=private');
  emit('wo1:route_viewed', '/', {}, { path: '/pages/women', category: 'Bottoms' });
  assert.deepEqual(requests.map(x => x.event), ['$pageview', '$pageview', 'product_viewed', '$pageview']);
  assert.equal(requests[2].properties.product_handle, 'boxy-tee');
  assert.equal(requests[3].properties.category, 'Bottoms');
  assert.ok(!JSON.stringify(requests).includes('private'));
});

test('maps Shopify cart and checkout events without copying customer data or checkout tokens', () => {
  const { emit, requests } = sandbox(true);
  emit('product_added_to_cart', '/products/boxy-tee', { cartLine: {
    merchandise: { id: 'variant', product: { id: 'tee' } }, quantity: 2, attributes: { note: 'private' },
  } });
  for (const name of ['page_viewed', 'checkout_started', 'checkout_completed']) {
    emit(name, '/checkouts/cn/private?key=private', { checkout: { email: 'private', totalPrice: { amount: 38, currencyCode: 'CAD' } } });
  }
  assert.deepEqual(requests.map(x => x.event), ['product_added_to_cart', '$pageview', 'checkout_started', 'checkout_completed']);
  assert.equal(requests[0].properties.variant_id, 'variant');
  assert.equal(requests[0].properties.quantity, 2);
  assert.equal(requests[3].properties.total, 38);
  assert.equal(requests[3].properties.$pathname, '/checkout');
  assert.ok(!JSON.stringify(requests).includes('private'));
});
