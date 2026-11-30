import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { catalogue } from '../../src/components/storefront/catalog';

export function shopifyUrl(href: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const u = new URL(href, 'https://wonof1.com');
  const parts = u.pathname.split('/').filter(Boolean);
  if (parts[0] === 'product' && parts[2]) {
    u.pathname = '/pages/shop-' + parts[2];
    u.searchParams.set('department', parts[1]);
  } else if (['men', 'women', 'unisex'].includes(parts[0])) {
    u.pathname = '/pages/' + parts[0];
    if (parts[1]) u.searchParams.set('category', decodeURIComponent(parts[1]));
  }
  return u.pathname + u.search + u.hash;
}

export function virtualPath(url: URL) {
  const match = /^\/pages\/(men|women|unisex)$/.exec(url.pathname);
  if (match) return '/' + match[1] + (url.searchParams.get('category') ? '/' + encodeURIComponent(url.searchParams.get('category')!) : '');
  const product = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(url.pathname);
  if (product) {
    const item = catalogue.find(p => p.id === product[1]);
    const requested = url.searchParams.get('department');
    const department = item?.audience === 'Unisex' && ['men','women','unisex'].includes(requested ?? '') ? requested : item?.audience.toLowerCase();
    return item ? `/product/${department}/${item.id}` : '/';
  }
  return '/';
}

type Router = { push: (href: string, options?: {scroll?:boolean}) => void };
const Context = createContext<{path:string;router:Router}>({path:'/',router:{push(){}}});
export function RouterProvider({path, router, children}:{path:string;router:Router;children:ReactNode}) {
  return <Context.Provider value={{path,router}}>{children}</Context.Provider>;
}
export const usePathname = () => useContext(Context).path;
export const useRouter = () => useContext(Context).router;

export default function Link({href, children, onClick, prefetch: _prefetch, scroll, replace: _replace, ...props}: AnchorHTMLAttributes<HTMLAnchorElement> & {href:string;prefetch?:boolean;scroll?:boolean;replace?:boolean}) {
  const router = useRouter();
  return <a {...props} href={shopifyUrl(href)} data-store-route={href} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === '_blank' || !href.startsWith('/') || href.startsWith('//')) return;
    if (!/^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(href)) return;
    event.preventDefault();router.push(href,{scroll});
  }}>{children}</a>;
}
