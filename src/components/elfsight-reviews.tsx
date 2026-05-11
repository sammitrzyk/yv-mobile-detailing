"use client";

import { useEffect, useState } from "react";

const ELFSIGHT_SRC = "https://elfsightcdn.com/platform.js";

export function ElfsightReviews() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const existing = document.querySelector(`script[src="${ELFSIGHT_SRC}"]`);

    if (existing) {
      // Script already in DOM — force Elfsight to scan for new widget divs
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const w = window as any;
      try { w?.eapps?.AppsManager?.initAll?.(); } catch {}
      setLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = ELFSIGHT_SRC;
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ minHeight: 340, width: "100%", position: "relative" }}>
      {!loaded && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "0.72rem",
              color: "#3A3A3A",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Google reviews are loading.
          </span>
        </div>
      )}
      {/* No data-elfsight-app-lazy — eager init works reliably on all devices */}
      <div className="elfsight-app-2c06858c-592d-4637-9eba-d7db2439d33c" />
    </div>
  );
}
