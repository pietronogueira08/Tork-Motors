import type { Metadata } from "next";
import { Syncopate, Inter } from "next/font/google";
import "./globals.css";
import { motorcycleDealerSchema } from "@/lib/schema";

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-syncopate",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tork Motors — Alta Performance | Motos BMW, Honda, Kawasaki",
  description:
    "Concessionária de motocicletas de alta performance em Campos dos Goytacazes, RJ. BMW S1000RR, Honda CB1000R, Africa Twin e mais. Agende seu Test Ride!",
  keywords: [
    "motos alta performance",
    "BMW S1000RR",
    "Honda CB1000R",
    "Africa Twin",
    "concessionária motos RJ",
    "Tork Motors",
    "test ride",
    "motocicletas premium",
  ],
  authors: [{ name: "Tork Motors" }],
  creator: "Tork Motors",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://torkmotors.com.br",
    title: "Tork Motors — Alta Performance",
    description:
      "Máquinas de alta performance para quem não aceita limites. Agende seu Test Ride hoje.",
    siteName: "Tork Motors",
    images: [
      {
        url: "https://torkmotors.com.br/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tork Motors — Alta Performance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tork Motors — Alta Performance",
    description: "Máquinas de alta performance para quem não aceita limites.",
    images: ["https://torkmotors.com.br/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${syncopate.variable} ${inter.variable}`}>
      <head>
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(motorcycleDealerSchema),
          }}
        />
      </head>
      <body className={`${inter.className} bg-primary antialiased`}>
        {children}
      </body>
    </html>
  );
}
