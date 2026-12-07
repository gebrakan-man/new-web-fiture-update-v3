"use client";

import React from "react";
import { VERIFIED_CLIENTS } from "@/data/site-data";

export function CustomersMarqueeSection() {
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];

  return (
    <section
      id="customers"
      data-nav-theme="light"
      className="bg-background py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[15px] font-medium text-[#5C7278]">
          Trusted by Doctors, Clinics &amp; Healthcare Brands across Singapore &amp; Malaysia
        </p>

        <div className="marquee-mask mt-9 overflow-hidden">
          <div className="marquee-track items-center gap-12 sm:gap-16">
            {repeatedClients.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                title={`${client.name} — ${client.specialty}`}
                className="flex shrink-0 items-center justify-center px-2 opacity-75 transition-opacity duration-300 hover:opacity-100"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className={`${client.heightClass} w-auto max-w-[140px] object-contain brightness-0`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
