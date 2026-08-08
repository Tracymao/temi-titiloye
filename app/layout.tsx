import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CursorGlow } from "@/components/animations/cursor-glow";
import { BackToTop } from "@/components/shared/back-to-top";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://temi-titiloye.vercel.app"), 

  title: {
    default: "Temi Titiloye | Data Engineer",
    template: "%s | Temi Titiloye",
  },

  description:
    "Data Engineer specialising in cloud platforms, analytics engineering, AI and scalable data solutions.",

  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
    shortcut: "/favicon.ico",
  },

  keywords: [
    "Data Engineer",
    "Data Analyst",
    "Data Scientist",
    "Cloud Engineer",
    "Azure",
    "Python",
    "R",
    "SQL",
    "Analytics Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Power BI",
    "DAX",
    "Tableau",
    "Microsoft Excel",
    "Databricks",
    "Portfolio",
  ],

  authors: [
    {
      name: "Temi Titiloye",
    },
  ],

  creator: "Temi Titiloye",

  openGraph: {
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Temi Titiloye Portfolio",
      },
    ],

    title: "Temi Titiloye | Data Engineer",
    description:
      "Building scalable cloud and AI-powered data solutions.",

    url: "https://temi-titiloye.vercel.app/",

    siteName: "Temi Titiloye",

    locale: "en_GB",

    type: "website",
  },

  twitter: {
    images: ["/og-image.png"],

    card: "summary_large_image",

    title: "Temi Titiloye | Data Engineer",

    description:
      "Building scalable cloud and AI-powered data solutions.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} font-sans bg-slate-950 text-white antialiased`}>
        
        <SmoothScroll>
          <CursorGlow />

          {children}

          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}