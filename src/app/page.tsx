import LandingPage from "@/components/landing-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedinbox: User feedback, straight to your inbox",
  description: "The simplest feedback widget for your website. Collect bug reports, feature requests, and ideas, emailed to you the moment they arrive. One script tag, free to start.",
  alternates: {
    canonical: "https://feedinbox.vercel.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Feedinbox",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "User feedback widget that sends bug reports, feature requests, and ideas to your dashboard and emails them to you instantly.",
  url: "https://feedinbox.vercel.app",
  offers: [
    {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      name: "Free",
      description: "20 submissions/month",
    },
    {
      "@type": "Offer",
      price: "10.99",
      priceCurrency: "USD",
      name: "Pro",
      description: "1,000 submissions/month",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
