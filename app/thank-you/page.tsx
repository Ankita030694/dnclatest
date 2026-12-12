import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThankYouContent from "./ThankYouContent";

export const metadata: Metadata = {
  title: "Thank you — DesignnCode Studio",
  description: "Your inquiry reached DesignnCode Studio.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen w-full bg-[#F4F1EA] text-[#111111]">
      <Navbar isLightBg />
      <ThankYouContent />
      <Footer />
    </main>
  );
}
