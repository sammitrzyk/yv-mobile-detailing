"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export function FloatingQuoteBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`float-quote-btn${visible ? "" : " float-quote-btn--hidden"}`}>
      <a href="tel:+12232892022" className="float-quote-phone">
        <Phone size={12} />
        (223) 289-2022
      </a>
      <Link href="/contact" className="float-quote-pill">
        Get a Free Quote
      </Link>
    </div>
  );
}
