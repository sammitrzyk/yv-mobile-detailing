"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/detailing", label: "Detailing" },
  { href: "/ceramic-coating", label: "Ceramic Coating" },
  { href: "/paint-correction", label: "Paint Correction" },
  { href: "/add-ons", label: "Add-Ons" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center h-[68px]"
      style={{
        background: "rgba(12,11,9,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #1E1E1E",
      }}
    >
      <div className="w-full max-w-[1180px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline flex-shrink-0">
          <Image
            src="/uploads/yvmobilelogo.png"
            alt="YV Mobile Detailing"
            width={54}
            height={54}
            className="flex-shrink-0 rounded-full"
            style={{ border: "1.5px solid rgba(255,255,255,0.18)" }}
            priority
          />
          <div className="leading-tight hidden sm:block">
            <div
              className="text-sm font-bold tracking-tight"
              style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}
            >
              YV Mobile Detailing
            </div>
            <div
              className="text-xs"
              style={{ color: "#666666", fontFamily: "var(--font-outfit)" }}
            >
              Lemoyne, PA · We Come To You
            </div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-0.5 list-none m-0 p-0">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] font-medium px-3 py-1.5 transition-colors"
                  style={{
                    color: isActive ? "#F0EDE6" : "#999999",
                    fontFamily: "var(--font-outfit)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="tel:+12232892022"
            className="flex items-center gap-1.5 text-[13px] font-semibold px-3 py-1.5 transition-colors"
            style={{
              color: "#999999",
              border: "1px solid #1E1E1E",
              fontFamily: "var(--font-outfit)",
              textDecoration: "none",
            }}
          >
            <Phone size={12} />
            (223) 289-2022
          </a>
          <Link
            href="/contact"
            className="flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-white transition-colors"
            style={{
              background: "#C41C1C",
              fontFamily: "var(--font-outfit)",
              letterSpacing: "0.05em",
              textDecoration: "none",
            }}
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile — shadcn Sheet */}
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="lg:hidden text-[#F0EDE6] hover:bg-white/5"
                aria-label="Open menu"
              />
            }
          >
            <Menu size={20} />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[280px] border-l p-0 flex flex-col"
            style={{
              background: "rgba(12,11,9,0.98)",
              backdropFilter: "blur(20px)",
              borderColor: "#1E1E1E",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 px-5 py-4 border-b" style={{ borderColor: "#1E1E1E" }}>
              <Image
                src="/uploads/yvmobilelogo.png"
                alt="YV Mobile Detailing"
                width={48}
                height={48}
                className="flex-shrink-0 rounded-full"
                style={{ border: "1.5px solid rgba(255,255,255,0.18)" }}
              />
              <span className="text-sm font-semibold" style={{ color: "#F0EDE6", fontFamily: "var(--font-outfit)" }}>
                YV Mobile Detailing
              </span>
            </div>

            {/* Links */}
            <div className="flex flex-col flex-1 px-3 py-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <SheetClose key={link.href} render={<Link href={link.href} />}>
                    <span
                      className="block px-3 py-3 text-[15px] font-medium border-b"
                      style={{
                        color: isActive ? "#F0EDE6" : "#999999",
                        fontFamily: "var(--font-outfit)",
                        borderColor: "#1E1E1E",
                      }}
                    >
                      {link.label}
                    </span>
                  </SheetClose>
                );
              })}
            </div>

            {/* Bottom CTAs */}
            <div className="flex flex-col gap-2 p-4 border-t" style={{ borderColor: "#1E1E1E" }}>
              <a
                href="tel:+12232892022"
                className="flex items-center justify-center gap-2 py-3 text-sm font-semibold border"
                style={{
                  color: "#F0EDE6",
                  borderColor: "#1E1E1E",
                  fontFamily: "var(--font-outfit)",
                  textDecoration: "none",
                }}
              >
                <Phone size={14} />
                Call Now
              </a>
              <SheetClose
                render={<Link href="/contact" />}
                className="flex items-center justify-center py-3 text-sm font-semibold text-white"
                style={{
                  background: "#C41C1C",
                  fontFamily: "var(--font-outfit)",
                  textDecoration: "none",
                }}
              >
                Get a Free Quote
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
