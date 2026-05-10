import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  { cat: "ceramic",    img: "/uploads/2026-02-24-1.jpg",                                         tag: "Ceramic Coating",  title: "Tesla Model X — 5-Year Ceramic",        sub: "Deep gloss enhancement post-correction",                height: 260 },
  { cat: "correction", img: "/uploads/585050670_1316934743779535_8596717028831321973_n.jpg",      tag: "Paint Correction", title: "Corvette C8 — 2-Step Polish",            sub: "Swirl marks & water spots eliminated",                  height: 320 },
  { cat: "interior",   img: "/uploads/132653945_211474907222445_2270687539657951517_n.jpg",       tag: "Interior Detail",  title: "Mercedes AMG — Interior",               sub: "Full steam clean, leather condition",                   height: 220 },
  { cat: "exterior",   img: "/uploads/2020-07-03.jpg",                                           tag: "Exterior Detail",  title: "Mustang Roush — Full Exterior",         sub: "Clay bar, foam wash & wheel detail",                    height: 240 },
  { cat: "ceramic",    img: "/uploads/unnamed.jpg",                                              tag: "Ceramic Coating",  title: "Camaro SS — Window Ceramic",            sub: "Hydrophobic window treatment",                          height: 290 },
  { cat: "interior",   img: "/uploads/2020-07-22.png",                                           tag: "Interior Detail",  title: "Interior — Leather Seats",              sub: "Deep conditioned, steam cleaned",                       height: 200 },
  { cat: "correction", img: "/uploads/2021-01-08.jpg",                                           tag: "Paint Correction", title: "Mercedes C-Class — Single-Stage",       sub: "Oxidation removed, gloss restored",                     height: 270 },
  { cat: "exterior",   img: "/uploads/2020-11-12.jpg",                                           tag: "Exterior Detail",  title: "Wheel & Tire Detail",                   sub: "Brake dust removed, tires dressed",                     height: 230 },
  { cat: "ceramic",    img: "/uploads/2024-10-20.jpg",                                           tag: "Ceramic Coating",  title: "Chevy Truck — Correction & Ceramic",    sub: "2-step correction + 5-year ceramic",                    height: 300 },
  { cat: "interior",   img: "/uploads/638134519_1390368423102833_7725311253566030720_n.jpg",      tag: "Interior Detail",  title: "Tesla Model X — Interior",              sub: "White leather deep clean & condition",                  height: 360 },
  { cat: "exterior",   img: "/uploads/2020-09-19.png",                                           tag: "Exterior Detail",  title: "Lamborghini Urus — Full Exterior",      sub: "Premium wax, wheels, clay bar",                         height: 280 },
  { cat: "ceramic",    img: "/uploads/2026-02-24.jpg",                                           tag: "Ceramic Coating",  title: "Tesla — Rear Interior",                 sub: "Full interior + ceramic package",                       height: 250 },
  // Additional images
  { cat: "exterior",   img: "/uploads/camaroblue.jpg",                                           tag: "Ceramic Coating",  title: "Blue Camaro RS — Ceramic",              sub: "Ceramic coating applied, showroom gloss",               height: 310 },
  { cat: "exterior",   img: "/uploads/foamshop.jpg",                                             tag: "Exterior Detail",  title: "Snow Foam Pre-Wash",                    sub: "Foam applied before hand wash & clay bar",              height: 290 },
  { cat: "interior",   img: "/uploads/shifter.jpg",                                              tag: "Interior Detail",  title: "Console & Shifter Clean",               sub: "Steam cleaned high-touch interior surfaces",            height: 260 },
  { cat: "exterior",   img: "/uploads/wheelll.jpg",                                              tag: "Exterior Detail",  title: "Wheel Detail — Close",                  sub: "Brake dust removed, tires dressed and dressed",         height: 250 },
  { cat: "interior",   img: "/uploads/back 99.jpg",                                              tag: "Interior Detail",  title: "Back Seat Detail",                      sub: "Rear seats, carpets & trunk area cleaned",              height: 270 },
  { cat: "exterior",   img: "/uploads/rangerover.jpg",                                           tag: "Exterior Detail",  title: "Range Rover — Full Exterior",           sub: "Premium wash, clay bar, wax protection",                height: 280 },
  { cat: "exterior",   img: "/uploads/vw.jpg",                                                   tag: "Exterior Detail",  title: "VW — Full Exterior",                    sub: "Foam wash, clay bar & wax protection",                  height: 250 },
  { cat: "exterior",   img: "/uploads/detailhero.jpg",                                           tag: "In-Shop Detail",   title: "Shop Detail in Progress",               sub: "Professional detail at our Lemoyne PA bay",             height: 260 },
  { cat: "interior",   img: "/uploads/frontafter.jpg",                                           tag: "Interior Detail",  title: "Front Interior — After",                sub: "Seats conditioned, surfaces and glass cleaned",         height: 260 },
  { cat: "interior",   img: "/uploads/seatbefore.jpg",                                           tag: "Before Detail",    title: "Seat — Before Interior Detail",         sub: "Pre-detail condition before full interior clean",       height: 240 },
  { cat: "interior",   img: "/uploads/uglybefoe.png",                                            tag: "Before Detail",    title: "Interior Before — Seats",               sub: "Pre-detail state before full interior reset",           height: 240 },
  { cat: "interior",   img: "/uploads/dirtyback.jpg",                                            tag: "Before Detail",    title: "Rear Interior — Before",                sub: "Pre-detail condition, full interior reset to follow",   height: 260 },
  { cat: "correction", img: "/uploads/2021-01-17-1.jpg",                                         tag: "Paint Correction", title: "Paint Correction — Gloss Restored",     sub: "Single-stage polish, oxidation removed",                height: 300 },
  { cat: "exterior",   img: "/uploads/2021-01-17.jpg",                                           tag: "Exterior Detail",  title: "Winter Detail — Full Exterior",         sub: "Decontamination, wash & tire dressing",                 height: 240 },
  { cat: "ceramic",    img: "/uploads/2021-01-25.jpg",                                           tag: "Ceramic Coating",  title: "Ceramic — Post-Application",            sub: "Hydrophobic coating, water beading result",             height: 270 },
  { cat: "exterior",   img: "/uploads/2020-06-27.png",                                           tag: "Exterior Detail",  title: "Exterior Foam Wash",                    sub: "Snow foam pre-wash before hand detail",                 height: 260 },
  { cat: "exterior",   img: "/uploads/2020-06-30.jpg",                                           tag: "Exterior Detail",  title: "Full Exterior Detail",                  sub: "Clay bar, foam wash & wax applied",                     height: 270 },
  { cat: "exterior",   img: "/uploads/Image 71.jpg",                                             tag: "Exterior Detail",  title: "Exterior Detail",                       sub: "Hand wash, clay bar & wax applied",                     height: 280 },
  { cat: "exterior",   img: "/uploads/Image 84.jpg",                                             tag: "Exterior Detail",  title: "Exterior Detail",                       sub: "Full exterior clean and protection",                    height: 280 },
];

export default function GalleryPage() {
  return (
    <>
      {/* Page Hero */}
      <div className="relative pt-[calc(4rem+5rem)] pb-20 overflow-hidden" style={{ borderBottom: "1px solid #1E1E1E" }}>
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "#C41C1C" }} />
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, #C41C1C, transparent)" }} />
        <div className="relative z-10 max-w-[1180px] mx-auto px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Our Work</span>
          <h1 style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,4.5rem)", letterSpacing: "0.02em", lineHeight: 1 }}>
            Results that speak<br />for themselves
          </h1>
          <p className="mt-4 max-w-[540px] text-base" style={{ color: "#999999", fontFamily: "var(--font-outfit)", fontWeight: 300, lineHeight: 1.7 }}>
            Real vehicles, real transformations. Browse ceramic coating results, paint corrections, and interior details — all done by our team in Lemoyne, PA.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Masonry grid */}
          <div className="columns-3 gap-3">
            {galleryItems.map((item, i) => (
              <div key={i} className="break-inside-avoid mb-3 group overflow-hidden border" style={{ background: "#111110", borderColor: "#1E1E1E" }}>
                <div className="relative overflow-hidden" style={{ height: item.height }}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest block mb-1" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>{item.tag}</span>
                  <div className="text-sm font-semibold" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>{item.title}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#666666", fontFamily: "var(--font-outfit)" }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-20" style={{ borderTop: "1px solid #1E1E1E", background: "#111110" }}>
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 block" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Before & After</span>
          <h2 className="text-5xl mb-3" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>The transformation speaks for itself</h2>
          <p className="text-sm mb-10 max-w-[480px]" style={{ color: "#999999", fontFamily: "var(--font-outfit)", lineHeight: 1.7 }}>
            Side-by-side comparisons of vehicles during and after our YV Mobile Detailing process.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border overflow-hidden" style={{ borderColor: "#1E1E1E" }}>
              <div className="px-4 py-2.5 flex items-center gap-2 border-b" style={{ borderColor: "#1E1E1E" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#999999" }} />
                <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}>In Progress</span>
              </div>
              <div className="relative" style={{ height: 280 }}>
                <Image src="/uploads/473081235_1127308565639070_1563185957352279866_n.jpg" alt="Mustang wash in progress" fill className="object-cover" sizes="50vw" />
              </div>
            </div>
            <div className="border overflow-hidden" style={{ borderColor: "#1E1E1E" }}>
              <div className="px-4 py-2.5 flex items-center gap-2 border-b" style={{ borderColor: "#1E1E1E" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80" }} />
                <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#4ade80", fontFamily: "var(--font-outfit)" }}>After</span>
              </div>
              <div className="relative" style={{ height: 280 }}>
                <Image src="/uploads/638134519_1390368423102833_7725311253566030720_n.jpg" alt="Tesla Model X pristine interior after detail" fill className="object-cover" sizes="50vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ borderTop: "1px solid #1E1E1E" }}>
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="relative overflow-hidden p-10 flex flex-col md:flex-row items-center justify-between gap-6" style={{ background: "#111110", border: "1px solid #1E1E1E" }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C41C1C, transparent)", opacity: 0.7 }} />
            <div className="relative z-10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] block mb-1" style={{ color: "#C41C1C", fontFamily: "var(--font-outfit)" }}>Like what you see?</span>
              <h2 className="text-3xl" style={{ fontFamily: "var(--font-bebas-neue)", letterSpacing: "0.02em" }}>Your vehicle could look like this.</h2>
              <p className="text-sm mt-1" style={{ color: "#999999", fontFamily: "var(--font-outfit)" }}>Get a free quote and let us show you what we can do.</p>
            </div>
            <div className="flex gap-3 flex-wrap relative z-10">
              <Link href="/contact" style={{ background: "#C41C1C", color: "#fff", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                Get a Quote
              </Link>
              <Link href="/detailing" style={{ background: "transparent", color: "#F0EDE6", fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", border: "1px solid #1E1E1E", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
