import type { Metadata } from "next";
import { Caveat, Inter, Shrikhand } from "next/font/google";
import "./globals.css";
import PageLoader from "./components/PageLoader";
import { AuthProvider } from "./components/AuthProvider";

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
  title: "DesignnCode Studio — Where Brands Come Alive",
  description:
    "We craft unforgettable digital experiences, motion-first websites, and bold brand identities that make people feel something—and act on it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      translate="no"
      suppressHydrationWarning
      className={`${inter.className} ${inter.variable} ${caveat.variable} ${shrikhand.variable} notranslate h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans"
      >
        <AuthProvider>
          <PageLoader />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
