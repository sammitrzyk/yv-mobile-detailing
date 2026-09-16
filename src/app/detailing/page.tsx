"use client";
import Image from "next/image";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, MapPin } from "lucide-react";
import { FloatingQuoteBtn } from "@/components/floating-quote-btn";
import { LocationSection } from "@/components/location-section";
import { GoogleReviewsSection } from "@/components/google-reviews-section";

// ── Data ───────────────────────────────────────────────────────────────────────

const packages = [
  {
    id: "interior",
    name: "Interior Only Detail",
    subtitle: "Deep Interior Cleaning",
    price: "$229",
    badge: "Interior Detail",
    bestFor: "Deep interior cleaning for seats, carpets, mats, panels, vents, cupholders, glass, and high-touch areas.",
    featured: false,
    vehiclePricing: [
      { label: "Coupe / Sedan", mobile: "$279", shop: "$229" },
      { label: "Small SUV / Small Pickup", mobile: "$299", shop: "$249" },
      { label: "Large SUV / Full-Size Pickup", mobile: "$319", shop: "$269" },
      { label: "Minivan", mobile: "$339", shop: "$289" },
    ],
    features: [
      "Full interior vacuum",
      "Compressed air blow-out",
      "Carpet, mat & cloth seat shampoo",
      "Steam cleaning for dash, doors, vents & console",
      "Door panels, trim & jambs cleaned",
      "Interior windows & mirrors cleaned",
      "Leather deep cleaned & conditioned",
      "UV protectant on interior surfaces",
      "Trunk area cleaned",
      "Odor, crumbs & buildup addressed",
    ],
    cta: "Book Interior Detail",
    note: "Shop drop-off saves $50.",
  },
  {
    id: "full",
    name: "Complete Interior & Exterior Detail",
    subtitle: "The Complete Reset",
    price: "$289",
    badge: "Most Popular",
    bestFor: "The complete reset — interior and exterior cleaned together for the best overall value.",
    featured: true,
    vehiclePricing: [
      { label: "Coupe / Sedan", mobile: "$339", shop: "$289" },
      { label: "Small SUV / Small Pickup", mobile: "$359", shop: "$309" },
      { label: "Large SUV / Full-Size Pickup", mobile: "$379", shop: "$329" },
      { label: "Minivan", mobile: "$399", shop: "$349" },
    ],
    features: [
      "Full Interior Detail included",
      "Full Exterior Detail included",
      "Inside-and-out reset in one appointment",
      "Best choice when the whole car feels overdue",
      "Saves more than booking interior and exterior separately",
    ],
    cta: "Book Full Detail",
    note: "Best value for a full reset.",
  },
  {
    id: "exterior",
    name: "Exterior Only Detail",
    subtitle: "Exterior-Focused Cleaning",
    price: "$139",
    badge: "Exterior Detail",
    bestFor: "Exterior-focused cleaning for road film, bugs, wheels, tires, glass, trim, and outside buildup.",
    featured: false,
    vehiclePricing: [
      { label: "Coupe / Sedan", mobile: "$189", shop: "$139" },
      { label: "Small SUV / Small Pickup", mobile: "$199", shop: "$149" },
      { label: "Large SUV / Full-Size Pickup / Minivan", mobile: "$209", shop: "$159" },
    ],
    features: [
      "Exterior hand wash",
      "Bug removal",
      "Road film & surface buildup removed",
      "Wheels, tires & wheel wells cleaned",
      "Exterior glass cleaned",
      "Door jambs cleaned",
      "Clay bar treatment",
      "Premium wax protection — up to 3 months",
      "Tires dressed",
    ],
    cta: "Book Exterior Detail",
    note: "Shop drop-off saves $50.",
  },
];

const addons = [
  { name: "Pet Hair Removal", desc: "For embedded fur in carpets, seats, mats, and cargo areas." },
  { name: "Odor Treatment", desc: "For smoke, food, pet, mildew, or lingering interior smells." },
  { name: "Heavy Stain Extraction", desc: "For deep spills, coffee, salt stains, food stains, and set-in fabric stains." },
  { name: "Headlight Restoration", desc: "For cloudy or yellowed headlights that need clarity restored." },
  { name: "Scuff / Paint Transfer Removal", desc: "For light scuffs, door marks, bumper transfer, and surface-level paint transfer." },
  { name: "Water Spot Removal", desc: "For mineral spots on glass, trim, or paint that do not come off with a normal wash." },
  { name: "Engine Bay Cleaning", desc: "For engine bay dust, grime, and buildup when added to a detail package." },
];

const processSteps = [
  { num: "01", title: "Inspect", desc: "We walk the car before touching it — paint condition, interior state, and problem areas noted upfront." },
  { num: "02", title: "Clean", desc: "Snow foam pre-wash, two-bucket hand wash, wheels, wheel wells, glass, and door jambs." },
  { num: "03", title: "Decontaminate", desc: "Clay bar treatment removes bonded surface contaminants your eye won't catch." },
  { num: "04", title: "Correct & Protect", desc: "Paint correction for swirl and scratch removal, followed by wax or ceramic coating per your package." },
  { num: "05", title: "Final Check", desc: "Every panel, surface, and corner inspected under our hex lighting before the job is called done." },
];

const faqItems = [
  {
    q: "What is included in full-service detailing?",
    a: "Packages are split by scope — interior only, exterior only, or the full interior and exterior together. Every package includes thorough cleaning for its area: vacuum, steam, UV protectant, and leather conditioning on the interior; hand wash, clay bar, wax, and wheel detail on the exterior.",
  },
  {
    q: "What is the difference between Interior, Exterior, and Full Detail?",
    a: "Interior Only covers everything inside — seats, carpets, mats, steam cleaning, leather, UV protectant, and glass. Exterior Only covers everything outside — hand wash, clay bar, wheels, tires, trim, and wax protection. Full Detail is both together, which saves more than booking them separately.",
  },
  {
    q: "Do you offer mobile detailing?",
    a: "Yes. All detail packages are available as mobile service within roughly 15–20 miles of Lemoyne, PA. A $50 mobile fee applies. We bring everything needed — water, power, and equipment.",
  },
  {
    q: "Can ceramic coating be done mobile?",
    a: "Basic ceramic can be applied mobile when conditions allow — clear weather, moderate temperature, and a shaded area. Long-term ceramic coating is performed at our Lemoyne shop where we control lighting and temperature for proper curing.",
  },
  {
    q: "Why would some jobs be better done at the shop?",
    a: "Paint correction and 5-year ceramic require controlled lighting to see defects accurately and consistent temperature for proper curing. Our shop has professional hex lighting and a climate-controlled bay for this reason.",
  },
  {
    q: "Is engine bay cleaning included?",
    a: "Engine bay cleaning is available as an add-on with any detail package.",
  },
  {
    q: "How much does car detailing cost in Lemoyne, PA?",
    a: "Interior Only starts at $229, Exterior Only at $139, and Full Detail at $289 for coupes and sedans. Pricing adjusts for larger vehicles — SUVs, trucks, and minivans are $10–$60 more depending on size. A $50 mobile fee applies to all mobile appointments.",
  },
  {
    q: "Should I book online or request a quote?",
    a: "If you know which package you want, book online and we'll confirm your appointment. If you're unsure which package fits your car, request a quote and we'll help you choose based on your vehicle's condition and what you're looking for.",
  },
];

const notSureCards = [
  { problem: "My car is dirty inside and out.", points: "Full Detail", href: "#packages" },
  { problem: "I want it cleaner and easier to maintain.", points: "Full Detail + Ceramic Coating", href: "#packages" },
  { problem: "My paint is dull, scratched, or swirled.", points: "Paint Correction", href: "/paint-correction" },
  { problem: "I don't know what my car needs.", points: "Request a Quote", href: "/contact" },
];

// ── Component ───────────────────────────────────────────────────────────────────

export default function DetailingPage() {

  return (
    <>
      <FloatingQuoteBtn />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────────── */}
      <div className="dh-hero">

        {/* Red top rule */}
        <div className="absolute top-0 left-0 right-0 h-[3px] z-10" style={{ background: "#C41C1C" }} />

        {/* Layered overlays */}
        <div className="dh-hero-ov-left" />
        <div className="dh-hero-ov-dark" />
        <div className="dh-hero-ov-corner" />
        <div className="dh-hero-ov-bottom" />

        {/* Content — left aligned over the full background */}
        <div className="dh-hero-inner">
          <div className="dh-hero-copy">

            <span
              className="text-xs font-semibold uppercase tracking-[0.18em] mb-5 block"
              style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}
            >
              Lemoyne, PA · Mobile &amp; In-Shop
            </span>

            <h1
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2.6rem, 4vw, 4.8rem)",
                letterSpacing: "0.02em",
                lineHeight: 1,
                color: "#F0EDE6",
              }}
            >
              Mobile &amp; In-Shop<br />Car Detailing<br />in Lemoyne, PA
            </h1>

            <p
              className="mt-6 text-sm"
              style={{ color: "#999999", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.8, maxWidth: 400 }}
            >
              Full-service detailing, built around your vehicle. Choose interior only, exterior only, or the full inside-and-out reset — with mobile or shop drop-off available.
            </p>

            <div className="flex gap-3 mt-10 flex-wrap">
              <Link
                href="/contact"
                style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                Book Online
              </Link>
              <Link
                href="/contact"
                style={{ background: "transparent", color: "#F0EDE6", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", border: "1px solid rgba(255,255,255,0.14)", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                Request a Quote
              </Link>
            </div>

            <p className="mt-3 text-[11px]" style={{ color: "#5A5A5A", fontFamily: "var(--font-outfit)", lineHeight: 1.6 }}>
              Know your package? Book online. Not sure what your car needs? Request a quote.
            </p>

            <div
              className="flex items-center gap-3 mt-7 flex-wrap"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.25rem" }}
            >
              <span style={{ color: "#C41C1C", fontSize: 11, fontFamily: "var(--font-outfit)", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>117+ Five-Star Reviews</span>
              <span style={{ color: "#2A2A2A" }}>·</span>
              <span style={{ color: "#555", fontSize: 11, fontFamily: "var(--font-outfit)", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" }}>Mobile Available</span>
              <span style={{ color: "#2A2A2A" }}>·</span>
              <span style={{ color: "#555", fontSize: 11, fontFamily: "var(--font-outfit)", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" }}>Lemoyne, PA</span>
            </div>

          </div>
        </div>

      </div>

      {/* spacer */}
      <div className="dh-section-spacer" />

      {/* ── 2. MOBILE / SHOP TILES ──────────────────────────────────────────────── */}
      <section className="dh-location-section">
        <div className="dh-fade-in-top" />
        <div className="dh-fade-in-bottom" />

        {/* ── We Come To You ── */}
        <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
          <Image
            src="/uploads/rangerover.jpg"
            alt="Mobile car detailing — we come to you"
            fill
            className="object-cover"
            style={{ objectPosition: "50% 50%" }}
            sizes="50vw"
          />
          {/* 4-layer Ferrari/Lambo overlay */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.21)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(12,11,9,0.72) 0%, rgba(12,11,9,0.18) 55%, rgba(12,11,9,0.04) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0) 50%, rgba(12,11,9,0.88) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0.38) 0%, rgba(12,11,9,0) 22%)" }} />
          {/* border between tiles */}
          <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 1, background: "#1E1E1E", zIndex: 3 }} />
          {/* Copy */}
          <div style={{ position: "absolute", inset: 0, zIndex: 4, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "2.75rem 2.5rem" }}>
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: 10, fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "#C41C1C", marginBottom: "0.85rem" }}>Mobile Service</span>
            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1, color: "#F0EDE6", marginBottom: "0.9rem" }}>
              We Come<br />To You
            </h2>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 300, color: "#999", lineHeight: 1.75, maxWidth: 320, marginBottom: "1.5rem" }}>
              All detail packages available mobile within 15–20 miles of Lemoyne, PA. We bring everything — water, power, and equipment.
            </p>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F0EDE6", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.25)", paddingBottom: "3px", width: "fit-content" }}
            >
              Book Mobile →
            </Link>
          </div>
        </div>

        {/* ── Visit The Shop ── */}
        <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
          <Image
            src="/uploads/bluetruck.jpg"
            alt="Visit our Lemoyne PA car detailing shop"
            fill
            className="object-cover"
            style={{ objectPosition: "38% 78%", transform: "scale(1.08)", transformOrigin: "center center" }}
            sizes="50vw"
          />
          {/* 4-layer Ferrari/Lambo overlay */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.21)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(12,11,9,0.72) 0%, rgba(12,11,9,0.18) 55%, rgba(12,11,9,0.04) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0) 50%, rgba(12,11,9,0.88) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0.38) 0%, rgba(12,11,9,0) 22%)" }} />
          {/* Right-side mask to hide clutter */}
          <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "32%", background: "linear-gradient(90deg, transparent 0%, rgba(12,11,9,0.72) 60%, rgba(12,11,9,0.92) 100%)", backdropFilter: "blur(2px)", zIndex: 2 }} />
          {/* Copy */}
          <div style={{ position: "absolute", inset: 0, zIndex: 4, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "2.75rem 2.5rem" }}>
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: 10, fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "#C41C1C", marginBottom: "0.85rem" }}>In-Shop Service</span>
            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1, color: "#F0EDE6", marginBottom: "0.9rem" }}>
              Visit The<br />Lemoyne Shop
            </h2>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 300, color: "#999", lineHeight: 1.75, maxWidth: 320, marginBottom: "1.5rem" }}>
              Paint correction and ceramic coating are done in-shop where we control lighting and temperature for proper results.
            </p>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F0EDE6", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.25)", paddingBottom: "3px", width: "fit-content" }}
            >
              Book In-Shop →
            </Link>
          </div>
        </div>

      </section>

      {/* ── 3. REAL RESULT PROOF ────────────────────────────────────────────────── */}
      <section className="dh-proof-section dh-chapter">
        <div className="dh-proof-atmo" />
        <div className="dh-fade-in-top" />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 3rem", position: "relative", zIndex: 1 }}>

          {/* Copy block */}
          <div style={{ maxWidth: 620, marginBottom: "3.5rem" }}>

            <span
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.30em",
                textTransform: "uppercase",
                color: "#C41C1C",
                marginBottom: "1.4rem",
                display: "block",
              }}
            >
              Real Interior Reset
            </span>

            <h2
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)",
                letterSpacing: "0.02em",
                lineHeight: 1.02,
                color: "#F0EDE6",
                marginBottom: "1.5rem",
              }}
            >
              More than a detail.<br />
              A real interior reset.
            </h2>

            <p
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: 14,
                fontWeight: 300,
                color: "#888",
                lineHeight: 1.85,
                marginBottom: "1rem",
              }}
            >
              Seats, carpets, mats, panels, and high-touch areas hold stains, smell, dust, and buildup long after the mess happened. A proper detail does more than make the car look cleaner — it helps the inside feel fresh again.
            </p>

            <p
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: 13,
                fontWeight: 300,
                color: "#555",
                lineHeight: 1.8,
              }}
            >
              From daily drivers to higher-end vehicles, every car gets the same careful reset.
            </p>

          </div>

          {/* Before / After side-by-side module */}
          <div className="dh-ba-module">

            {/* Before */}
            <div className="dh-ba-panel">
              <Image
                src="/uploads/uglybefoe.png"
                alt="Car seat before interior detailing — stained, dirty"
                fill
                style={{
                  objectFit: "cover",
                  objectPosition: "center center",
                  filter: "saturate(0.55) brightness(0.72)",
                }}
                sizes="540px"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0.45) 0%, rgba(12,11,9,0) 25%, rgba(12,11,9,0) 65%, rgba(12,11,9,0.80) 100%)" }} />
              <span
                style={{
                  position: "absolute",
                  bottom: "0.9rem",
                  left: "1rem",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  zIndex: 2,
                }}
              >
                Before
              </span>
            </div>

            {/* After */}
            <div className="dh-ba-panel">
              <Image
                src="/uploads/frontafter.jpg"
                alt="Car seat after interior detailing — clean, restored"
                fill
                style={{
                  objectFit: "cover",
                  objectPosition: "center 78%",
                }}
                sizes="540px"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,11,9,0.45) 0%, rgba(12,11,9,0) 25%, rgba(12,11,9,0) 65%, rgba(12,11,9,0.72) 100%)" }} />
              <span
                style={{
                  position: "absolute",
                  bottom: "0.9rem",
                  left: "1rem",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.82)",
                  zIndex: 2,
                }}
              >
                After
              </span>
            </div>

          </div>

          {/* Small note under module */}
          <p
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: 11,
              fontWeight: 400,
              color: "#333",
              letterSpacing: "0.04em",
              marginTop: "1.25rem",
            }}
          >
            Interior pricing is below. Full Detail includes the inside and outside together.
          </p>

        </div>
      </section>

      {/* ── 5. PACKAGES ─────────────────────────────────────────────────────────── */}
      <section id="packages" className="dh-packages-section dh-chapter">
        {/* Background image layer */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Image
            src="/uploads/teslaaa.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover"
            style={{ objectPosition: "center 30%" }}
            sizes="100vw"
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(12,11,9,0.75)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 55%, rgba(12,11,9,0.90) 0%, rgba(12,11,9,0.90) 40%, rgba(12,11,9,0.22) 100%)" }} />
        </div>
        <div className="dh-fade-in-top" style={{ zIndex: 1 }} />
        <div className="dh-fade-in-bottom" style={{ zIndex: 1 }} />

        <div className="max-w-[1180px] mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-2 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Pricing</span>
              <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.02em" }}>Choose your package</h2>
            </div>
          </div>
          <div className="dh-pkg-grid-wrap">
            {packages.map((pkg, i) => (
              <Card
                key={pkg.id}
                className={`rounded-none border-0 flex flex-col dh-pkg-card-item${pkg.featured ? " dh-pkg-card-featured" : ""}${i < 2 ? " dh-card-br" : ""}`}
                style={{
                  background: pkg.featured ? "rgba(14,5,5,0.88)" : "rgba(8,8,7,0.82)",
                  backdropFilter: "blur(8px)",
                  borderTop: pkg.featured ? "2px solid #C41C1C" : "1px solid rgba(255,255,255,0.08)",
                  outline: "1px solid rgba(255,255,255,0.05)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {pkg.id === "interior" && (
                  <>
                    <Image
                      src="/uploads/132653945_211474907222445_2270687539657951517_n.jpg"
                      alt=""
                      fill
                      aria-hidden={true}
                      style={{ objectFit: "cover", objectPosition: "center 40%", opacity: 0.55, filter: "brightness(0.55) saturate(0.78)" }}
                      sizes="(max-width:900px) 100vw, 33vw"
                    />
                    {/* base dark layer */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(8,7,6,0.85)" }} />
                    {/* edge vignette */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 88% 82% at 50% 48%, transparent 0%, rgba(4,3,2,0.50) 65%, rgba(4,3,2,0.75) 100%)" }} />
                    {/* top + bottom bleed */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(4,3,2,0.38) 0%, transparent 22%, transparent 78%, rgba(4,3,2,0.38) 100%)" }} />
                  </>
                )}
                {pkg.id === "full" && (
                  <>
                    <Image
                      src="/uploads/carwsh.jpg"
                      alt=""
                      fill
                      aria-hidden={true}
                      style={{ objectFit: "cover", objectPosition: "center 40%", opacity: 0.68, filter: "brightness(0.65) saturate(0.80)" }}
                      sizes="(max-width:900px) 100vw, 33vw"
                    />
                    {/* base dark layer */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(8,7,6,0.82)" }} />
                    {/* edge vignette */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 88% 82% at 50% 48%, transparent 0%, rgba(4,3,2,0.44) 65%, rgba(4,3,2,0.68) 100%)" }} />
                    {/* top + bottom bleed */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(4,3,2,0.32) 0%, transparent 22%, transparent 78%, rgba(4,3,2,0.32) 100%)" }} />
                  </>
                )}
                {pkg.id === "exterior" && (
                  <>
                    <Image
                      src="/uploads/m33.jpg"
                      alt=""
                      fill
                      aria-hidden={true}
                      style={{ objectFit: "cover", objectPosition: "center 40%", opacity: 0.68, filter: "brightness(0.65) saturate(0.80)" }}
                      sizes="(max-width:900px) 100vw, 33vw"
                    />
                    {/* base dark layer */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(8,7,6,0.82)" }} />
                    {/* edge vignette */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 88% 82% at 50% 48%, transparent 0%, rgba(4,3,2,0.44) 65%, rgba(4,3,2,0.68) 100%)" }} />
                    {/* top + bottom bleed */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(4,3,2,0.32) 0%, transparent 22%, transparent 78%, rgba(4,3,2,0.32) 100%)" }} />
                  </>
                )}
                <CardContent className="p-7 flex flex-col flex-1" style={(pkg.id === "interior" || pkg.id === "full" || pkg.id === "exterior") ? { position: "relative", zIndex: 1 } : undefined}>
                  <Badge
                    className="w-fit mb-3 text-[10px]"
                    style={{
                      background: pkg.featured ? "rgba(196,28,28,0.15)" : "rgba(255,255,255,0.06)",
                      color: pkg.featured ? "#f87171" : "#888888",
                      border: pkg.featured ? "1px solid rgba(196,28,28,0.3)" : "1px solid #1E1E1E",
                      borderRadius: 0,
                      fontFamily: "var(--font-outfit)",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {pkg.badge}
                  </Badge>
                  <div className="text-xl font-bold mb-0.5" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{pkg.name}</div>
                  <div className="text-xs mb-3" style={{ color: "#555555", fontFamily: "var(--font-outfit)" }}>{pkg.subtitle}</div>
                  <div className="text-4xl font-black mb-1" style={{ fontFamily: "var(--font-outfit)", color: "#F0EDE6", letterSpacing: "-0.03em" }}>
                    {pkg.price}<span className="text-base font-normal" style={{ color: "#666666" }}>+</span>
                  </div>
                  <div className="text-[11px] mb-4" style={{ color: "#444444", fontFamily: "var(--font-outfit)", fontStyle: "italic" }}>
                    Best for: {pkg.bestFor}
                  </div>
                  <div className="mb-4 p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest mb-3 font-semibold" style={{ fontFamily: "var(--font-outfit)" }}>
                      <span style={{ color: "#555555" }}>Vehicle</span>
                      <div className="flex gap-4">
                        <span style={{ color: "#555555" }}>Mobile</span>
                        <span style={{ color: "#555555" }}>Shop</span>
                      </div>
                    </div>
                    {pkg.vehiclePricing.map((vp) => (
                      <div key={vp.label} className="flex justify-between items-center py-1.5 border-b last:border-0 text-xs" style={{ borderColor: "rgba(255,255,255,0.07)", fontFamily: "var(--font-outfit)" }}>
                        <span style={{ color: "#666666", fontSize: 11 }}>{vp.label}</span>
                        <div className="flex gap-4">
                          <span style={{ color: "#aaaaaa", fontWeight: 500, minWidth: 36, textAlign: "right" }}>{vp.mobile}</span>
                          <span style={{ color: "#F0EDE6", fontWeight: 600, minWidth: 36, textAlign: "right" }}>{vp.shop}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Separator style={{ background: "rgba(255,255,255,0.07)", marginBottom: "1rem" }} />
                  <div className="text-[10px] uppercase tracking-widest mb-3 font-semibold" style={{ color: "#555555", fontFamily: "var(--font-outfit)" }}>What&apos;s included</div>
                  <ul className="flex flex-col gap-2 flex-1 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "#888888", fontFamily: "var(--font-outfit)" }}>
                        <CheckCircle2 size={12} className="flex-shrink-0 mt-0.5" style={{ color: "#C41C1C" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    style={{
                      background: pkg.featured ? "#C41C1C" : "transparent",
                      color: pkg.featured ? "#fff" : "#F0EDE6",
                      fontFamily: "var(--font-outfit)",
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "14px 20px",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: pkg.featured ? "none" : "1px solid #1E1E1E",
                    }}
                  >
                    {pkg.cta}
                  </Link>
                  <div className="flex items-center gap-1.5 mt-3 text-[11px]" style={{ color: "#444444", fontFamily: "var(--font-outfit)" }}>
                    <MapPin size={10} style={{ color: "#C41C1C" }} />
                    {pkg.note}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. DECISION GUIDE ───────────────────────────────────────────────────── */}
      <section className="dh-decision-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="dh-decision-inner">

          {/* Left */}
          <div style={{ paddingTop: "0.4rem" }}>
            <span style={{ display: "block", fontFamily: "var(--font-outfit)", fontSize: 10, fontWeight: 600, letterSpacing: "0.30em", textTransform: "uppercase", color: "#C41C1C", marginBottom: "1.1rem" }}>
              Decision Guide
            </span>
            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 2.8vw, 2.8rem)", letterSpacing: "0.02em", lineHeight: 1.05, color: "#F0EDE6", margin: "0 0 1.2rem 0" }}>
              Not sure what your car needs?
            </h2>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 300, color: "#606060", lineHeight: 1.85, marginBottom: "1.6rem" }}>
              Start with what is bothering you most. The right service depends on whether the car needs cleaning, protection, paint improvement, or a quick recommendation.
            </p>
            <Link href="/contact" style={{ fontFamily: "var(--font-outfit)", fontSize: 11, fontWeight: 500, color: "#505050", textDecoration: "none", letterSpacing: "0.06em", borderBottom: "1px solid #2A2A2A", paddingBottom: "2px" }}>
              Send photos for a recommendation →
            </Link>
          </div>

          {/* Right — route rows */}
          <div style={{ borderTop: "1px solid #1E1E1E" }}>

            {[
              { label: "Full Detail",      problem: "My car is dirty inside and out.",                        link: "View Full Detail Pricing →",  href: "#packages" },
              { label: "Ceramic Coating",  problem: "I want it clean now — and easier to keep clean later.", link: "View Ceramic Packages →",      href: "/ceramic-coating" },
              { label: "Paint Correction", problem: "My paint looks dull, scratched, or swirled.",           link: "View Paint Correction →",      href: "/paint-correction" },
              { label: "Request a Quote",  problem: "I do not know what my car needs.",                      link: "Request Quote →",              href: "/contact" },
            ].map((row) => (
              <Link
                key={row.label}
                href={row.href}
                className="dg-route-row"
              >
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: 9, fontWeight: 700, letterSpacing: "0.26em", textTransform: "uppercase", color: "#C41C1C" }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: 13.5, fontWeight: 500, color: "#C0BBB2", lineHeight: 1.4 }}>
                  {row.problem}
                </span>
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: 11, fontWeight: 500, color: "#5A5A5A", letterSpacing: "0.07em", textAlign: "right" }}>
                  {row.link}
                </span>
              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* ── 7. WHAT GETS MISSED ──────────────────────────────────────────────────── */}
      <section className="dh-depth-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="dh-fade-in-bottom" />
        <div className="max-w-[1180px] mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Detailing Depth</span>
          <h2 className="mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.02em" }}>
            It is not just the dirt you can see.
          </h2>
          <p className="mb-12 text-sm" style={{ color: "#666", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.8, maxWidth: 580 }}>
            A car can look cleaner and still feel neglected if buildup is sitting in the places people touch, step on, spill into, and rush past. That is where a proper detail makes the difference.
          </p>

          <div style={{ borderTop: "1px solid #1E1E1E" }}>

            {/* Block 1 — High-touch interior */}
            <div className="dh-depth-block">
              <div className="dh-depth-img">
                <Image
                  src="/uploads/shifter.jpg"
                  alt="Car shifter and console — high-touch interior area"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                  sizes="50vw"
                />
                <div className="dh-depth-fog-r" />
              </div>
              <div className="dh-depth-copy" style={{ borderLeft: "1px solid #1E1E1E" }}>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>High-Touch Areas</span>
                <h3 className="mb-5" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: 30, letterSpacing: "0.02em", lineHeight: 1.1 }}>The places you feel every time you drive.</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    "Steering wheel, console & cupholders",
                    "Seats, carpets, mats & trunk",
                    "Dash, vents & door panels",
                    "Interior glass and mirrors",
                    "Leather cleaned and conditioned where applicable",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "#777", fontFamily: "var(--font-outfit)" }}>
                      <span style={{ color: "#C41C1C" }}>—</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Block 2 — Wheels & lower exterior */}
            <div className="dh-depth-block">
              <div className="dh-depth-img">
                <Image
                  src="/uploads/wheelll.jpg"
                  alt="Exterior car detailing — wheel cleaned and detailed"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "50% 50%" }}
                  sizes="50vw"
                />
                <div className="dh-depth-fog-r" />
              </div>
              <div className="dh-depth-copy" style={{ borderLeft: "1px solid #1E1E1E" }}>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Road-Film Areas</span>
                <h3 className="mb-5" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: 30, letterSpacing: "0.02em", lineHeight: 1.1 }}>The parts that take the most abuse outside.</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    "Wheels, tires & wheel wells",
                    "Bugs, salt and road film",
                    "Lower panels and exterior trim",
                    "Exterior glass cleaned",
                    "Tires dressed after cleaning",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "#777", fontFamily: "var(--font-outfit)" }}>
                      <span style={{ color: "#C41C1C" }}>—</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Block 3 — The overlooked details */}
            <div className="dh-depth-block">
              <div className="dh-depth-img">
                <Image
                  src="/uploads/back 99.jpg"
                  alt="Car back seat area — overlooked areas before detail"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "50% 75%" }}
                  sizes="50vw"
                />
                <div className="dh-depth-fog-r" />
              </div>
              <div className="dh-depth-copy" style={{ borderLeft: "1px solid #1E1E1E" }}>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Overlooked Areas</span>
                <h3 className="mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: 30, letterSpacing: "0.02em", lineHeight: 1.1 }}>The spots that make the whole car feel finished.</h3>
                <p className="text-sm mb-6" style={{ color: "#777", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.75 }}>
                  Door jambs, seams, pedals, mats, trunk space, trim, and final wipe-down areas are where a detail starts to feel complete instead of rushed.
                </p>
                <Link
                  href="#packages"
                  style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}
                >
                  See Package Pricing →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 8. ADD-ONS ──────────────────────────────────────────────────────────── */}
      <section className="dh-addons-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>

          {/* Header — two column */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "end", marginBottom: "3rem", paddingBottom: "3rem", borderBottom: "1px solid #1E1E1E" }}>
            <div>
              <span style={{ display: "block", fontFamily: "var(--font-outfit)", fontSize: 10, fontWeight: 600, letterSpacing: "0.30em", textTransform: "uppercase", color: "#C41C1C", marginBottom: "1.1rem" }}>
                Add-Ons
              </span>
              <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 3vw, 2.8rem)", letterSpacing: "0.02em", lineHeight: 1.05, color: "#F0EDE6", margin: 0 }}>
                Need one extra area handled?
              </h2>
            </div>
            <div style={{ paddingBottom: "0.2rem" }}>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 300, color: "#606060", lineHeight: 1.85, margin: 0 }}>
                Choose the detail that fits most of the car, then add focused work only where it is needed. Add-ons are for specific problem areas — not a replacement for the full package.
              </p>
            </div>
          </div>

          {/* 2×3 primary add-ons */}
          <div className="dh-addon-grid">
            {addons.slice(0, 6).map((addon, i) => (
              <div
                key={addon.name}
                className="dh-addon-cell"
                style={{
                  borderRight: i % 2 === 0 ? "1px solid #1E1E1E" : "none",
                  borderBottom: i < 4 ? "1px solid #1E1E1E" : "none",
                }}
              >
                <div style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, color: "#F0EDE6", marginBottom: "0.4rem" }}>{addon.name}</div>
                <div style={{ fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 300, color: "#555555", lineHeight: 1.65 }}>{addon.desc}</div>
              </div>
            ))}
          </div>

          {/* Engine Bay — optional row */}
          <div className="dh-addon-footer">
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 600, color: "#444444", whiteSpace: "nowrap" }}>
              Engine Bay Cleaning
            </span>
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 300, color: "#383838", lineHeight: 1.6 }}>
              {addons[6].desc}
            </span>
          </div>

          {/* CTA */}
          <div style={{ marginTop: "1.75rem" }}>
            <Link href="/add-ons" style={{ color: "#666666", fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
              View Add-Ons →
            </Link>
          </div>

        </div>
      </section>

      {/* ── 9. PROCESS ──────────────────────────────────────────────────────────── */}
      <section className="dh-process-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="dh-process-grid" style={{ position: "relative", zIndex: 1 }}>
          <div className="dh-process-copy">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-4 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Our Process</span>
            <h2 className="mb-10" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "0.02em" }}>
              A detail that<br />doesn&apos;t feel rushed.
            </h2>
            <div className="flex flex-col">
              {processSteps.map((step, i) => (
                <div
                  key={step.num}
                  className="flex gap-5"
                  style={{
                    paddingBottom: i < processSteps.length - 1 ? "1.75rem" : 0,
                    marginBottom: i < processSteps.length - 1 ? "1.75rem" : 0,
                    borderBottom: i < processSteps.length - 1 ? "1px solid #1E1E1E" : "none",
                  }}
                >
                  <div className="text-3xl font-bold flex-shrink-0 w-10 leading-none mt-0.5" style={{ fontFamily: "var(--font-bebas-neue)", color: "#C41C1C", letterSpacing: "0.05em" }}>{step.num}</div>
                  <div>
                    <div className="text-sm font-semibold mb-1" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{step.title}</div>
                    <p className="text-xs" style={{ color: "#555555", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.7 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="dh-process-photo">
            <Image
              src="/uploads/detailhero.jpg"
              alt="YV Detail — professional detailing process in Lemoyne PA shop"
              fill
              className="object-cover"
              style={{ objectPosition: "64% 55%" }}
              sizes="50vw"
            />
            <div className="dh-process-fog" />
          </div>
        </div>
      </section>

      {/* ── 10. RESULTS ─────────────────────────────────────────────────────────── */}
      <section className="dh-results-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="dh-fade-in-bottom" />
        <div className="max-w-[1180px] mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Our Work</span>
          <h2 className="mb-10" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.02em" }}>
            Real details from Central PA cars.
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {[
              { img: "/uploads/unnamed.jpg", label: "Blue Camaro RS", sub: "Ceramic Coating", pos: "50% 50%" },
              { img: "/uploads/teslaaa.jpg", label: "Tesla Model X", sub: "Full Shop Detail", pos: "50% 30%" },
              { img: "/uploads/638134519_1390368423102833_7725311253566030720_n.jpg", label: "Interior Reset", sub: "Full Interior Detail", pos: "50% 40%" },
              { img: "/uploads/2021-01-17-1.jpg", label: "Wheel Detail", sub: "Exterior Service", pos: "50% 50%" },
            ].map((item) => (
              <div key={item.label} className="relative overflow-hidden group" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={item.img}
                  alt={`${item.label} — YV Detail Lemoyne PA`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.pos }}
                  sizes="25vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(12,11,9,0.88) 0%, transparent 55%)" }} />
                <div className="absolute bottom-0 left-0 p-4 z-10">
                  <div className="text-sm font-semibold" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{item.label}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.1em]" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/gallery" style={{ color: "#666666", fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11. REVIEWS ─────────────────────────────────────────────────────────── */}
      <section className="dh-reviews-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="max-w-[1180px] mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
          <div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-10"
            style={{ background: "#111110", border: "1px solid #1E1E1E" }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3rem, 6vw, 5rem)", letterSpacing: "0.02em", lineHeight: 1, color: "#F0EDE6" }}>
                117<span style={{ color: "#C41C1C" }}>+</span>
              </div>
              <div className="text-sm mt-1" style={{ color: "#888888", fontFamily: "var(--font-outfit)", fontWeight: 300 }}>Verified Five-Star Google Reviews</div>
            </div>
            <Separator className="hidden md:block" orientation="vertical" style={{ background: "#1E1E1E", height: 80 }} />
            <div className="max-w-[400px]">
              <p className="text-sm" style={{ color: "#666666", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.8 }}>
                Real customers from Lemoyne, Harrisburg, Camp Hill, and across Central PA. Every review earned on the job — no fakes, no filters.
              </p>
            </div>
            <a
              href="https://www.google.com/search?q=YV+Detail+Lemoyne+PA"
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "transparent", color: "#F0EDE6", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", border: "1px solid #1E1E1E", textDecoration: "none", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap", flexShrink: 0 }}
            >
              Read Google Reviews
            </a>
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      {/* ── 12. FAQ ─────────────────────────────────────────────────────────────── */}
      <section className="dh-faq-section dh-chapter">
        <div className="dh-fade-in-top" />
        <div className="max-w-[1180px] mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>FAQ</span>
          <h2 className="mb-10" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.02em" }}>
            Detailing questions<br />before you book.
          </h2>
          <Accordion type="single" collapsible className="w-full max-w-[780px]">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-0"
                style={{ borderBottom: "1px solid #1E1E1E" }}
              >
                <AccordionTrigger
                  className="text-left hover:no-underline py-5"
                  style={{ fontFamily: "var(--font-outfit)", fontSize: 14, fontWeight: 600, color: "#F0EDE6", letterSpacing: "0.01em" }}
                >
                  {item.q}
                </AccordionTrigger>
                <AccordionContent
                  style={{ fontFamily: "var(--font-outfit)", fontSize: 13, color: "#666666", fontWeight: 300, lineHeight: 1.8, paddingBottom: "1.25rem" }}
                >
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <LocationSection />

      {/* ── 14. FINAL CTA ───────────────────────────────────────────────────────── */}
      <section className="dh-final-cta-section dh-chapter">
        <div className="dh-final-cta-photo">
          <Image
            src="/uploads/inshop.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover"
            style={{ objectPosition: "center 38%" }}
            sizes="100vw"
          />
        </div>
        <div className="dh-final-cta-overlay" />
        <div className="dh-final-cta-content">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-4 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Ready?</span>
          <h2 className="mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "0.02em" }}>
            Book online or get a quote first.
          </h2>
          <p className="text-sm mb-10 mx-auto" style={{ color: "#666666", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.8, maxWidth: 500 }}>
            Know your package? Book online. Not sure what your car needs, whether mobile works, or which package fits? Request a quote and we&apos;ll help you choose.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "16px 40px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Book Online
            </Link>
            <Link href="/contact" style={{ background: "transparent", color: "#F0EDE6", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "16px 40px", border: "1px solid rgba(255,255,255,0.14)", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
