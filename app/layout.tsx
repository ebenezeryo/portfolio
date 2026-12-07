import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { profile } from "@/content/profile";

const inter = Inter({ subsets: ["latin"] });
const themeInitializationScript = `
  (() => {
    let preference = null;
    try {
      preference = window.localStorage.getItem("portfolio-theme");
    } catch (error) {
      console.error("Could not read the saved theme preference.", error);
    }

    const theme =
      preference === "light" || preference === "dark"
        ? preference
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = theme;
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://ebenezeroluwafemiportfolio.vercel.app"),
  title: `${profile.name} - ${profile.headline}`,
  applicationName: profile.name,
  description:
    "Technology and digital transformation professional working across software engineering, data analytics, business intelligence, artificial intelligence, educational technology, and leadership.",
  keywords:
    "Technology Professional, Digital Transformation, Software Engineering, Data Analytics, Business Intelligence, Artificial Intelligence, Educational Technology, Leadership",
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    title: `${profile.name} - ${profile.headline}`,
    description:
      "Technology and digital transformation professional working across software engineering, data analytics, business intelligence, artificial intelligence, educational technology, and leadership.",
    siteName: profile.name,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} - ${profile.headline}`,
    description:
      "Technology and digital transformation professional working across software engineering, data analytics, business intelligence, artificial intelligence, educational technology, and leadership.",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <Script
          id="theme-initialization"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitializationScript }}
        />
      </head>
      <body id="top" className={`${inter.className} bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.headline,
              email: `mailto:${profile.contact.email}`,
              url: "https://ebenezeroluwafemiportfolio.vercel.app/",
              sameAs: profile.socialLinks.map((social) => social.href),
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lagos",
                addressCountry: "NG",
              },
            }),
          }}
        />
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
