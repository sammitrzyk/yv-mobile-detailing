import Link from "next/link";
import { Phone } from "lucide-react";

const serviceLinks = [
  { href: "/detailing", label: "Detailing Packages" },
  { href: "/ceramic-coating", label: "Ceramic Coating" },
  { href: "/paint-correction", label: "Paint Correction" },
  { href: "/add-ons", label: "Add-On Services" },
];

const companyLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
  { href: "/contact", label: "Get a Quote" },
];

const serviceAreas = [
  "Lemoyne, PA",
  "Camp Hill, PA",
  "Harrisburg, PA",
  "Mechanicsburg, PA",
  "New Cumberland, PA",
  "Carlisle, PA",
];

export function Footer() {
  return (
    <footer
      style={{
        background: "#0C0B09",
        borderTop: "1px solid #1E1E1E",
      }}
      className="pt-16 pb-8"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div
          className="grid gap-12 pb-12"
          style={{
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
            borderBottom: "1px solid #1E1E1E",
          }}
        >
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 no-underline" style={{ textDecoration: "none" }}>
              <div
                className="w-9 h-9 flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: "#C41C1C" }}
              >
                YV
              </div>
              <div
                className="text-sm font-bold"
                style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}
              >
                YV Mobile Detailing
              </div>
            </Link>
            <p
              className="mt-3 text-sm leading-relaxed max-w-[240px]"
              style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}
            >
              Premium mobile auto detailing serving Lemoyne, PA and surrounding
              areas up to 20 miles. We bring the detail shop to you.
            </p>
            <a
              href="tel:+12232892022"
              className="flex items-center gap-1.5 mt-5 text-sm font-semibold transition-colors"
              style={{
                color: "#F0EDE6",
                fontFamily: "var(--font-outfit)",
                textDecoration: "none",
              }}
            >
              <Phone size={13} />
              (223) 289-2022
            </a>
          </div>

          {/* Services */}
          <div>
            <h6
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)", letterSpacing: "0.1em" }}
            >
              Services
            </h6>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              {serviceLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors"
                    style={{
                      color: "#999999",
                      fontFamily: "var(--font-outfit)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h6
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)", letterSpacing: "0.1em" }}
            >
              Company
            </h6>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              {companyLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors"
                    style={{
                      color: "#999999",
                      fontFamily: "var(--font-outfit)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h6
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)", letterSpacing: "0.1em" }}
            >
              Service Area
            </h6>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <span
                    className="text-sm"
                    style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}
                  >
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between mt-8 flex-wrap gap-2">
          <p
            className="text-xs"
            style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}
          >
            © 2025 YV Mobile Detailing. All rights reserved. · 319 S 3rd St,
            Lemoyne, PA 17043
          </p>
          <div
            className="text-sm"
            style={{ color: "#fbbf24", letterSpacing: "2px" }}
          >
            ★★★★★{" "}
            <span
              style={{ color: "#999999", fontFamily: "var(--font-outfit)", letterSpacing: "normal" }}
              className="text-xs"
            >
              5.0 · 117+ Reviews
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
