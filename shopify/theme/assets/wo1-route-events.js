// Shopify emits the initial page view. The WO1 router also changes pages in place.
(() => {
  if (!document.getElementById('wo1-storefront')) return;

  function currentRoute() {
    const category = new URLSearchParams(location.search).get('category');
    return { path: location.pathname, category: ['Tops', 'Bottoms'].includes(category) ? category : null };
  }

  let previous = currentRoute();
  function onNavigation() {
    const route = currentRoute();
    if (route.path === previous.path && route.category === previous.category) return;
    previous = route;
    window.Shopify?.analytics?.publish?.('wo1:route_viewed', route);
  }

  if (window.navigation) {
    window.navigation.addEventListener('currententrychange', onNavigation);
  } else {
    // Older browsers have popstate for back/forward, but no pushState event.
    const pushState = history.pushState;
    history.pushState = function (...args) {
      const result = pushState.apply(this, args);
      onNavigation();
      return result;
    };
    window.addEventListener('popstate', onNavigation);
  }
})();
