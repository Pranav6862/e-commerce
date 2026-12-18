import { buttonVariants } from "@/components/ui/button";
/** React island within the existing storefront router. */
export function Hero() {
  return <section className="hero" id="hero">
    <div className="hero-atmosphere" aria-hidden="true" />
    <div className="hero-canvas" id="heroCanvas" aria-hidden="true"><div className="hero-art" /></div>
    <div className="hero-inner">
      <h1 className="hero-title">Useful things, chosen with intent.</h1>
      <p className="hero-sub">Thoughtful objects for the kitchen, home and everyday life. A small collection, with room to discover.</p>
      <div className="hero-ctas"><a data-slot="button" className={buttonVariants({ size: "lg" })} data-magnetic="0.2" href="#/shop" data-link>Shop all objects</a></div>
    </div>
    <div className="hero-bottom">
      <nav className="hero-categories" aria-label="Shop by category">
        <a href="#/shop?cat=kitchen" data-link>Kitchen</a>
        <a href="#/shop?cat=home" data-link>Home &amp; cleaning</a>
        <a href="#/shop?cat=tech" data-link>Electronics</a>
      </nav><span className="hero-scroll">Scroll to explore</span>
    </div>
  </section>;
}
