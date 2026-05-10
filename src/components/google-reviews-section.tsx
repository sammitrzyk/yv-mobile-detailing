import Link from "next/link";
import { ElfsightReviews } from "@/components/elfsight-reviews";

export function GoogleReviewsSection() {
  return (
    <section style={{ position: "relative", background: "#0A0908", padding: "5.5rem 0 5.5rem", overflow: "hidden" }}>

      {/* section vignette */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 90% at 50% 50%,transparent 35%,rgba(0,0,0,0.40) 100%)", pointerEvents: "none" }} />
      {/* top transition */}
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 130, background: "linear-gradient(180deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />
      {/* bottom transition to FAQ */}
      <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 130, background: "linear-gradient(0deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 2 }}>

        {/* Header */}
        <div style={{ marginBottom: "2.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
            <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.57rem", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#C41C1C" }}>
              Google Reviews
            </span>
          </div>
          <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.4rem,3.6vw,3.4rem)", fontWeight: 400, letterSpacing: "0.02em", color: "#F0EDE6", margin: "0 0 0.75rem", lineHeight: 1.04 }}>
            Hear from local drivers.
          </h2>
          <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#888888", lineHeight: 1.76, maxWidth: 460, margin: "0 0 0.6rem" }}>
            Real feedback from customers around Lemoyne, Harrisburg, and Central PA.
          </p>
          <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.75rem", color: "#5A5A5A", margin: 0, letterSpacing: "0.04em" }}>
            <span style={{ color: "#F5C518" }}>★★★★★</span>&nbsp; 5.0 rating · 117+ Google reviews
          </p>
        </div>

        {/* Elfsight widget */}
        <ElfsightReviews />

        {/* CTAs */}
        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", marginTop: "2.25rem" }}>
          <a
            href="https://g.page/r/CYour-Google-Review-Link/review"
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Read More Reviews
          </a>
          <Link
            href="/contact"
            style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Request a Quote
          </Link>
        </div>

      </div>
    </section>
  );
}
