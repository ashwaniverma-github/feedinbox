import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Script from 'next/script'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for marketing headlines. Geist stays the body/UI font: this is
// only for the landing page's large type, where its tighter, more characterful
// shapes give the page an identity that a single neutral sans can't.
const bricolage = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://feedinbox.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Feedinbox: User feedback, straight to your inbox",
    template: "%s | Feedinbox",
  },
  description: "The simplest feedback widget for your website. Collect bug reports, feature requests, and ideas, emailed to you the moment they arrive. One script tag, free to start.",
  keywords: ["feedback widget", "user feedback tool", "customer feedback widget", "in-app feedback", "saas feedback tool", "website feedback", "bug report widget", "feature request tool", "feedback to email"],
  authors: [{ name: "Feedinbox" }],
  creator: "Feedinbox",
  publisher: "Feedinbox",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Feedinbox",
    title: "Feedinbox: User feedback, straight to your inbox",
    description: "The simplest feedback widget for your website. Collect bug reports, feature requests, and ideas, emailed to you the moment they arrive. One script tag, free to start.",
    images: [
      {
        // ?v=N is a cache-buster for social scrapers, which key their cached
        // preview on the exact image URL. Bump it whenever public/OG.png is
        // replaced, or X/LinkedIn/Facebook keep serving the previous artwork.
        url: "/OG.png?v=4",
        width: 1917,
        height: 961,
        alt: "Feedinbox - Feedback for Founders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Feedinbox: User feedback, straight to your inbox",
    description: "The simplest feedback widget for your website. Collect bug reports, feature requests, and ideas, emailed to you the moment they arrive. One script tag, free to start.",
    images: ["/OG.png?v=4"],
    creator: "@feedinbox",
  },

  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Analytics />
          {/* Self-embed only when an explicit project key is configured, so local
              builds and previews don't load the widget with a stray key. */}
          {process.env.NEXT_PUBLIC_FEEDINBOX_WIDGET_KEY && (
            <Script
              src="/widget.js"
              data-project-key={process.env.NEXT_PUBLIC_FEEDINBOX_WIDGET_KEY}
              strategy="lazyOnload"
            />
          )}

          {/* Google Analytics */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-81LYZN8CPG"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-81LYZN8CPG');
            `}
          </Script>
        </ThemeProvider>
      </body>
    </html>
  );
}

