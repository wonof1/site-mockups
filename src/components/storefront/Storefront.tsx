"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { transitionHome, useProductTransitions } from "./useProductTransitions";
import { HolidayBanner } from "./HolidayBanner";
import { SignupPopup } from "./SignupPopup";
import { MobileMenu } from "./MobileMenu";
import { InstagramFeed } from "./InstagramFeed";
import { backImage, catalogue, departments, departmentCategories, departmentProducts, formatPrice, isDepartment, type Department, type Product, type Variant } from "./catalog";
import { PurchaseOptions } from "./PurchaseOptions";
import { CartLink } from "./CartLink";
import { BagDrawer } from "./BagDrawer";
import type { BuyOption } from "./shopify";
import { ClothingRail } from "./ClothingRail";
import { HangerRail } from "./HangerRail";
import { HeroIntro } from "./HeroIntro";
import assets from "./assets.json";
import { useStorePreferences } from "./StorePreferences";
import { scrollBehavior } from "./motion";
import { useListed } from "./listing";
import { useShopifyGalleries, withShopifyPhotos } from "./gallery";

const title = (s: string) => ({ men: "Men", women: "Women", unisex: "Unisex" }[s] || s);
const url = (p: Product, dept: string) => `/product/${dept}/${p.id}`;
const categoryUrl = (dept: string, category?: string) => `/${dept}${category ? "/" + encodeURIComponent(category) : ""}`;
function Photo({ src, alt, eager = false, className }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

// Model photos fill the card edge to edge; square garment renders stay inset on the card colour.
function markPhoto(img: HTMLImageElement | null) {
  if (!img?.naturalWidth) return;
  if (img.naturalWidth / img.naturalHeight < 0.9) img.dataset.photo = "";
  else delete img.dataset.photo;
}
function CardPhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img key={src} ref={markPhoto} onLoad={e => markPhoto(e.currentTarget)} src={src} alt={alt} className={className} loading="lazy" decoding="async" />;
}

function Breadcrumb({ children }: { children: ReactNode }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>{children}</nav>;
}

function altText(p: Product, v: Variant, view?: string) {
  return `${p.name}, ${v.name}${view ? `, ${view}` : ""}`;
}
// Each route remounts Storefront, so the previous path must outlive the component.
let lastPath: string | null = null;
const wordmarkTank = catalogue.find(p => p.styleId === "w03")!;
const logoTank = catalogue.find(p => p.styleId === "w04")!;

export default function Storefront({ buyOptions = [] }: { buyOptions?: BuyOption[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const transitionToProduct = useProductTransitions(pathname, router);
  const parts = pathname.split("/").filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const page = parts[0] || "home";
  const [selected, setSelected] = useStorePreferences();
  const logoStyle = selected.tankLogo === 1 ? "w04" : "w03";
  const [productColour, setProductColour] = useState<{ path: string; index: number } | null>(null);
  const [open, setOpen] = useState<Department | "all" | null>(null);
  const closeMenu = useCallback(() => setOpen(null), []);
  const [scrolled, setScrolled] = useState(false);
  const shown = useListed();
  const galleries = useShopifyGalleries();
  // The two cross-back tanks share one card with a logo toggle, but only while Shopify lists both.
  const tankPair = shown(wordmarkTank) && shown(logoTank);
  const cardStyles = (p: Product) => shown(p) && !(tankPair && p.styleId === "w04");

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const main = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const suppressFocus = useRef(false);
  // Trying a colour on the detail page must not overwrite the originating card.
  const selectedIndex = (p: Product) => page === "product" && p.id === parts[2] && productColour?.path === pathname
    ? productColour.index : selected[p.id] ?? 0;
  const variant = (p: Product) => withShopifyPhotos(galleries, p, p.variants[selectedIndex(p)]);
  const choose = (p: Product, index: number) => {
    if (page === "product") setProductColour({ path: pathname, index });
    else setSelected(s => ({ ...s, [p.id]: index }));
  };

  useEffect(() => {
    setOpen(null);
    setProductColour(null);
    const from = lastPath;
    lastPath = pathname;
    if (from && from !== pathname) {
      // Coming back from a product, resume on the card the shopper opened.
      const links = from.startsWith("/product/") ? Array.from(main.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []).filter(a => a.getAttribute("href") === from) : [];
      const card = links.find(a => a.closest("h2")) ?? links[0];
      (card ?? main.current)?.focus({ preventScroll: true });
    }
  }, [pathname]);

  // Warm the next likely photos: this colour's back view and every other colour's front.
  const viewing = page === "product" ? catalogue.find(item => item.id === parts[2]) : undefined;
  const viewingSku = viewing ? variant(viewing).sku : undefined;
  useEffect(() => {
    if (!viewing) return;
    const current = viewing.variants.find(v => v.sku === viewingSku);
    const urls: string[] = [current && backImage(current), ...viewing.variants.filter(v => v !== current).map(v => v.image)]
      .flatMap(src => typeof src === "string" ? [src] : []);
    const timer = window.setTimeout(() => urls.forEach(src => { const img = new Image(); img.decoding = "async"; img.src = src; }), 250);
    return () => clearTimeout(timer);
  }, [viewing, viewingSku]);

  useEffect(() => {
    const closeOutside = (e: Event) => { if (!navigation.current?.contains(e.target as Node)) setOpen(null); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      if (navigation.current?.contains(document.activeElement)) {
        suppressFocus.current = true; trigger.current?.focus(); suppressFocus.current = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    if (new URLSearchParams(location.search).get("motion") === "reduce") document.documentElement.classList.add("reduced");
    return () => { document.removeEventListener("pointerdown", closeOutside); document.removeEventListener("focusin", closeOutside); document.removeEventListener("keydown", escape); document.documentElement.classList.remove("reduced"); };
  }, []);

  function swatches(p: Product) {
    return <div className="swatches" role="group" aria-label={`${p.name} colours`}>{p.variants.map((v, i) => <button key={v.name} className="swatch" aria-label={v.name} title={v.name} aria-pressed={selectedIndex(p) === i} style={{ "--colour": v.hex } as CSSProperties} onClick={() => choose(p, i)}><i /></button>)}</div>;
  }
  function card(base: Product, dept: string) {
    const tank = tankPair && base.styleId === "w03";
    const p = tank ? catalogue.find(item => item.styleId === logoStyle)! : base;
    const colour = variant(p);
    const back = backImage(colour);
    return <article key={base.id} className="product-card" data-product={base.id}>
      <Link className={`picture${back ? " has-back" : ""}`} href={url(p, dept)}>
        <CardPhoto src={colour.image} alt={altText(p, colour, back ? "front" : undefined)} />
        {back && <CardPhoto className="card-back" src={back} alt="" />}
      </Link>
      <h2><Link href={url(p, dept)}>{p.name}</Link></h2>
      <p className="card-category">{p.categoryLabel}</p>
      <p className="card-price">{formatPrice(p.price)}</p>
      <p className="card-colour">{colour.name}<span aria-hidden="true"> · </span>{p.variants.length} colours</p>
      {tank ? <div className="treatment-options" role="group" aria-label="Tank logo">{["w03", "w04"].map(id => <button key={id} aria-pressed={logoStyle === id} onClick={() => {
        const next = catalogue.find(item => item.styleId === id)!;
        setSelected(state => ({ ...state, tankLogo: id === "w04" ? 1 : 0, [next.id]: Math.max(0, next.variants.findIndex(v => v.name === colour.name)) }));
      }}>{id === "w03" ? "Wordmark" : "Logo"}</button>)}</div> : null}
      {swatches(p)}
    </article>;
  }
  function Home() {
    const listed = catalogue.filter(shown);
    const cards = catalogue.filter(cardStyles);
    return <>
      <section id="top" className="hero"><HeroIntro /><div className="hero-caption"><div className="hero-title"><p className="hero-eyebrow">Collection 001 · Padel apparel</p><h1>WON OF ONE</h1></div><nav className="hero-links" aria-label="Shop apparel"><Link href="/men">Shop men</Link><Link href="/women">Shop women</Link></nav></div></section>
      <HangerRail />
      <ClothingRail title="Shop Collection 001" count={cards.length} summary={<>{listed.length} styles · {listed.reduce((sum, p) => sum + p.variants.length, 0)} colourways</>}>{cards.map(p => card(p, p.audience.toLowerCase()))}</ClothingRail>
      <section className="category-stories" aria-label="Shop by category">
        {/* Garment-only shots so both tiles sit on the same background. */}
        {([["men-s-athletic-t-shirt", "Black", "/storefront/shoot/m01-black-product-front.webp"], ["women-s-lycra-high-waisted-leggings", "Black", undefined]] as const).map(([id, colourName, image]) => {
          const p = catalogue.find(item => item.id === id);
          if (!p || !shown(p)) return null;
          const href = categoryUrl(p.audience.toLowerCase(), p.category);
          const colour = p.variants.find(v => v.name === colourName) ?? p.variants[0];
          return <article className="category-story" key={p.id} data-product={p.id}>
            <Link className="story-image" href={href} tabIndex={-1} aria-hidden="true"><Photo src={image ?? colour.image} alt="" /></Link>
            <div className="story-caption"><h2>{p.category}</h2><Link href={href}>Shop {p.audience.toLowerCase()}’s {p.category.toLowerCase()}</Link></div>
          </article>;
        })}
      </section>
    </>;
  }
  function Collection({ dept, category }: { dept: Department; category?: string }) {
    const categories = departmentCategories(dept, shown);
    const items = departmentProducts(dept, shown).filter(p => !category || p.category === category);
    const ownStyles = items.filter(p => p.audience !== "Unisex");
    const boxyStyles = items.filter(p => p.audience === "Unisex");
    return <section className="collection">
      <Breadcrumb>{category ? <><Link href={`/${dept}`}>{title(dept)}</Link><span aria-hidden="true">/</span><span aria-current="page">{category}</span></> : <span aria-current="page">{title(dept)}</span>}</Breadcrumb>
      <div className="collection-heading"><h1>{category || title(dept)}</h1><p>{ownStyles.length && boxyStyles.length ? `${ownStyles.length} styles · ${boxyStyles.length} unisex` : `${items.length} ${items.length === 1 ? "style" : "styles"}`}</p></div>
      <nav className="categories" aria-label={`${title(dept)} categories`}><Link href={`/${dept}`} aria-current={!category ? "page" : undefined}>All {dept}</Link>{categories.map(c => <Link key={c} href={categoryUrl(dept, c)} aria-current={c === category ? "page" : undefined}>{c}</Link>)}</nav>
      <label className="mobile-filter"><select aria-label={`${title(dept)} category`} value={categoryUrl(dept, category)} onChange={e => { router.push(e.target.value, { scroll: false }); }}><option value={`/${dept}`}>All {dept}</option>{categories.map(c => <option key={c} value={categoryUrl(dept, c)}>{c}</option>)}</select></label>
      {ownStyles.length > 0 && <div className="products">{ownStyles.filter(cardStyles).map(p => card(p, dept))}</div>}
      {boxyStyles.length > 0 && <section className={`boxy-collection${ownStyles.length ? " has-preceding-styles" : ""}`} aria-labelledby="boxy-collection-title">
        <div className="boxy-collection-heading"><div><p className="hero-eyebrow">Unisex</p><h2 id="boxy-collection-title">Boxy tees</h2></div><p>Two styles. Made for everyone.</p></div>
        <div className="products boxy-products">{boxyStyles.map(p => card(p, dept))}</div>
      </section>}
    </section>;
  }
  function ProductPage({ p, dept }: { p: Product; dept: string }) {
    const back = `/${dept}`;
    const category = categoryUrl(dept, p.category);
    const colour = variant(p);
    const views = colour.photos;
    const related = (isDepartment(dept) ? departmentProducts(dept, shown) : catalogue)
      .filter(item => cardStyles(item) && item.styleId !== p.styleId && !(p.styleId === "w04" && item.styleId === "w03"))
      .slice(0, 4);
    return <section className="product-page">
      <Breadcrumb><Link href={back}>{title(dept)}</Link><span aria-hidden="true">/</span><Link href={category}>{p.category}</Link></Breadcrumb>
      <div className="product-layout product-layout--split">
        <div className={`product-gallery${views.length > 1 ? " has-many" : ""}`} role="group" aria-label={`${p.name}, ${colour.name} photos`}>
          {views.map((view, index) => <figure key={view.src} className={`product-photo${/^product/i.test(view.label) ? " is-product" : ""}`}>
            <Photo src={view.src} alt={altText(p, colour, view.label)} eager={index < 2} />
          </figure>)}
        </div>
        <div className="product-info">
          <p className="product-eyebrow"><Link href={back}>{title(dept)}</Link><span aria-hidden="true"> · </span><Link href={category}>{p.category}</Link></p>
          <h1 className="product-name">{p.name.replace(/^won of one\s+/i, "")}</h1>
          <p className="detail-price">{formatPrice(p.price)}</p>
          <p className="chosen"><span>Colour</span> {colour.name}</p>{swatches(p)}
          <PurchaseOptions key={colour.sku} styleId={p.styleId} productName={p.name} options={buyOptions.filter(o => o.colour.toLowerCase() === colour.name.toLowerCase())} />
          <div className="product-sections">
            <details>
              <summary>Details</summary>
              <ul>
                <li>{p.categoryLabel}</li>
                <li>Colour: {colour.name}</li>
                <li>Style: {colour.sku}</li>
                <li>Produced and shipped by our manufacturing partner.</li>
              </ul>
            </details>
            <details>
              <summary>Shipping &amp; returns</summary>
              <p>Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates.</p>
              <p>If an item arrives faulty, damaged or wrong, email <a href="mailto:support@wonof1.com">support@wonof1.com</a> within 14 days of delivery and we’ll send a replacement or a refund. We don’t accept change-of-mind returns, including the wrong size, so please check the size guide first.</p>
              <p><Link href="https://wonof1.com/terms/">Full terms</Link></p>
            </details>
          </div>
        </div>
      </div>
      {related.length > 0 && <section className="related-products" aria-labelledby="related-title">
        <h2 id="related-title">You may also like</h2>
        <div className="products">{related.map(item => card(item, dept))}</div>
      </section>}
    </section>;
  }

  let content: ReactNode;
  if (isDepartment(page)) content = Collection({ dept: page, category: parts[1] });
  else if (page === "product") {
    const p = catalogue.find(item => item.id === parts[2]);
    if (p) content = ProductPage({ p, dept: parts[1] });
  } else if (page === "home") content = Home();
  return <>
    <a className="skip" href="#main">Skip to content</a>{page !== "home" && <div className="strip" />}
    <div ref={navigation} onClickCapture={transitionToProduct} className={`site-navigation${page === "home" ? " home-navigation" : ""}${scrolled ? " is-scrolled" : ""}`} onPointerLeave={() => { if (window.innerWidth > 650) setOpen(null); }}>
      <HolidayBanner />
      <header className="header"><svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}><defs><filter id="header-white-mark" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" /><feComposite in2="SourceGraphic" operator="in" /></filter></defs></svg><button className="menu-button" aria-expanded={open === "all"} aria-haspopup="dialog" onClick={e => { trigger.current = e.currentTarget; setOpen(open ? null : "all"); }}>Menu</button><nav className="main-nav" aria-label="Shop">{departments.map(d => <Link key={d} href={`/${d}`} aria-expanded={open === d} aria-controls="menu" onPointerEnter={e => { if (e.pointerType === "mouse") { trigger.current = e.currentTarget; setOpen(d); } }} onFocus={e => { if (!suppressFocus.current && window.innerWidth > 650) { trigger.current = e.currentTarget; setOpen(d); } }} onKeyDown={e => { if (e.key === "ArrowDown") { e.preventDefault(); trigger.current = e.currentTarget; setOpen(d); requestAnimationFrame(() => menu.current?.querySelector("a")?.focus()); } }} onClick={() => setOpen(null)}>{title(d)}</Link>)}</nav><Link className="brand" href="/#top" aria-label="WON OF ONE home" onPointerEnter={() => setOpen(null)} onClick={e => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        setOpen(null);
        if (page === "home") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: scrollBehavior() });
        } else {
          e.preventDefault();
          transitionHome(() => router.push("/#top", { scroll: false }));
        }
      }}><Photo src={assets.logo} alt="WON OF ONE" eager /></Link><nav className="edition-nav" onPointerEnter={() => setOpen(null)}><CartLink /></nav></header>
      <div ref={menu} id="menu" className="menu" hidden={!open || open === "all"} onClick={() => setOpen(null)}>{(open === "all" ? departments : open ? [open] : []).map(d => <nav key={d} aria-label={`${title(d)} categories`}>{open === "all" && <strong><Link href={`/${d}`}>{title(d)}</Link></strong>}<Link href={`/${d}`}>Shop all {d}</Link>{departmentCategories(d, shown).map(c => <Link key={c} href={categoryUrl(d, c)}>{c}</Link>)}</nav>)}</div>
      <MobileMenu open={open === "all"} close={closeMenu} groups={departments.map(d => ({ label: title(d), href: `/${d}`, links: departmentCategories(d, shown).map(c => ({ label: c, href: categoryUrl(d, c) })) }))} />
    </div>
    <main id="main" ref={main} tabIndex={-1} onClickCapture={transitionToProduct}>{content}</main>
    <SignupPopup />
    <BagDrawer />
    {page === "home" && <InstagramFeed />}
    <footer className="live-footer"><span>WO1 · WON OF ONE</span><nav aria-label="Legal"><a href="https://wonof1.com/privacy/">Privacy</a><a href="https://wonof1.com/terms/">Terms</a></nav><span>© {new Date().getFullYear()}</span></footer>
  </>;
}
