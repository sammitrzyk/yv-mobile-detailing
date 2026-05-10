import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LocationSection } from "@/components/location-section";

const addons = [
  {
    name: "Headlight Restoration",
    desc: "Yellowed, foggy headlights reduce visibility and make your vehicle look aged. We wet-sand and polish your headlights back to crystal clarity, then seal them for protection.",
    price: "$79",
    priceNote: "per pair",
    icon: "○",
  },
  {
    name: "Engine Bay Cleaning",
    desc: "A clean engine bay makes diagnosing issues easier, prevents corrosion, and gives the impression of a well-maintained vehicle. We degrease, rinse, and dress all surfaces safely.",
    price: "$69",
    priceNote: "flat rate",
    icon: "⚙",
  },
  {
    name: "Odor Elimination",
    desc: "Whether it's smoke, pet odors, mildew, or food — we use ozone treatment and enzyme-based products to neutralize odors at the source, not just mask them.",
    price: "$89",
    priceNote: "flat rate",
    icon: "◌",
  },
  {
    name: "Pet Hair Removal",
    desc: "Stubborn pet hair embedded in carpet and seats is no easy task. We use specialized tools and techniques to remove pet hair thoroughly before shampooing.",
    price: "$49",
    priceNote: "flat rate",
    icon: "⋯",
  },
  {
    name: "Leather Conditioning",
    desc: "Deep conditioning treatment for leather surfaces using professional-grade conditioner that restores suppleness, prevents cracking, and adds a subtle sheen.",
    price: "$39",
    priceNote: "flat rate",
    icon: "▤",
  },
  {
    name: "Clay Bar Treatment",
    desc: "A thorough clay bar decontamination that removes embedded industrial fallout, brake dust, and overspray from your paint before polishing or coating.",
    price: "$49",
    priceNote: "flat rate",
    icon: "◻",
  },
];

export default function AddOnsPage() {
  return (
    <>
      {/* Page Hero */}
      <div className="relative pt-[calc(4rem+5rem)] pb-20 overflow-hidden" style={{ borderBottom: "1px solid #1E1E1E" }}>
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "#C41C1C" }} />
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, #C41C1C, transparent)" }} />
        <div className="relative z-10 max-w-[1180px] mx-auto px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Add-On Services</span>
          <h1 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,4.5rem)", letterSpacing: "0.02em", lineHeight: 1 }}>
            Enhance any package<br />with targeted services.
          </h1>
          <p className="mt-4 max-w-[540px] text-base" style={{ color: "#999999", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.7 }}>
            Add any of these services to your detail package for a fully customized result. Each add-on is priced transparently — no surprises at pick-up.
          </p>
          <div className="flex gap-3 mt-7 flex-wrap">
            <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Add-ons Grid */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid grid-cols-3 gap-4">
            {addons.map((addon) => (
              <Card key={addon.name} className="rounded-none border group transition-colors" style={{ background: "#111110", borderColor: "#1E1E1E" }}>
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center text-lg" style={{ background: "rgba(196,28,28,0.1)", border: "1px solid rgba(196,28,28,0.2)", color: "#f87171" }}>
                      {addon.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black" style={{ fontFamily: "var(--font-outfit)", color: "#F0EDE6", letterSpacing: "-0.03em" }}>{addon.price}</div>
                      <div className="text-[10px] uppercase tracking-widest" style={{ color: "#666666", fontFamily: "var(--font-outfit)" }}>{addon.priceNote}</div>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold mb-2" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{addon.name}</h3>
                  <p className="text-xs flex-1" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.7 }}>{addon.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16" style={{ background: "#111110", borderTop: "1px solid #1E1E1E", borderBottom: "1px solid #1E1E1E" }}>
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>How it works</span>
              <h2 className="text-4xl mb-4" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>Easy to add, transparent pricing</h2>
              <p className="text-sm" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.8 }}>
                When you fill out your quote request, simply check the add-ons you&apos;re interested in. We&apos;ll confirm pricing and availability for your vehicle before your appointment.
              </p>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              {[
                { step: "01", text: "Select a base detail package (Interior, Exterior, or Full Detail)" },
                { step: "02", text: "Choose your add-ons from the list above" },
                { step: "03", text: "Submit your quote request — we'll confirm pricing" },
                { step: "04", text: "We arrive (or you drop off) and handle everything in one visit" },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4 p-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1E1E1E" }}>
                  <span className="text-2xl font-bold flex-shrink-0" style={{ fontFamily: "var(--font-bebas-neue)", color: "#C41C1C", letterSpacing: "0.02em" }}>{s.step}</span>
                  <span className="text-sm" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.6 }}>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LocationSection />

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="relative overflow-hidden p-10 flex flex-col md:flex-row items-center justify-between gap-6" style={{ background: "#111110", border: "1px solid #1E1E1E" }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C41C1C, transparent)", opacity: 0.7 }} />
            <div className="absolute right-[-60px] top-[-60px] w-[300px] h-[300px] rounded-full" style={{ background: "rgba(196,28,28,0.05)", filter: "blur(80px)" }} />
            <div className="relative z-10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] block mb-1" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Build your detail</span>
              <h2 className="text-3xl" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>Ready to customize your appointment?</h2>
              <p className="text-sm mt-1" style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}>Get a quote with add-ons included. We&apos;ll confirm everything before your visit.</p>
            </div>
            <div className="flex gap-3 flex-wrap relative z-10">
              <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
