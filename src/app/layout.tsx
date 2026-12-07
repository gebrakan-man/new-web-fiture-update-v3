import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { VideoModalProvider } from "@/components/providers/VideoModalProvider";
import { XweatherNavbar } from "@/components/layout/XweatherNavbar";
import { GridoraFooter } from "@/components/layout/GridoraFooter";

export const metadata: Metadata = {
  title: {
    default: "Medical Marketing for Clinics in Singapore | Fiture Health",
    template: "%s | Fiture Health",
  },
  description:
    "Singapore Healthcare & Medical Clinic Marketing Agency specialising in Social Media, Meta Ads, Google Ads, SEO, GEO and doctor-led content to grow your Clinic.",
  icons: {
    icon: "/images/brand/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-[#1D323A] antialiased">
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
