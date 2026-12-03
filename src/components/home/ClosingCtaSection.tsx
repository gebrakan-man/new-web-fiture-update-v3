"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_META } from "@/data/site-data";

const WHATSAPP_PREFILL = `${SITE_META.whatsappUrl}?text=${encodeURIComponent(
  "Hi Fiture Health team, I'd like to discuss marketing strategy for our clinic in Singapore."
)}`;

export function ClosingCtaSection() {
  return (
    <section
      id="early-access"
      className="relative z-10 flex min-h-[480px] w-full items-center py-20 text-white sm:min-h-[520px]"
    >
      <div className="xweather-container">
        <div className="grid items-start justify-center gap-x-6 gap-y-8 text-center">
          <div className="w-full max-w-[600px] min-w-0 2xl:max-w-2xl">
            <h2 className="font-heading text-[2.25rem] font-medium leading-[1.08] tracking-[-0.035em] text-balance text-white sm:text-[3rem] md:text-[3.5rem] 2xl:text-[4rem]">
              Your Expertise Is Healthcare. Ours Is Healthcare Marketing.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#DFECEA] sm:text-lg">
              Ready for the Future? Meet Fiture Health. Let&apos;s develop a
              marketing strategy built around your business objectives and your
              next stage of growth.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_PREFILL}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn tactile-btn-mint h-12 px-6 text-[15px]"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span>WhatsApp Singapore team</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
