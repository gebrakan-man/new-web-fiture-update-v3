import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { VideoModalProvider } from "@/components/providers/VideoModalProvider";
import { XweatherNavbar } from "@/components/layout/XweatherNavbar";
import { GridoraFooter } from "@/components/layout/GridoraFooter";
import { SITE_META } from "@/data/site-data";
import { HOME_METADATA } from "@/data/home-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://fiturehealth.com"),
  title: {
    default: HOME_METADATA.title,
    template: "%s | Fiture Health",
  },
  description: HOME_METADATA.description,
  icons: {
    icon: "/images/brand/icon.png",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Organization", "MedicalBusiness"],
  name: SITE_META.brandName,
  legalName: SITE_META.legalName,
  url: SITE_META.officialSiteUrl,
  email: SITE_META.email,
  telephone: SITE_META.whatsappDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: "62 Ubi Rd 1, #02-01 Oxley Bizhub 2",
    addressLocality: "Singapore",
    postalCode: "408734",
    addressCountry: "SG",
  },
  sameAs: [
    SITE_META.instagramUrl,
    SITE_META.facebookUrl,
    SITE_META.linkedinUrl,
    SITE_META.youtubeUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-[#1D323A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <SmoothScrollProvider>
          <VideoModalProvider>
            <XweatherNavbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <GridoraFooter />
          </VideoModalProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
