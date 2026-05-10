import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FloatingQuoteBtn } from "@/components/floating-quote-btn";
import { LocationSection } from "@/components/location-section";
import { GoogleReviewsSection } from "@/components/google-reviews-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2, ChevronRight, Phone, Shield, Droplets } from "lucide-react";

export const metadata: Metadata = {
  title: "Ceramic Coating — YV Detail | Lemoyne, PA",
  description:
    "Professional ceramic coating at our Lemoyne, PA shop. 1-year and 5-year packages — every one includes a full interior and exterior detail before any coating is applied.",
};

// ─── Data ──────────────────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    label: "Clean",
    img: "/uploads/473081235_1127308565639070_1563185957352279866_n.jpg",
    desc: "Interior cleaned, carpets shampooed, engine bay done. The detail work happens before a single drop of ceramic touches your paint.",
  },
  {
    num: "02",
    label: "Prep",
    img: "/uploads/2024-10-20.jpg",
    desc: "Clay bar, iron decontamination, full paint prep. Ceramic bonds to the clear coat — not to contamination sitting on top of it.",
  },
  {
    num: "03",
    label: "Protect",
    img: "/uploads/638134519_1390368423102833_7725311253566030720_n.jpg",
    desc: "1-year or 5-year professional ceramic applied to properly prepped paint. Hydrophobic, UV resistant, significantly easier to maintain.",
  },
];

const theyInclude = [
  "Exterior-only prep and ceramic",
  "Interior clean quoted separately",
  "Or skipped entirely",
  "One step, one result",
];

const weInclude = [
  "Full interior clean — seats, carpets, surfaces",
  "Exterior hand wash & iron decontamination",
  "Clay bar treatment on all paint",
  "Professional ceramic on all paint",
  "Complete job. One price.",
];

const oneYearIncludes = [
  "Full interior clean — seats, carpets, mats & surfaces",
  "Exterior hand wash & bug removal",
  "Clay bar & paint decontamination",
  "Single-stage polish",
  "Paint gloss enhancement",
  "Light swirl mark reduction",
  "1-year ceramic coating on all paint",
  "Ceramic coating on windows",
];

const fiveYearIncludes = [
  "Everything in the 1-Year Ceramic Detail",
  "Deeper paint decontamination protocol",
  "2-step compound & polish",
  "Stronger gloss and clarity improvement",
  "Better swirl and haze reduction",
  "5-year ceramic coating on all paint",
  "5-year ceramic coating on all windows",
  "Long-term bonded protection",
];

const prepItems = [
  "1-Year Ceramic: single-stage polish",
  "5-Year Ceramic: 2-step compound and polish",
  "More correction available if the paint needs deeper work",
];

const galleryItems = [
  { img: "/uploads/camaroblue.jpg", label: "Blue Camaro · 5-Year Ceramic", tall: true },
  { img: "/uploads/teslaaa.jpg", label: "Tesla Model X · Ceramic", tall: false },
  { img: "/uploads/132653945_211474907222445_2270687539657951517_n.jpg", label: "Exterior Ceramic Finish", tall: false },
];

const faqs = [
  {
    q: "Is ceramic coating worth it?",
    a: "If you care about keeping your paint in good shape long-term, yes. Better gloss, easier washing, UV resistance, and real bonded protection — not wax you reapply every three months. The time you save washing the car alone pays for itself.",
  },
  {
    q: "How is ceramic coating different from wax?",
    a: "Wax sits on top of the paint and lasts weeks. Ceramic coating chemically bonds to the clear coat and lasts years. It is harder, more resistant to UV and contaminants, and creates a hydrophobic surface wax cannot match.",
  },
  {
    q: "Do I need paint correction before ceramic?",
    a: "Sometimes. If your paint has swirl marks, haze, dullness, or oxidation, we may recommend a polish step before coating. Ceramic locks in whatever is underneath it — we make sure that is something worth protecting.",
  },
  {
    q: "How long does ceramic coating last?",
    a: "Our 1-year package is engineered to last 12 months of normal use with proper maintenance. The 5-year package bonds deeper and holds significantly longer. Both require proper washing habits — no automatic brush washes.",
  },
  {
    q: "Why is interior cleaning part of a ceramic package?",
    a: "Because these are Complete Ceramic Details, not coating-only services. The car is fully cleaned and reset before we protect it. You leave with the whole picture taken care of — not just the exterior.",
  },
  {
    q: "How do I maintain the coating after?",
    a: "Hand wash or touchless only. No brush car washes — they will micro-scratch the coating over time. We include aftercare instructions with every package and offer a first-wash check-in within 30 days of your appointment.",
  },
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function CeramicCoatingPage() {
  return (
    <>
      <FloatingQuoteBtn />

      {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
      <section className="cc2-hero">
        <div className="cc2-hero-photo">
          <video
            src="/uploads/yoniscrub.MOV"
            autoPlay
            muted
            loop
            playsInline
            className="cc2-hero-video"
          />
        </div>
        <div className="cc2-hero-overlay" />
        <div className="cc2-hero-rule-top" />

        <div className="cc2-hero-content">
          <div className="cc2-hero-eyebrow-row animate-fade-up-1">
            <span className="yvd-rule" />
            <span className="cc2-hero-eyebrow">Ceramic Coating · Lemoyne, PA</span>
          </div>

          <h1 className="cc2-hero-h1 animate-fade-up-2">
            CERAMIC COATING
            <br />
            WITH FULL DETAIL
            <br />
            INCLUDED.
          </h1>

          <p className="cc2-hero-sub animate-fade-up-3">
            Professional ceramic coating at our Lemoyne shop or mobile when conditions
            allow. Every package includes interior cleaning, exterior prep, and paint
            decontamination before protection goes on.
          </p>

          <div className="cc2-hero-actions animate-fade-up-4">
            <Link href="/contact" className="yvd-btn-primary">
              REQUEST CERAMIC QUOTE
            </Link>
            <a href="#packages" className="yvd-btn-outline cc2-hero-btn-secondary">
              COMPARE PACKAGES
            </a>
          </div>

          <p className="cc2-hero-trust animate-fade-up-5">
            117+ Five-Star Reviews &nbsp;·&nbsp; Full Interior Included &nbsp;·&nbsp; Mobile Available &nbsp;·&nbsp; Lemoyne Shop
          </p>
        </div>
      </section>

      {/* ── 2. BENEFIT SPLIT ─────────────────────────────────────────────────── */}
      <section className="cc2-benefit-section">
        <div className="cc2-benefit-img-col">
          <Image
            src="/uploads/redbead.jpg"
            alt="Water beading on ceramic coated paint — hydrophobic protection"
            fill
            className="cc2-benefit-img"
            style={{ objectFit: "cover", objectPosition: "center center" }}
            sizes="(max-width: 900px) 100vw, 58vw"
          />
          <div className="cc2-benefit-img-overlay" />
        </div>

        <div className="cc2-benefit-copy-col">
          <div className="cc2-benefit-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">Ceramic Coating Benefits</span>
          </div>

          <h2 className="cc2-benefit-heading">
            Water, dirt, and road grime have a harder time sticking.
          </h2>

          <p className="cc2-benefit-body">
            Ceramic coating creates a slick protective layer over properly prepped
            paint. Water beads up, dirt releases easier, and regular washing
            becomes simpler because grime has less to grab onto.
          </p>

          <p className="cc2-benefit-secondary">
            It is not just about shine. It is about keeping the car easier to
            maintain after the detail is done.
          </p>

          <a href="#packages" className="yvd-btn-outline cc2-benefit-cta">
            Compare Packages
          </a>
        </div>
      </section>

      {/* ── 3. BRIDGE ────────────────────────────────────────────────────────── */}
      <section className="cc3-bridge-section">
        <div className="cc3-bridge-bg" aria-hidden="true">
          <Image
            src="/uploads/detailhero.jpg"
            alt=""
            fill
            className="cc3-bridge-bg-img"
            sizes="100vw"
          />
          <div className="cc3-bridge-bg-overlay" />
        </div>
        <div className="cc3-bridge-inner">
          <div className="cc3-bridge-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">The YV Difference</span>
          </div>
          <h2 className="cc3-bridge-heading">
            Full detail first.<br />Ceramic protection after.
          </h2>
          <p className="cc3-bridge-body">
            Before ceramic goes on, we clean the vehicle inside and out — interior
            surfaces, carpets, mats, seats, exterior wash, wheels, glass, engine bay,
            decontamination, and prep. So when you compare the packages below, you
            are looking at complete ceramic detail packages, not coating-only prices.
          </p>
          <p className="cc3-bridge-support">
            Interior. Exterior. Engine bay. Paint prep. Ceramic protection.
          </p>
        </div>
      </section>

      {/* ── 4. VALUE SPLIT ───────────────────────────────────────────────────── */}
      <section className="cc4v-section">

        {/* Left: YV shop image — section is the grid container */}
        <div className="cc4v-img-col">
          <Image
            src="/uploads/buff.jpeg"
            alt="Paint buffing and polish prep before ceramic coating application"
            fill
            className="cc4v-img"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <div className="cc4v-fog" />
        </div>

        {/* Right: value comparison */}
        <div className="cc4v-content-col">

          <div className="cc4v-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">Value Check</span>
          </div>

          <h2 className="cc4v-h2">
            $799 should feel like more<br />
            than just a coating.
          </h2>

          <p className="cc4v-body">
            Many 5-year ceramic quotes land around $900–$1,500 for
            coating-focused protection. YV&apos;s 5-year ceramic detail starts
            at $799 and includes the full vehicle detail around it — so the
            value is not just the coating, it is the whole finished result.
          </p>

          <div className="cc4v-compare">
            <div className="cc4v-compare-row cc4v-compare-row--dim">
              <p className="cc4v-compare-title">Typical 5-Year Ceramic Quote</p>
              <p className="cc4v-compare-price">$900–$1,500+</p>
              <p className="cc4v-compare-desc">Ceramic-focused protection</p>
            </div>
            <div className="cc4v-compare-row cc4v-compare-row--bright">
              <p className="cc4v-compare-title">YV 5-Year Ceramic Detail</p>
              <p className="cc4v-compare-price">From $799</p>
              <p className="cc4v-compare-desc">
                5-year ceramic + full vehicle detail included
              </p>
            </div>
          </div>

          <p className="cc4v-note">
            Less than many coating quotes. More complete than most packages.
          </p>

          <a href="#packages" className="yvd-btn-outline cc4v-btn">
            Compare Packages
          </a>

        </div>

      </section>

      {/* ── 5. PACKAGES ──────────────────────────────────────────────────────── */}
      <section id="packages" className="cc5p-section">

        {/* Atmospheric background */}
        <div className="cc5p-bg">
          <Image
            src="/uploads/mateials.jpeg"
            alt=""
            fill
            className="cc5p-bg-img"
            sizes="100vw"
            aria-hidden="true"
          />
          <div className="cc5p-overlay" />
          <div className="cc5p-vignette" />
        </div>

        {/* Content */}
        <div className="cc5p-inner">

          {/* Header */}
          <div className="cc5p-header">
            <div className="cc5p-eyebrow-row">
              <span className="yvd-rule" />
              <span className="yvd-eyebrow">Ceramic Detail Packages</span>
            </div>
            <h2 className="cc5p-h2">
              Two packages.<br />
              <span className="cc5p-h2-red">One standard.</span>
            </h2>
            <p className="cc5p-subhead">
              Both packages are complete ceramic details — not just a coating step.
              Your car is cleaned inside and out, properly prepped, corrected where included, and protected in-shop.
            </p>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.78rem", color: "#5A5450", letterSpacing: "0.04em", marginTop: "1.25rem" }}>
              Ceramic coating packages are completed in-shop for proper prep, lighting, and curing conditions.
            </p>
          </div>

          {/* Cards */}
          <div className="cc5p-grid">

            {/* 1-Year */}
            <div className="cc5p-card">
              <Image src="/uploads/vssharp.jpg" alt="" fill aria-hidden={true} style={{ objectFit: "cover", objectPosition: "center" }} sizes="(max-width:900px) 100vw, 50vw" />
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg, rgba(22,19,16,0.90) 0%, rgba(10,9,8,0.95) 100%)" }} />
              <div className="cc5p-card-header">
                <span className="cc5p-badge cc5p-badge--muted">1-YEAR</span>
                <h3 className="cc5p-card-title">1-Year Ceramic Coating Package</h3>
                <p className="cc5p-card-desc">
                  Full interior and exterior reset with gloss enhancement, light swirl reduction, and 1-year ceramic protection.
                </p>
              </div>
              <div className="cc5p-divider" />
              <div className="cc5p-card-body">
                <p className="cc5p-includes-label">What&apos;s included</p>
                <ul className="cc5p-list">
                  {oneYearIncludes.map((item) => (
                    <li key={item} className="cc5p-list-item">
                      <CheckCircle2 size={11} className="cc5p-check" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="cc5p-btn cc5p-btn--outline">
                  Request 1-Year Ceramic Quote
                </Link>
                <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.72rem", color: "#4A4540", marginTop: "0.875rem", letterSpacing: "0.02em" }}>
                  Shop service required for ceramic coating.
                </p>
              </div>
            </div>

            {/* 5-Year */}
            <div className="cc5p-card cc5p-card--featured">
              <Image src="/uploads/vssharp.jpg" alt="" fill aria-hidden={true} style={{ objectFit: "cover", objectPosition: "center" }} sizes="(max-width:900px) 100vw, 50vw" />
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(70,10,10,0.20) 0%, transparent 36%), linear-gradient(145deg, rgba(20,14,12,0.90) 0%, rgba(10,8,7,0.96) 100%)" }} />
              <div className="cc5p-card-header">
                <span className="cc5p-badge cc5p-badge--accent">MOST POPULAR</span>
                <h3 className="cc5p-card-title">5-Year Ceramic Coating Package</h3>
                <p className="cc5p-card-desc">
                  The deeper ceramic reset — full detail, 2-step compound and polish, ceramic on paint and windows, and 5-year bonded protection.
                </p>
              </div>
              <div className="cc5p-divider cc5p-divider--accent" />
              <div className="cc5p-card-body">
                <p className="cc5p-includes-label">What&apos;s included</p>
                <ul className="cc5p-list">
                  {fiveYearIncludes.map((item) => (
                    <li key={item} className="cc5p-list-item cc5p-list-item--accent">
                      <CheckCircle2 size={11} className="cc5p-check cc5p-check--accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="cc5p-btn cc5p-btn--primary">
                  Request 5-Year Ceramic Quote
                </Link>
                <p style={{ fontFamily: "var(--font-outfit)", fontSize: "0.72rem", color: "#4A4540", marginTop: "0.875rem", letterSpacing: "0.02em" }}>
                  Shop service required for ceramic coating.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. BRAND TRUST ───────────────────────────────────────────────────── */}
      <section className="cc2-brand-section">
        <div className="cc2-brand-inner">
          <div className="cc2-brand-layout">
            <div className="cc2-brand-copy">
              <div className="cc2-eyebrow-row">
                <span className="yvd-rule" />
                <span className="yvd-eyebrow">The Coating</span>
              </div>
              <h2 className="cc2-section-h2 cc2-brand-heading">
                Ceramic works best
                <br />
                <span className="cc2-red">when the prep is right.</span>
              </h2>
              <p className="cc2-body-text cc2-brand-body">
                A ceramic coating is only as good as the surface underneath it.
                Before protection goes on, the paint needs to be washed,
                decontaminated, and polished so the coating can bond to a
                cleaner, smoother finish.
              </p>
              <p className="cc2-body-text cc2-brand-body">
                That is why our ceramic packages are done with proper prep,
                controlled application, and realistic expectations for
                maintenance — not just a quick wipe-on coating.
              </p>
            </div>

            <div className="cc2-brand-badges">
              <div className="cc2-brand-badge-card">
                <Shield size={20} className="cc2-brand-badge-icon" />
                <div className="cc2-brand-badge-label">Proper Prep</div>
                <p className="cc2-brand-badge-note">
                  Paint is cleaned, decontaminated, and polished before coating.
                </p>
              </div>
              <div className="cc2-brand-badge-card">
                <Droplets size={20} className="cc2-brand-badge-icon" />
                <div className="cc2-brand-badge-label">Controlled Application</div>
                <p className="cc2-brand-badge-note">
                  Coating is applied carefully in the right conditions for a more consistent finish.
                </p>
              </div>
              <div className="cc2-brand-badge-card">
                <span className="cc2-brand-badge-icon cc2-brand-badge-text-icon">5yr</span>
                <div className="cc2-brand-badge-label">Real Protection</div>
                <p className="cc2-brand-badge-note">
                  Helps with gloss, water behavior, easier washing, and longer-lasting protection when maintained properly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. BEFORE THE COATING ────────────────────────────────────────────── */}
      <section className="cc2-paint-section">
        <div className="cc2-paint-layout">
          <div className="cc2-paint-img-col">
            <Image
              src="/uploads/585050670_1316934743779535_8596717028831321973_n.jpg"
              alt="Paint polishing and prep before ceramic coating application"
              fill
              className="object-cover object-center"
              sizes="50vw"
            />
            <div className="cc2-paint-fog" />
          </div>

          <div className="cc2-paint-content-col">
            <div className="cc2-eyebrow-row">
              <span className="yvd-rule" />
              <span className="yvd-eyebrow">Paint Correction Included</span>
            </div>
            <h2 className="cc2-section-h2">
              EVERY CERAMIC PACKAGE
              <br />
              INCLUDES PAINT CORRECTION.
            </h2>
            <p className="cc2-body-text cc2-paint-body">
              Before ceramic protection goes on, the paint is polished so the
              coating bonds over a cleaner, glossier surface. The 1-Year Ceramic
              includes a single-stage polish. The 5-Year Ceramic includes a
              deeper 2-step compound and polish.
            </p>
            <p className="cc2-body-text" style={{ marginBottom: "2rem", color: "#888580" }}>
              The goal is simple: better gloss before longer-lasting protection.
            </p>
            <ul className="cc2-check-list">
              {prepItems.map((item) => (
                <li key={item} className="cc2-check-item">
                  <CheckCircle2 size={12} className="flex-shrink-0 mt-0.5 text-red-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/paint-correction" className="yvd-btn-outline">
              More Info on Paint Correction
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. GALLERY ───────────────────────────────────────────────────────── */}
      <section className="cc2-gallery-section">
        <div className="cc2-gallery-inner">
          <div className="cc2-gallery-header">
            <div>
              <span className="yvd-eyebrow">Real Work</span>
              <h2 className="cc2-gallery-h2">CERAMIC RESULTS</h2>
            </div>
            <Link href="/gallery" className="yvd-link-muted">
              View Full Gallery <ChevronRight size={12} />
            </Link>
          </div>

          <div className="cc2-gallery-grid">
            {galleryItems.map((g, i) => (
              <div key={i} className={`cc2-gallery-item${g.tall ? " cc2-gallery-item--tall" : ""}`}>
                <Image
                  src={g.img}
                  alt={g.label}
                  fill
                  className="object-cover object-center cc2-gallery-img"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="cc2-gallery-fog" />
                <span className="cc2-gallery-tag">{g.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      {/* ── 10. FAQ ──────────────────────────────────────────────────────────── */}
      <section className="cc2-faq-section">
        <div className="cc2-faq-inner">
          <div className="cc2-faq-layout">
            <div className="cc2-faq-col-left">
              <div className="cc2-eyebrow-row">
                <span className="yvd-rule" />
                <span className="yvd-eyebrow">FAQ</span>
              </div>
              <h2 className="cc2-section-h2 cc2-faq-h2">
                REAL
                <br />
                ANSWERS.
              </h2>
              <p className="cc2-body-text cc2-faq-body">
                The questions people actually have — answered straight, without
                the sales pitch.
              </p>
              <Link href="/contact" className="yvd-btn-primary">
                Get a Quote
              </Link>
            </div>

            <div className="cc2-faq-col-right">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="cc2-faq-item">
                    <AccordionTrigger className="cc2-faq-trigger">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="cc2-faq-answer">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <LocationSection />

      {/* ── 11. FINAL CTA — "READY TO PROTECT IT?" ───────────────────────────── */}
      <section className="cc2-cta-section">
        <div className="cc2-cta-photo">
          <Image
            src="/uploads/detailhero.jpg"
            alt="YV Detail shop — Lemoyne PA"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="cc2-cta-overlay" />

        <div className="cc2-cta-content">
          <div className="cc2-cta-copy">
            <span className="yvd-eyebrow">Ready to Book?</span>
            <h2 className="cc2-cta-h2">
              READY TO
              <br />
              <span className="cc2-red">PROTECT IT?</span>
            </h2>
            <p className="cc2-body-text cc2-cta-body-text">
              Free quote. Prices locked at booking. No upsells.
            </p>
          </div>

          <div className="cc2-cta-actions">
            <Link href="/contact" className="yvd-btn-primary">
              REQUEST CERAMIC QUOTE
            </Link>
            <a href="tel:+12232892022" className="cc2-cta-btn-secondary">
              CALL NOW
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
