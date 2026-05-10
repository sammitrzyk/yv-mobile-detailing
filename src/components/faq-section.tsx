"use client";

import Link from "next/link";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

interface FAQItem {
  q: string;
  a: string;
}

export function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  return (
    <section className="faq-section">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="faq-layout">

          <div className="faq-copy-col">
            <span className="yvd-eyebrow mb-3">FAQ</span>
            <h2 className="yvd-h2 text-5xl">Questions<br />Answered.</h2>
            <p className="faq-copy-body">
              Everything you need to know before booking. If something&apos;s not covered here, just call — we&apos;re real people, not a form.
            </p>
            <Link href="/contact" className="yvd-btn-primary">Get a Free Quote</Link>
          </div>

          <div>
            <Accordion multiple={false}>
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="faq-item">
                  <AccordionTrigger className="faq-trigger">{faq.q}</AccordionTrigger>
                  <AccordionContent className="faq-answer">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

        </div>
      </div>
    </section>
  );
}
