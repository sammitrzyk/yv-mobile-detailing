import Link from "next/link";
import { Phone } from "lucide-react";

const AREAS = [
  "Lemoyne", "Harrisburg", "Camp Hill",
  "Mechanicsburg", "New Cumberland", "Enola",
  "Carlisle", "Wormleysburg",
];

export function LocationSection() {
  return (
    <section style={{ position: "relative", background: "#0A0908", padding: "5.5rem 0 5.5rem", overflow: "hidden" }}>

      {/* section vignette */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 90% at 50% 50%,transparent 35%,rgba(0,0,0,0.38) 100%)", pointerEvents: "none" }} />
      {/* top fade from FAQ */}
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 120, background: "linear-gradient(180deg,rgba(5,4,3,0.85) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />
      {/* bottom fade to CTA */}
      <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(0deg,rgba(5,4,3,0.85) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 2 }}>
        <div className="flex flex-col lg:flex-row" style={{ gap: "3.5rem", alignItems: "flex-start" }}>

          {/* Left — copy */}
          <div style={{ flexShrink: 0, width: "100%", maxWidth: 400 }}>

            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
              <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.57rem", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#C41C1C" }}>
                Location & Service Area
              </span>
            </div>

            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.2rem,3.2vw,3rem)", fontWeight: 400, letterSpacing: "0.02em", color: "#F0EDE6", margin: "0 0 1rem", lineHeight: 1.06 }}>
              Lemoyne shop.<br />Mobile service available.
            </h2>

            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#888888", lineHeight: 1.78, margin: "0 0 0.85rem" }}>
              Visit our Lemoyne shop for in-shop services, ceramic coating, paint correction, and weather-sensitive work. Mobile service is available when the job fits your location and conditions.
            </p>

            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.75rem", color: "#5C5C5C", lineHeight: 1.7, margin: "0 0 1.5rem" }}>
              Serving Lemoyne, Harrisburg, Camp Hill, Mechanicsburg, New Cumberland, and nearby Central PA areas.
            </p>

            {/* Area pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem 0.5rem", marginBottom: "2rem" }}>
              {AREAS.map((area) => (
                <span
                  key={area}
                  style={{ fontFamily: "var(--font-outfit)", fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.08em", color: "#555555", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", padding: "0.25rem 0.6rem" }}
                >
                  {area}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <a
                href="https://maps.app.goo.gl/T1bR6MYrM7KWjUReA"
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                Get Directions
              </a>
              <Link
                href="/contact"
                style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:+12232892022"
                style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7 }}
              >
                <Phone size={12} />
                Call Now
              </a>
            </div>

          </div>

          {/* Right — map */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ position: "relative", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.55)" }}>
              {/* thin red top accent */}
              <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(196,28,28,0.22)", zIndex: 2, pointerEvents: "none" }} />
              {/* Google Maps iframe — 319 S 3rd St, Lemoyne PA */}
              <iframe
                src="https://maps.google.com/maps?q=319+S+3rd+St,+Lemoyne,+PA+17043&output=embed&z=15"
                width="100%"
                height="420"
                style={{ display: "block", border: 0, filter: "grayscale(18%) contrast(0.96) brightness(0.92)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="YV Mobile Detailing — 319 S 3rd St, Lemoyne PA"
                allowFullScreen
              />
              {/* inset vignette around map edges */}
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 32px rgba(0,0,0,0.45)", pointerEvents: "none", zIndex: 1 }} />
            </div>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.65rem", color: "#3A3A3A", letterSpacing: "0.06em", margin: "0.6rem 0 0", textAlign: "right" }}>
              319 S 3rd St · Lemoyne, PA 17043
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
