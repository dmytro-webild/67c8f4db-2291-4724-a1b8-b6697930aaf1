import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Noven Arc Construction - Groundworks & Foundations',
  description: 'Noven Arc Construction: Your trusted partner for expert groundworks, site preparation, and robust foundation construction for commercial, residential, and industrial projects.',
  keywords: ["groundworks, construction, foundations, site preparation, excavation, civil engineering, commercial construction, residential construction, Noven Arc"],
  openGraph: {
    "title": "Noven Arc Construction - Groundworks & Foundations",
    "description": "Noven Arc Construction: Your trusted partner for expert groundworks, site preparation, and robust foundation construction for commercial, residential, and industrial projects.",
    "url": "https://www.novenarc.com",
    "siteName": "Noven Arc Construction",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/man-using-excavator-digging-day-light_23-2149194784.jpg",
        "alt": "Large excavator digging ground on a construction site"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Noven Arc Construction - Groundworks & Foundations",
    "description": "Noven Arc Construction: Your trusted partner for expert groundworks, site preparation, and robust foundation construction.",
    "images": [
      "http://img.b2bpic.net/free-photo/man-using-excavator-digging-day-light_23-2149194784.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
