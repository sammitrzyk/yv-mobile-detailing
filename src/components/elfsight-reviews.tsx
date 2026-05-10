"use client";

import { useEffect, useState } from "react";

export function ElfsightReviews() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://elfsightcdn.com/platform.js"]'
    );

    if (existing) {
      setLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ minHeight: 320, width: "100%", position: "relative" }}>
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
      <div
        className="elfsight-app-2c06858c-592d-4637-9eba-d7db2439d33c"
        data-elfsight-app-lazy=""
      />
    </div>
  );
}
