"use client";
import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";

const serviceOptions = [
  { value: "interior", label: "Interior Detail" },
  { value: "exterior", label: "Exterior Detail" },
  { value: "full", label: "Full Detail" },
  { value: "ceramic", label: "Ceramic Coating" },
  { value: "correction", label: "Paint Correction" },
  { value: "addons", label: "Add-Ons" },
  { value: "unsure", label: "Not Sure Yet" },
];

const prefOptions = [
  { value: "mobile", label: "Mobile" },
  { value: "shop", label: "Shop Drop-Off" },
  { value: "unsure", label: "Not Sure" },
];

const inputBase: React.CSSProperties = {
  fontFamily: "var(--font-outfit)",
  fontSize: 13,
  background: "#111110",
  border: "1px solid #1E1E1E",
  color: "#F0EDE6",
  padding: "0.72rem 0.95rem",
  outline: "none",
  width: "100%",
  display: "block",
};

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <label
        style={{
          fontFamily: "var(--font-outfit)",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#555",
        }}
      >
        {label}
        {required && <span style={{ color: "#C41C1C", marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [services, setServices] = useState<string[]>([]);
  const [pref, setPref] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  function toggleService(val: string) {
    setServices((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  }

  function handleFocus(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    e.target.style.borderColor = "#C41C1C";
  }
  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    e.target.style.borderColor = "#1E1E1E";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, string> = { "form-name": "quote-request" };
    fd.forEach((value, key) => {
      if (typeof value === "string") data[key] = value;
    });
    data["services"] = services.length ? services.join(", ") : "";
    data["preference"] = pref;

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  }

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          minHeight: 560,
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "#C41C1C",
            zIndex: 10,
          }}
        />
        <Image
          src="/uploads/foamshop.jpg"
          alt="YV Detail shop — professional car detailing in Lemoyne PA"
          fill
          className="object-cover"
          style={{ objectPosition: "center 35%" }}
          priority
          sizes="100vw"
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.30)" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(12,11,9,0.88) 0%, rgba(12,11,9,0.30) 55%, rgba(12,11,9,0.06) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(12,11,9,0.45) 0%, rgba(12,11,9,0) 28%, rgba(12,11,9,0.82) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 4,
            width: "100%",
            maxWidth: 1180,
            margin: "0 auto",
            padding: "8rem 1.5rem 5.5rem",
          }}
        >
          <span
            style={{
              display: "block",
              fontFamily: "var(--font-outfit)",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.30em",
              textTransform: "uppercase",
              color: "#C41C1C",
              marginBottom: "1.2rem",
            }}
          >
            Contact YV Mobile Detailing
          </span>
          <h1
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(2.8rem, 5.5vw, 5rem)",
              letterSpacing: "0.02em",
              lineHeight: 1,
              color: "#F0EDE6",
              marginBottom: "1.4rem",
            }}
          >
            Ready to book?<br />
            Need a quote? Start here.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: 14,
              fontWeight: 300,
              color: "#999",
              lineHeight: 1.85,
              maxWidth: 520,
              marginBottom: "2.5rem",
            }}
          >
            If you know the service you need, schedule online. If your vehicle
            has stains, odor, pet hair, scuffs, water spots, cloudy headlights,
            or you are not sure what to choose, send a quick quote request.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href="#quote"
              style={{
                background: "#C41C1C",
                color: "#fff",
                fontFamily: "var(--font-outfit)",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "14px 30px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Schedule Online
            </a>
            <a
              href="#quote"
              style={{
                background: "transparent",
                color: "#F0EDE6",
                fontFamily: "var(--font-outfit)",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "14px 30px",
                border: "1px solid rgba(255,255,255,0.14)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>

      {/* ── CONTACT SECTION ───────────────────────────────────────────────────── */}
      <section
        id="quote"
        style={{
          background: "#0C0B09",
          borderBottom: "1px solid #1E1E1E",
          padding: "5.5rem 0 6rem",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: "4.5rem",
            alignItems: "start",
          }}
        >

          {/* ── LEFT: Quote Form ── */}
          <div>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-outfit)",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.30em",
                textTransform: "uppercase",
                color: "#C41C1C",
                marginBottom: "0.9rem",
              }}
            >
              Quick Quote
            </span>
            <h2
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(1.9rem, 2.8vw, 2.6rem)",
                letterSpacing: "0.02em",
                lineHeight: 1.05,
                color: "#F0EDE6",
                marginBottom: "0.65rem",
              }}
            >
              Tell us about your vehicle.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: 13,
                fontWeight: 300,
                color: "#505050",
                lineHeight: 1.85,
                marginBottom: "2.5rem",
                maxWidth: 480,
              }}
            >
              Not sure which service fits? Fill this out and we will recommend
              the right package based on your car and its condition.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: "4rem 3rem",
                  background: "#111110",
                  border: "1px solid #1E1E1E",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(196,28,28,0.08)",
                    border: "1px solid rgba(196,28,28,0.22)",
                    margin: "0 auto 1.5rem",
                  }}
                >
                  <span style={{ color: "#C41C1C", fontSize: 18, lineHeight: 1 }}>✓</span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "2.2rem",
                    letterSpacing: "0.02em",
                    color: "#F0EDE6",
                    marginBottom: "0.8rem",
                  }}
                >
                  Quote Request Sent
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: 13,
                    fontWeight: 300,
                    color: "#555",
                    lineHeight: 1.8,
                  }}
                >
                  We will be in touch within 2–4 hours. For faster response,
                  call or text us directly.
                </p>
              </div>
            ) : (
              <form
                name="quote-request"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}
              >
                {/* Netlify hidden fields */}
                <input type="hidden" name="form-name" value="quote-request" />
                <input name="bot-field" style={{ display: "none" }} />
                {/* Serialized controlled-state fields */}
                <input type="hidden" name="services" value={services.join(", ")} />
                <input type="hidden" name="preference" value={pref} />

                {/* Services */}
                <Field label="Services Interested In">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0.45rem",
                    }}
                  >
                    {serviceOptions.map((svc) => {
                      const active = services.includes(svc.value);
                      return (
                        <button
                          key={svc.value}
                          type="button"
                          onClick={() => toggleService(svc.value)}
                          style={{
                            fontFamily: "var(--font-outfit)",
                            fontSize: 12.5,
                            fontWeight: 500,
                            padding: "0.68rem 0.9rem",
                            textAlign: "left",
                            cursor: "pointer",
                            background: active ? "rgba(196,28,28,0.07)" : "transparent",
                            border: active ? "1px solid rgba(196,28,28,0.35)" : "1px solid #1E1E1E",
                            color: active ? "#F0EDE6" : "#666",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.65rem",
                            transition: "all 130ms",
                          }}
                        >
                          <span
                            style={{
                              width: 12,
                              height: 12,
                              flexShrink: 0,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: active ? "#C41C1C" : "transparent",
                              border: active ? "none" : "1px solid #2A2A2A",
                            }}
                          >
                            {active && (
                              <span style={{ display: "block", width: 5, height: 5, background: "#fff" }} />
                            )}
                          </span>
                          {svc.label}
                        </button>
                      );
                    })}
                  </div>
                </Field>

                {/* Name */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <Field label="First Name" required>
                    <input
                      name="first-name"
                      required
                      placeholder="First name"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </Field>
                  <Field label="Last Name" required>
                    <input
                      name="last-name"
                      required
                      placeholder="Last name"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </Field>
                </div>

                {/* Phone + Email */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <Field label="Phone Number" required>
                    <input
                      name="phone"
                      required
                      type="tel"
                      placeholder="(223) 000-0000"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </Field>
                  <Field label="Email Address">
                    <input
                      name="email"
                      type="email"
                      placeholder="you@email.com"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </Field>
                </div>

                {/* Vehicle */}
                <Field label="Vehicle Year / Make / Model" required>
                  <input
                    name="vehicle"
                    required
                    placeholder="e.g. 2022 Ford F-150"
                    style={inputBase}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </Field>

                {/* Mobile / Shop */}
                <Field label="Mobile or Shop Preference">
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    {prefOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPref(opt.value)}
                        style={{
                          fontFamily: "var(--font-outfit)",
                          fontSize: 12,
                          fontWeight: 500,
                          padding: "0.65rem 1.15rem",
                          cursor: "pointer",
                          background: pref === opt.value ? "rgba(196,28,28,0.07)" : "transparent",
                          border: pref === opt.value ? "1px solid rgba(196,28,28,0.35)" : "1px solid #1E1E1E",
                          color: pref === opt.value ? "#F0EDE6" : "#666",
                          transition: "all 130ms",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </Field>

                {/* Notes */}
                <Field label="What does the vehicle need?">
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Describe condition, stains, odors, pet hair, scuffs, or any specific concerns..."
                    style={{ ...inputBase, resize: "vertical", lineHeight: 1.65 }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </Field>

                {/* Submit */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.25rem" }}>
                  {error && (
                    <p
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        color: "#C41C1C",
                        textAlign: "center",
                      }}
                    >
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}
                  <button
                    type="submit"
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      background: "#C41C1C",
                      color: "#fff",
                      padding: "1rem 2rem",
                      border: "none",
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    Send Quote Request
                  </button>
                  <p
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: 11,
                      color: "#3A3A3A",
                      textAlign: "center",
                    }}
                  >
                    We respond within 2–4 hours. No spam, ever.
                  </p>
                </div>

              </form>
            )}
          </div>

          {/* ── RIGHT: Info + Map ── */}
          <div style={{ position: "sticky", top: "5.5rem", display: "flex", flexDirection: "column" }}>

            {/* Contact info */}
            <div
              style={{
                background: "#111110",
                border: "1px solid #1E1E1E",
                padding: "2rem 2rem 1.75rem",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "#C41C1C",
                  marginBottom: "1.5rem",
                }}
              >
                Contact &amp; Location
              </span>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>

                {/* Address */}
                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #1E1E1E",
                    }}
                  >
                    <MapPin size={12} style={{ color: "#C41C1C" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#F0EDE6",
                        marginBottom: "0.3rem",
                      }}
                    >
                      Lemoyne Shop
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 300,
                        color: "#606060",
                        lineHeight: 1.65,
                      }}
                    >
                      319 S 3rd St<br />Lemoyne, PA 17043
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #1E1E1E",
                    }}
                  >
                    <Phone size={12} style={{ color: "#C41C1C" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#F0EDE6",
                        marginBottom: "0.3rem",
                      }}
                    >
                      Phone / Text
                    </div>
                    <a
                      href="tel:+12232892022"
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 300,
                        color: "#606060",
                        textDecoration: "none",
                        lineHeight: 1.65,
                      }}
                    >
                      (223) 289-2022
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #1E1E1E",
                    }}
                  >
                    <Clock size={12} style={{ color: "#C41C1C" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#F0EDE6",
                        marginBottom: "0.3rem",
                      }}
                    >
                      Hours
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 12,
                        fontWeight: 300,
                        color: "#606060",
                        lineHeight: 1.65,
                      }}
                    >
                      Mon – Sat: 8am – 6pm<br />
                      Sunday: By appointment
                    </div>
                  </div>
                </div>

              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid #1E1E1E",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 11,
                  fontWeight: 300,
                  color: "#3D3D3D",
                  lineHeight: 1.75,
                }}
              >
                Mobile available within 15–20 miles of Lemoyne, PA. Not sure
                if you&apos;re in range? Ask in the quote form.
              </div>
            </div>

            {/* Google Map */}
            <div
              style={{
                border: "1px solid #1E1E1E",
                borderTop: "none",
                overflow: "hidden",
                height: 260,
              }}
            >
              <iframe
                title="YV Detail — 319 S 3rd St Lemoyne PA 17043"
                src="https://maps.google.com/maps?q=319+S+3rd+St+Lemoyne+PA+17043&z=16&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  display: "block",
                  filter: "grayscale(1) brightness(0.85)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Reviews strip */}
            <div
              style={{
                border: "1px solid #1E1E1E",
                borderTop: "none",
                padding: "1.1rem 1.5rem",
                background: "#111110",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#F0EDE6",
                    marginBottom: "0.2rem",
                  }}
                >
                  117+ Five-Star Reviews
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: 10,
                    fontWeight: 300,
                    color: "#3D3D3D",
                  }}
                >
                  Verified on Google
                </div>
              </div>
              <div style={{ display: "flex", gap: 2 }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} style={{ color: "#fbbf24", fontSize: 13 }}>★</span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
