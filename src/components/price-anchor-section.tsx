import Link from "next/link";

export function PriceAnchorSection() {
  return (
    <section className="price-anchor-section">
      <div className="price-anchor-inner">

        <div className="price-anchor-col">
          <span className="price-anchor-eyebrow">What Many Shops Add Later</span>
          <h2 className="pac-heading-left">
            The extras can<br />stack up fast.
          </h2>
          <p className="pac-body">
            Clay bar, steam cleaning, interior protection, leather conditioning, ceramic spray protection, and deeper prep are often treated like add-ons elsewhere.
          </p>
        </div>

        <div className="price-anchor-divider" />

        <div className="price-anchor-col">
          <span className="price-anchor-eyebrow">What YV Builds In</span>
          <h2 className="pac-heading-right">
            A full reset<br />starts at $260.
          </h2>
          <p className="pac-body pac-body--right">
            Interior cleaning, exterior prep, protected surfaces, and a cleaner finish — without turning every normal step into an upsell.
          </p>
          <Link href="/detailing" className="price-anchor-cta">Book Full Detail</Link>
          <span className="price-anchor-note">Shop pricing starts at $260. Mobile service available from $300.</span>
        </div>

      </div>
    </section>
  );
}
