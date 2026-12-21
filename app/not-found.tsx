import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NotFoundStage from "./components/NotFoundStage";

export const metadata: Metadata = {
  title: "404 | Page not found · DesignnCode Studio",
  description: "This page doesn't exist, but plenty of others do.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-[#F4F1EA] text-[#111111]">
      <Navbar isLightBg />
      <NotFoundStage />
      <Footer />
    </main>
  );
}
