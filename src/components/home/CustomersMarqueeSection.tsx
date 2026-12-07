"use client";

import React from "react";
import { VERIFIED_CLIENTS } from "@/data/site-data";
import { HOME_CLIENTS } from "@/data/home-data";

export function CustomersMarqueeSection() {
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];

  return (
    <section
      id="customers"
      data-nav-theme="light"
      className="bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="gridora-eyebrow">{HOME_CLIENTS.eyebrow}</span>
          <h2 className="font-heading mt-3 text-[1.85rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.4rem]">
            {HOME_CLIENTS.heading}
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.65] text-ink-secondary sm:text-base">
            {HOME_CLIENTS.body}
          </p>
        </div>

        <div className="marquee-mask mt-10 overflow-hidden">
          <div className="marquee-track items-center gap-12 sm:gap-16">
            {repeatedClients.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                title={client.name}
                className="flex shrink-0 items-center justify-center px-2 opacity-60 transition-all duration-300 hover:opacity-100"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className={`${client.heightClass} w-auto max-w-[140px] object-contain`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
