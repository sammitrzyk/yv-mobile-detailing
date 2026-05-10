import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FAQSection } from "@/components/faq-section";
import { PriceAnchorSection } from "@/components/price-anchor-section";
import { AnimatedStats } from "@/components/animated-stats";
import { FloatingQuoteBtn } from "@/components/floating-quote-btn";
import { ElfsightReviews } from "@/components/elfsight-reviews";
import { LocationSection } from "@/components/location-section";
import { CheckCircle2, ChevronRight, Phone } from "lucide-react";

// ─── Data ──────────────────────────────────────────────────────────────────────

const marqueeItems = [
  { icon: "★", text: "117+ Five-Star Google Reviews" },
  { text: "Mobile Service — We Come To You" },
  { icon: "⬡", text: "Ceramic Coating Specialists" },
  { text: "Lemoyne, PA & 15–20 Mile Radius" },
  { icon: "★", text: "5-Year Paint Protection Available" },
  { text: "100% Satisfaction Guaranteed" },
  { text: "Paint Correction Experts" },
  { icon: "◷", text: "Available 7 Days a Week" },
];

const services = [
  { tag: "Most Popular", name: "Full Detail", href: "/detailing", img: "/uploads/m33.jpg", tall: true, imagePosition: "62% 22%" },
  { tag: "1-Year & 5-Year", name: "Ceramic Coating", href: "/ceramic-coating", img: "/uploads/teslaaa.jpg", imagePosition: "50% 30%" },
  { tag: "1-Step & 2-Step", name: "Paint Correction", href: "/paint-correction", img: "/uploads/585050670_1316934743779535_8596717028831321973_n.jpg" },
  { tag: "Steam & Condition", name: "Interior Detail", href: "/detailing", img: "/uploads/638134519_1390368423102833_7725311253566030720_n.jpg" },
  { tag: "Clay Bar & Wax", name: "Exterior Detail", href: "/detailing", img: "/uploads/2020-09-19.png" },
  { tag: "Enhance Any Package", name: "Add-On Services", href: "/add-ons", img: "/uploads/2020-11-12.jpg" },
];

const usp = [
  { num: "01", title: "We Come To You", desc: "Our fully-equipped mobile unit arrives at your location. Skip the drop-off, skip the wait." },
  { num: "02", title: "Premium Products, Fair Prices", desc: "Professional ceramic coatings and detailing compounds used by the top shops — without the markup." },
  { num: "03", title: "117+ Five-Star Reviews", desc: "Real customers, real results. Our reputation is built on transparency and excellence on every job." },
];

const processSteps = [
  {
    number: "01",
    title: "Full Detail Reset",
    desc: "Interior and exterior cleaning comes first — seats, carpets, mats, panels, glass, wheels, trim, door jambs, and the areas that make the car feel finished.",
  },
  {
    number: "02",
    title: "Paint Prep or Correction",
    desc: "If the paint is dull, hazy, swirled, or scratched, we polish the surface before protection so the finish has better gloss and clarity.",
  },
  {
    number: "03",
    title: "Ceramic Protection",
    desc: "After the vehicle is cleaned and prepped, ceramic protection can be applied to help water, dirt, and road grime release easier.",
  },
];


const yvStandardPoints = [
  {
    title: "Same Care Standard",
    body: "Every vehicle gets careful attention, whether it is basic transportation, a family car, a work vehicle, or something special.",
  },
  {
    title: "Mobile or In-Shop",
    body: "We come to you when the job fits mobile service, and use the Lemoyne shop when the work needs more control.",
  },
  {
    title: "Complete Reset Thinking",
    body: "The goal is not just to make one area look better. It is to make the whole car feel cleaner, sharper, and more finished.",
  },
  {
    title: "Clear Recommendation",
    body: "Not sure what to book? Request a quote and we’ll point you toward the right service for the condition of the car.",
  },
];


const galleryItems = [
  { img: "/uploads/2020-07-03.jpg", label: "Exterior Detail" },
  { img: "/uploads/unnamed.jpg", label: "Ceramic Coating" },
  { img: "/uploads/2021-01-17-1.jpg", label: "Wheel Detail" },
  { img: "/uploads/132653945_211474907222445_2270687539657951517_n.jpg", label: "Interior Detail" },
];

const faqs = [
  { q: "How does mobile detailing work?", a: "We bring everything to you — our van is fully stocked with water, power, professional-grade equipment, and product. All you need is a flat parking spot at your home or office. We handle the rest." },
  { q: "Do I need to be home during the appointment?", a: "No. As long as we can access the vehicle and you've shown us where to set up, you're free to go about your day. We'll message you when the job is done." },
  { q: "How long does a full detail take?", a: "An interior or exterior detail typically takes 2–4 hours. A full interior and exterior detail runs 4–6 hours. Paint correction and ceramic coating jobs can take a full day or more depending on vehicle condition. Shop appointments are available for all-day jobs." },
  { q: "What's the difference between wax and ceramic coating?", a: "Wax lasts 1–3 months and sits on top of the paint. Ceramic chemically bonds to the clear coat, offering 1–5 years of hydrophobic protection, UV resistance, and a harder surface barrier. It's not just a better wax — it's a different category of protection entirely." },
  { q: "Is paint correction safe for my car?", a: "Yes. Paint correction removes microscopic damage from the clear coat — swirl marks, light scratches, oxidation — using controlled machine polishing with professional compounds. Done by trained hands, it restores depth and gloss without meaningful clear coat removal." },
  { q: "Do you work on trucks and larger SUVs?", a: "Yes — cars, compact SUVs, full-size SUVs, and trucks. Pricing adjusts for vehicle size. Small cars and compact SUVs are at our published rates; larger vehicles are quoted individually." },
  { q: "What areas do you serve?", a: "We're based in Lemoyne, PA and run mobile service within a 15–20 mile radius, covering Camp Hill, Harrisburg, Mechanicsburg, New Cumberland, Carlisle, Enola, Wormleysburg, and more. Not sure you're in range? Just reach out — we'll tell you straight." },
];

const serviceAreas = [
  "Lemoyne", "Camp Hill", "Harrisburg", "Mechanicsburg",
  "New Cumberland", "Carlisle", "Enola", "Wormleysburg",
  "Dillsburg", "Hershey", "Middletown", "York",
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const allMarquee = [...marqueeItems, ...marqueeItems];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "YV Mobile Detailing",
    "image": "https://yvdetailing.com/uploads/473081235_1127308565639070_1563185957352279866_n.jpg",
    "url": "https://yvdetailing.com",
    "telephone": "+12232892022",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "319 S 3rd St",
      "addressLocality": "Lemoyne",
      "addressRegion": "PA",
      "postalCode": "17043",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.2423,
      "longitude": -76.9060
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "08:00", "closes": "18:00" }
    ],
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "117"
    },
    "description": "YV Mobile Detailing — ceramic coating, paint correction, and full auto detailing in Lemoyne, PA. Mobile service within 20 miles. 117+ five-star Google reviews.",
    "areaServed": ["Lemoyne","Camp Hill","Harrisburg","Mechanicsburg","New Cumberland","Carlisle","Enola","Wormleysburg","Dillsburg","Hershey","Middletown","York"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/blackhero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.55)" }} />
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "#C41C1C" }} />

        <div className="relative z-10 w-full max-w-[1180px] mx-auto px-6 pt-16 pb-20">
          <div className="animate-fade-up-1 flex items-center gap-2.5 mb-6">
            <div className="w-10 h-[2px]" style={{ background: "#C41C1C" }} />
            <span style={{ fontFamily: "var(--font-outfit)", fontSize: 14, fontWeight: 400, letterSpacing: "0.15em", textTransform: "uppercase", color: "#999999" }}>
              Every car treated like it&apos;s our own.
            </span>
          </div>

          <h1 className="animate-fade-up-2" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(72px,10vw,130px)", fontWeight: 400, letterSpacing: "0.02em", lineHeight: 1, textTransform: "uppercase", maxWidth: 860, margin: 0 }}>
            <span style={{ color: "#ffffff", display: "block" }}>THE STANDARD</span>
            <span style={{ color: "#C41C1C", display: "block" }}>FOR EVERY CAR.</span>
          </h1>

          <p className="animate-fade-up-3" style={{ fontFamily: "var(--font-outfit)", fontSize: 17, fontWeight: 300, color: "#BBBBBB", lineHeight: 1.7, maxWidth: 520, marginTop: "1.5rem", marginBottom: "2rem" }}>
            Ceramic coatings, paint correction, and full detailing — at our Lemoyne shop or at your door. Serving Central PA.
          </p>

          <div className="animate-fade-up-4 flex gap-3 flex-wrap">
            <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "16px 36px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Get a Free Quote
            </Link>
            <a href="tel:+12232892022" style={{ background: "transparent", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "16px 36px", border: "1px solid rgba(255,255,255,0.25)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Phone size={14} />
              Call Now
            </a>
          </div>

          <div className="animate-fade-up-5 flex flex-wrap mt-7" style={{ gap: 0 }}>
            {["117+ Five Star Reviews", "Mobile & In-Shop", "Lemoyne, PA", "15–20 Mile Radius"].map((s, i, arr) => (
              <span key={s} style={{ fontFamily: "var(--font-outfit)", fontSize: 12, fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "#666666", padding: "0 1rem", borderRight: i < arr.length - 1 ? "1px solid #333333" : "none", paddingLeft: i === 0 ? 0 : undefined }}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          <div className="w-px h-12 scroll-line-anim" style={{ background: "linear-gradient(rgba(255,255,255,0.4), transparent)" }} />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="animate-marquee">
          {allMarquee.map((item, i) => (
            <span key={i} className="marquee-item">
              {item.icon && <span className="marquee-icon">{item.icon}</span>}
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* ── SPLIT — ABOUT ── */}
      <section className="home-about-section">
        <div className="home-about-img-col">
          <Image src="/uploads/473081235_1127308565639070_1563185957352279866_n.jpg" alt="YV Mobile Detailing — mobile service in action" fill className="object-cover" style={{ objectPosition: "center 30%" }} sizes="50vw" />
          <div className="home-about-img-right-fade" aria-hidden="true" />
          <div className="home-about-img-bottom-fade" aria-hidden="true" />
          <div className="home-about-img-top-fade" aria-hidden="true" />
        </div>
        <div className="home-about-copy-col">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-4 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Why Choose YV</span>
          <h2 className="text-5xl mb-4" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>Our passion is protecting your investment</h2>
          <p className="text-sm mb-8" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.8 }}>
            We combine craftsmanship, professional-grade products, and genuine care to deliver results that speak for themselves — at prices that make luxury detailing accessible.
          </p>
          <ul className="flex flex-col gap-6">
            {usp.map((u) => (
              <li key={u.num} className="flex items-start gap-4">
                <div className="text-3xl font-bold flex-shrink-0 w-8 leading-none mt-1" style={{ fontFamily: "var(--font-bebas-neue)", color: "#C41C1C", letterSpacing: "0.02em" }}>{u.num}</div>
                <div>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{u.title}</h4>
                  <p className="text-xs" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.7 }}>{u.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-8">
            <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Get a Free Quote
            </Link>
            <Link href="/gallery" style={{ background: "transparent", color: "#F0EDE6", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", border: "1px solid #1E1E1E", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ position: "relative", background: "#0D0B09", marginTop: "4.5rem" }}>

        {/* Cinematic banner — atmospheric lead-in */}
        <div style={{ position: "relative", height: "clamp(200px, 28vw, 320px)", overflow: "hidden" }}>
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay muted loop playsInline preload="auto"
            style={{ objectPosition: "center 38%" }}
          >
            <source src="/uploads/yonibuff.MOV" type="video/mp4" />
          </video>
          {/* dark overlay — reduced so buffing action is visible */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(4,3,2,0.34)" }} />
          {/* top fade */}
          <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "38%", background: "linear-gradient(180deg,rgba(4,3,2,0.78) 0%,transparent 100%)", pointerEvents: "none" }} />
          {/* left/right edge fades */}
          <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "14%", background: "linear-gradient(90deg,rgba(10,9,8,0.82) 0%,transparent 100%)", pointerEvents: "none" }} />
          <div aria-hidden="true" style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "14%", background: "linear-gradient(270deg,rgba(10,9,8,0.82) 0%,transparent 100%)", pointerEvents: "none" }} />
          {/* vignette — softened */}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 130% 115% at 50% 50%,transparent 28%,rgba(0,0,0,0.46) 100%)", pointerEvents: "none" }} />
          {/* bottom dissolve — key cinematic fade into content */}
          <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "72%", background: "linear-gradient(0deg,rgba(13,11,9,1) 0%,rgba(13,11,9,0.52) 42%,transparent 100%)", pointerEvents: "none" }} />
        </div>

        {/* Process content — seamlessly connected below banner */}
        <div style={{ position: "relative", marginTop: "-2px" }}>
          {/* radial warmth behind heading area */}
          <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "55%", background: "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(30,20,14,0.70) 0%,transparent 100%)", pointerEvents: "none" }} />

          <div style={{ maxWidth: 840, margin: "0 auto", padding: "2.25rem 1.5rem 5rem", position: "relative" }}>

            {/* eyebrow */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C41C1C" }}>The Process</span>
            </div>

            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(40px,5vw,64px)", letterSpacing: "0.02em", lineHeight: 1.05, color: "#F0EDE6", margin: "0 0 1.15rem" }}>
              Clean first. Correct when needed.<br />Protect after.
            </h2>

            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#8A8A8A", lineHeight: 1.78, margin: "0 0 2.5rem", maxWidth: 580 }}>
              Every service starts with the condition of the vehicle. Some cars just need a proper detail. Others need paint correction before protection. Ceramic packages are built around the full reset — clean the vehicle, prep the surface, then protect the finish.
            </p>

            {/* Steps */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.2rem" }}>
              {processSteps.map((step) => (
                <div key={step.number} style={{ display: "flex", alignItems: "flex-start", gap: "1.25rem" }}>
                  <span style={{ fontFamily: "var(--font-bebas-neue)", fontSize: 44, color: "#C41C1C", lineHeight: 1, flexShrink: 0, width: 52, opacity: 0.9, paddingTop: 2 }}>{step.number}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.875rem", fontWeight: 600, color: "#F0EDE6", letterSpacing: "0.02em", marginBottom: "0.375rem" }}>{step.title}</p>
                    <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.875rem", color: "#929292", lineHeight: 1.8, margin: 0 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.055)" }}>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.72rem", color: "#5A5A5A", lineHeight: 1.6, margin: "0 0 1.5rem", fontStyle: "italic" }}>
                Detailing resets the car. Correction improves the finish. Ceramic helps maintain it.
              </p>
              <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                <Link
                  href="/ceramic-coating"
                  style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                >
                  View Ceramic Packages
                </Link>
                <Link
                  href="/contact"
                  style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "14px 28px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                >
                  Request a Quote
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="home-services-section">
        <div className="home-services-header">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Our Services</span>
          <h2 className="text-5xl mb-12" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>
            Protection &amp; Perfection<br />For Every Vehicle.
          </h2>
        </div>
        <div className="home-services-grid" style={{ gridTemplateRows: "360px 280px" }}>
          {services.map((svc, i) => (
            <Link
              key={svc.name}
              href={svc.href}
              className={`relative overflow-hidden group ${i === 0 ? "row-span-2" : ""}`}
              style={{ textDecoration: "none", gridRow: i === 0 ? "span 2" : undefined }}
            >
              <Image
                src={svc.img}
                alt={svc.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: svc.imagePosition ?? "50% 50%" }}
                sizes={i === 0 ? "(max-width:768px) 100vw, 40vw" : "(max-width:768px) 100vw, 33vw"}
              />
              <div className="absolute inset-0 transition-all duration-300" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 60%)" }} />
              <div className="absolute inset-0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 p-5 z-10">
                <Badge className="mb-2 text-[10px]" style={{ background: "rgba(196,28,28,0.15)", color: "#f87171", border: "1px solid rgba(196,28,28,0.3)", borderRadius: 0, fontFamily: "var(--font-outfit)", fontWeight: 600, letterSpacing: "0.1em" }}>
                  {svc.tag}
                </Badge>
                <div className="text-white font-semibold" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: i === 0 ? 32 : 22, letterSpacing: "0.03em" }}>{svc.name}</div>
                <span className="text-xs mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>
                  Learn More <ChevronRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <AnimatedStats />

      {/* ── PRICE ANCHOR ── */}
      <PriceAnchorSection />

      {/* ── THE YV DIFFERENCE ── */}
      <section style={{ position: "relative", background: "#0C0A08", overflow: "hidden" }}>

        {/* ── BACKGROUND LAYER: covers entire section including text column ── */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          {/* full-section atmospheric image — raised to ~18% so atmosphere is felt */}
          <div style={{ position: "absolute", inset: 0, opacity: 0.20 }}>
            <Image src="/uploads/inshop.jpg" alt="" fill className="object-cover" style={{ objectPosition: "center 40%" }} sizes="100vw" />
          </div>
          {/* softer vignette — edges darken but centre breathes */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 100% 95% at 50% 48%,transparent 32%,rgba(0,0,0,0.55) 100%)" }} />
          {/* subtle neutral depth behind text column */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 55% 70% at 75% 44%,rgba(10,9,8,0.22) 0%,transparent 75%)" }} />
        </div>

        {/* top: black-dominant fade — red section dissolves to dark */}
        <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 210, background: "linear-gradient(180deg,rgba(8,6,5,0.76) 0%,rgba(5,4,3,0.2) 55%,transparent 100%)", pointerEvents: "none", zIndex: 3 }} />
        {/* bottom: cinematic fade into Real Results */}
        <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(0deg,rgba(3,2,1,0.99) 0%,rgba(3,2,1,0.6) 50%,transparent 100%)", pointerEvents: "none", zIndex: 3 }} />

        {/* ── CONTENT: full-bleed flex layout ── */}
        <div className="flex flex-col lg:flex-row" style={{ minHeight: 580, position: "relative", zIndex: 1 }}>

          {/* Image pane — left focal element */}
          <div className="relative h-[280px] lg:h-auto lg:flex-none" style={{ overflow: "hidden", flexBasis: "44%" }}>
            <Image
              src="/uploads/buff.jpeg"
              alt="YV detailer at work"
              fill
              className="object-cover"
              style={{ objectPosition: "center 30%" }}
              sizes="(max-width:1024px) 100vw, 44vw"
            />
            {/* base darkening */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(4,3,2,0.42)" }} />
            {/* top fade */}
            <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "36%", background: "linear-gradient(180deg,rgba(5,4,3,0.8) 0%,transparent 100%)", pointerEvents: "none" }} />
            {/* right-edge melt into text column — desktop only */}
            <div aria-hidden="true" className="hidden lg:block" style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "58%", background: "linear-gradient(270deg,rgba(5,4,3,0.98) 0%,rgba(5,4,3,0.62) 32%,rgba(5,4,3,0.16) 66%,transparent 100%)", pointerEvents: "none" }} />
            {/* bottom melt — mobile only */}
            <div aria-hidden="true" className="lg:hidden" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(0deg,rgba(5,4,3,0.98) 0%,transparent 100%)", pointerEvents: "none" }} />
            {/* corner vignette */}
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 135% 120% at 15% 58%,transparent 20%,rgba(0,0,0,0.58) 100%)", pointerEvents: "none" }} />
          </div>

          {/* Editorial pane — right */}
          <div className="flex-1 px-6 pt-12 pb-16 lg:px-12 lg:pt-16 lg:pb-20" style={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
            <div style={{ maxWidth: 560, width: "100%" }}>

              {/* eyebrow with rule accent */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
                <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.57rem", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#C41C1C" }}>
                  The YV Difference
                </span>
              </div>

              <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.4rem,3.6vw,3.4rem)", fontWeight: 400, letterSpacing: "0.02em", color: "#F0EDE6", margin: "0 0 1.15rem", lineHeight: 1.04 }}>
                Every car gets the<br />same level of care.
              </h2>

              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#888888", lineHeight: 1.76, margin: "0 0 0.8rem" }}>
                Whether it is a daily driver, family SUV, work truck, or high-end vehicle, the goal stays the same — clean it carefully, prep it properly, and make the whole car feel finished.
              </p>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#787878", lineHeight: 1.76, margin: "0 0 0.8rem" }}>
                We focus on the areas that make the biggest difference: seats, carpets, mats, panels, glass, wheels, trim, door jambs, high-touch surfaces, and the spots most quick cleans rush past.
              </p>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.75rem", color: "#5C5C5C", lineHeight: 1.6, margin: "0 0 1.8rem", fontStyle: "italic" }}>
                No rushed wipe-downs. No guessing. Just the right service for the condition of the car.
              </p>

              {/* CTAs */}
              <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", marginBottom: "2.4rem" }}>
                <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                  Request a Quote
                </Link>
                <Link href="/detailing" style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                  View Services
                </Link>
              </div>

              {/* Proof points — glassy panel, background atmosphere shows through */}
              <div style={{ position: "relative", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", background: "rgba(10,8,7,0.58)" }}>
                {/* warm diagonal gradient inside panel */}
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(196,28,28,0.08) 0%,transparent 52%)", pointerEvents: "none" }} />
                {/* thin red top-edge accent */}
                <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(196,28,28,0.28)" }} />

                <div className="grid grid-cols-2" style={{ position: "relative" }}>
                  {yvStandardPoints.map((p, i) => (
                    <div
                      key={p.title}
                      style={{
                        padding: "1.1rem 1.2rem",
                        borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.085)" : "none",
                        borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.085)" : "none",
                      }}
                    >
                      <span style={{ display: "block", fontFamily: "var(--font-outfit)", fontSize: "0.46rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(196,28,28,0.68)", marginBottom: "0.3rem", lineHeight: 1 }}>
                        0{i + 1}
                      </span>
                      <h4 style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", fontWeight: 700, color: "#D8D3CB", margin: "0 0 0.3rem", lineHeight: 1.3 }}>
                        {p.title}
                      </h4>
                      <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.72rem", color: "rgba(255,255,255,0.54)", lineHeight: 1.62, margin: 0 }}>
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ── BEFORE / AFTER VIDEO ── */}
      <section style={{ position: "relative", background: "#0A0908", padding: "5.5rem 0 5.5rem", overflow: "hidden" }}>

        {/* section vignette */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 90% at 50% 50%,transparent 38%,rgba(0,0,0,0.42) 100%)", pointerEvents: "none" }} />
        {/* top transition */}
        <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 130, background: "linear-gradient(180deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />
        {/* bottom transition */}
        <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 130, background: "linear-gradient(0deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 2 }}>

          {/* Header */}
          <div style={{ marginBottom: "2.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
              <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.57rem", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#C41C1C" }}>Real Result</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.4rem,3.6vw,3.4rem)", fontWeight: 400, letterSpacing: "0.02em", color: "#F0EDE6", margin: "0 0 0.75rem", lineHeight: 1.04 }}>
              See the difference before you book.
            </h2>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.83rem", color: "#888888", lineHeight: 1.76, maxWidth: 460, margin: 0 }}>
              A quick look at the condition before the service and the finished result after YV.
            </p>
          </div>

          {/* Video panels */}
          <div className="flex flex-col lg:flex-row" style={{ gap: "0.625rem" }}>

            {/* BEFORE */}
            <div style={{ flex: 1, position: "relative", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              <video
                autoPlay muted loop playsInline preload="auto"
                style={{ display: "block", width: "100%", aspectRatio: "16/9", objectFit: "cover" }}
              >
                <source src="/uploads/jeepbefore.mov" type="video/mp4" />
              </video>
              {/* base darkening */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(4,3,2,0.28)" }} />
              {/* vignette */}
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 120% 110% at 50% 50%,transparent 38%,rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
              {/* label fade */}
              <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(0deg,rgba(4,3,2,0.85) 0%,transparent 100%)", pointerEvents: "none" }} />
              {/* label */}
              <div style={{ position: "absolute", bottom: "1.1rem", left: "1.1rem" }}>
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.54rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#C41C1C", background: "rgba(5,4,3,0.72)", padding: "0.35rem 0.7rem", border: "1px solid rgba(196,28,28,0.28)", display: "inline-block" }}>
                  Before
                </span>
              </div>
            </div>

            {/* AFTER */}
            <div style={{ flex: 1, position: "relative", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              <video
                autoPlay muted loop playsInline preload="auto"
                style={{ display: "block", width: "100%", aspectRatio: "16/9", objectFit: "cover" }}
              >
                <source src="/uploads/jeepafter.mov" type="video/mp4" />
              </video>
              {/* base darkening */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(4,3,2,0.18)" }} />
              {/* vignette */}
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 120% 110% at 50% 50%,transparent 38%,rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
              {/* label fade */}
              <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(0deg,rgba(4,3,2,0.85) 0%,transparent 100%)", pointerEvents: "none" }} />
              {/* label */}
              <div style={{ position: "absolute", bottom: "1.1rem", left: "1.1rem" }}>
                <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.54rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#C41C1C", background: "rgba(5,4,3,0.72)", padding: "0.35rem 0.7rem", border: "1px solid rgba(196,28,28,0.28)", display: "inline-block" }}>
                  After
                </span>
              </div>
            </div>

          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <Link
              href="/contact"
              style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
            >
              Request a Quote
            </Link>
            <Link
              href="/gallery"
              style={{ background: "transparent", color: "#888888", fontFamily: "var(--font-outfit)", fontSize: "0.69rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", border: "1px solid #1C1C1C", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
            >
              View Gallery
            </Link>
          </div>

        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className="gallery-section">
        <div className="gallery-header-wrap">
          <div>
            <span className="yvd-eyebrow mb-2">Our Work</span>
            <h2 className="yvd-h2 text-5xl">Recent results</h2>
          </div>
          <Link href="/gallery" className="yvd-link-muted">
            View Full Gallery <ChevronRight size={12} />
          </Link>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((g, i) => (
            <div key={i} className={`gallery-item${i === 0 || i === 3 ? " col-span-2" : ""}`}>
              <Image
                src={g.img}
                alt={g.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width:768px) 100vw, 50vw"
              />
              <div className="gallery-hover-overlay" />
              <div className="gallery-item-label">
                <span className="gallery-label-tag">{g.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GOOGLE REVIEWS ── */}
      <section style={{ position: "relative", background: "#0A0908", padding: "5.5rem 0 5.5rem", overflow: "hidden" }}>

        {/* section vignette */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 90% at 50% 50%,transparent 35%,rgba(0,0,0,0.40) 100%)", pointerEvents: "none" }} />
        {/* top transition from Gallery */}
        <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 130, background: "linear-gradient(180deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />
        {/* bottom transition to CTA */}
        <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 130, background: "linear-gradient(0deg,rgba(5,4,3,0.88) 0%,transparent 100%)", pointerEvents: "none", zIndex: 1 }} />

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 2 }}>

          {/* Header */}
          <div style={{ marginBottom: "2.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
              <span style={{ display: "block", width: 24, height: 2, background: "#C41C1C", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-outfit)", fontSize: "0.57rem", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#C41C1C" }}>Google Reviews</span>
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

          {/* ── ELFSIGHT GOOGLE REVIEWS WIDGET ── */}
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

      {/* ── FAQ ── */}
      <FAQSection faqs={faqs} />

      <LocationSection />

      {/* ── FLOATING CTA ── */}
      <FloatingQuoteBtn />

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-bg-wrap">
          <Image src="/uploads/2020-06-27.png" alt="" fill className="object-cover" sizes="100vw" />
          <div className="cta-bg-overlay" />
        </div>

        <div className="cta-inner">
          <div className="cta-layout">

            <div>
              <span className="yvd-eyebrow mb-4">Ready to Book?</span>
              <h2 className="cta-heading">
                Your car deserves<br />
                <span className="cta-heading-accent">the best.</span>
              </h2>
              <p className="cta-body-text">
                Free quote in minutes. No pressure, no upsell — just an honest price for the work your car needs. Serving Lemoyne and 20 miles out, 7 days a week.
              </p>
              <div className="cta-trust-row">
                {["117+ Five-Star Reviews", "100% Satisfaction Guaranteed", "7 Days a Week"].map((t) => (
                  <div key={t} className="cta-trust-item">
                    <CheckCircle2 size={13} className="text-red-600" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-panel">
              <div className="cta-panel-section">
                <p className="cta-panel-label">Call or Text</p>
                <a href="tel:+12232892022" className="cta-phone-link">
                  <Phone size={20} className="cta-phone-icon" />
                  (223) 289-2022
                </a>
              </div>

              <div className="cta-or-row">
                <div className="cta-or-line" />
                <span className="cta-or-label">or</span>
                <div className="cta-or-line" />
              </div>

              <Link href="/contact" className="cta-quote-btn">Get a Free Quote</Link>
              <p className="cta-quote-note">Fast response · No pressure · Free estimate</p>

              <div className="cta-hours-block">
                <p className="cta-hours-label">Hours</p>
                <p className="cta-hours-text">Mon – Sun &nbsp;·&nbsp; 8am – 6pm</p>
                <p className="cta-address-text">319 S 3rd St, Lemoyne, PA 17043</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
