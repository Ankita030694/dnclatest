"use client";

import { usePathname } from "next/navigation";
import { CassettePlayer } from "@/components/ui/translucent-cassette-player";

const SONG = encodeURI("/Fred again (mp3cut.net).m4a");

/** Cassette player pinned to the bottom-left corner of every public page. */
export default function MusicPlayer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-2 left-0 z-30 w-32 sm:w-48 max-sm:[@media(min-height:681px)_and_(max-height:800px)]:w-20 max-sm:[@media(max-height:680px)]:w-16 print:hidden">
      <CassettePlayer
        audioSrc={SONG}
        brandName="dnc"
        backgroundColor="transparent"
        className="p-0!"
      />
    </div>
  );
}
