import type { Metadata } from "next";
import { Suspense } from "react";
import { Caveat, Inter, Shrikhand } from "next/font/google";
import "./globals.css";
import PageLoader from "./components/PageLoader";
import { AuthProvider } from "./components/AuthProvider";
import MusicPlayer from "./components/MusicPlayer";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

// Chunky retro display face for the graffiti loader stickers. "block" so the
// stickers never flash in a fallback font while it loads.
const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  display: "block",
  variable: "--font-shrikhand",
});

export const metadata: Metadata = {
  title: "DesignnCode Studio | Where Brands Come Alive",
  description:
    "We craft unforgettable digital experiences, motion-first websites, and bold brand identities that make people feel something, and act on it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      translate="no"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.className} ${inter.variable} ${caveat.variable} ${shrikhand.variable} notranslate h-full antialiased`}
    >
      <head>
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '649785057532752');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=649785057532752&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans"
      >
        <AuthProvider>
          <PageLoader />
          {children}
          <Suspense fallback={null}>
            <MusicPlayer />
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
