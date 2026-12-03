import { useEffect, useMemo, useState } from 'react';
import { hydrateRoot } from 'react-dom/client';
import Storefront from '../../src/components/storefront/Storefront';
import { StorePreferences } from '../../src/components/storefront/StorePreferences';
import { catalogue } from '../../src/components/storefront/catalog';
import { RouterProvider, shopifyUrl, virtualPath } from './router';
import type { BuyOption } from '../../src/components/storefront/shopify';
import { setListedProducts } from '../../src/components/storefront/listing';
import { setShopifyGalleries } from '../../src/components/storefront/gallery';

const root = document.getElementById('wo1-storefront');
function App() {
  const [path,setPath] = useState(root?.dataset.path || '/');
  const [purchase,setPurchase] = useState<{path:string;options:BuyOption[]}>({path:'',options:[]});
  const router = useMemo(()=>({push(href:string,options?:{scroll?:boolean}) {
    const u=new URL(shopifyUrl(href),location.origin);
    history.pushState(null,'',u);
    const next=virtualPath(u);setPath(next);
    if(options?.scroll!==false)window.scrollTo({top:0,behavior:'instant'});
    if(u.hash)requestAnimationFrame(()=>document.getElementById(u.hash.slice(1))?.scrollIntoView());
  }}),[]);
  useEffect(()=>{
    const sync=()=>setPath(virtualPath(new URL(location.href)));
    sync();window.addEventListener('popstate',sync);
    return()=>window.removeEventListener('popstate',sync);
  },[]);
  useEffect(()=>{
    const item=catalogue.find(p=>p.id===path.split('/')[3]);
    document.title=item ? `${item.name} | WON OF ONE` : `${path==='/'?'WON OF ONE':path.split('/')[1].replace(/^./,c=>c.toUpperCase())+' | WON OF ONE'}`;
    if(!item)return;
    const controller=new AbortController();
    fetch(`/products/${encodeURIComponent(item.id)}.js`,{signal:controller.signal,headers:{Accept:'application/json'}})
      .then(async response=>{
        if(!response.ok)return [];
        const p=await response.json();
        const names=p.options.map((o:string|{name:string})=>typeof o==='string'?o:o.name);
        const colourIndex=names.findIndex((n:string)=>/^(color|colour)$/i.test(n));
        const sizeIndex=names.findIndex((n:string)=>/^size$/i.test(n));
        if(colourIndex<0||sizeIndex<0||(window as unknown as {Shopify?:{currency?:{active?:string}}}).Shopify?.currency?.active!=='CAD')return [];
        return p.variants.filter((v:{available:boolean;price:number})=>v.available&&v.price===item.price).map((v:{id:number;options:string[]})=>({colour:v.options[colourIndex],size:v.options[sizeIndex],href:`/cart/${v.id}:1`,variantId:v.id}));
      }).then(options=>setPurchase({path,options})).catch(error=>{if(error.name!=='AbortError')setPurchase({path,options:[]})});
    return()=>controller.abort();
  },[path]);
  return <RouterProvider path={path} router={router}><StorePreferences><Storefront buyOptions={purchase.path===path?purchase.options:[]} /></StorePreferences></RouterProvider>;
}
// The theme lists the handles Shopify shows on the online store. An empty list
// means the theme couldn't read it, so every product stays visible.
const listed=root?.dataset.listed?.split(',').filter(Boolean);
if(listed?.length)setListedProducts(listed);
// Catalogue products bring their own photos from Shopify.
try{
  const galleries=JSON.parse(document.getElementById('wo1-gallery')?.textContent||'{}');
  for(const handle of Object.keys(galleries))if(!Array.isArray(galleries[handle]?.images))delete galleries[handle];
  if(Object.keys(galleries).length)setShopifyGalleries(galleries);
}catch{}
if(root)hydrateRoot(root,<App/>);
