import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

export interface TapedWork {
  id: string;
  title: string;
  /** Small line under the title, e.g. "Web Design · Motion". */
  meta: string;
  href: string;
  image: string;
  /** Pixel size of the image file. */
  canvas: [width: number, height: number];
  /** The screenshot inside that file, without its blank margin. Sets the card's ratio. */
  crop: [x: number, y: number, width: number, height: number];
}

/* Each card hangs a little differently; repeats if there are more cards. */
const HANGS = [
  { frame: "-rotate-2", tape: "-rotate-[5deg]", drop: "" },
  { frame: "rotate-[1.6deg]", tape: "rotate-[6deg]", drop: "mt-12 lg:mt-20" },
  { frame: "-rotate-[1.2deg]", tape: "-rotate-[3deg]", drop: "" },
  { frame: "rotate-2", tape: "rotate-[4deg]", drop: "mt-12 lg:mt-20" },
];

const TORN_EDGE =
  "polygon(0 8%, 2% 0, 97% 4%, 100% 14%, 98% 26%, 100% 38%, 98% 52%, 100% 64%, 98% 78%, 100% 92%, 97% 100%, 84% 96%, 62% 100%, 38% 95%, 16% 100%, 3% 96%, 0 86%, 2% 72%, 0 60%, 2% 46%, 0 34%, 2% 20%)";

/** Project shot in a thick black frame, taped up, with a label plate across its foot. */
export default function TapedWorkCard({
  work,
  index,
}: {
  work: TapedWork;
  index: number;
}) {
  const hang = HANGS[index % HANGS.length];
  const [canvasW, canvasH] = work.canvas;
  const [x, y, w, h] = work.crop;

  return (
    <Link
      href={work.href}
      className={`group relative block w-[80vw] max-w-[440px] shrink-0 rounded-[28px] outline-none focus-visible:ring-4 focus-visible:ring-white lg:w-[560px] lg:max-w-none ${hang.drop}`}
    >
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-2 motion-reduce:transition-none">
        <div
          className={`relative rounded-[22px] bg-[#171614] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.2)] sm:rounded-[28px] sm:p-[15px] ${hang.frame}`}
        >
          <div
            className="relative w-full overflow-hidden rounded-[13px] bg-white sm:rounded-[15px]"
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none">
              <div
                className="absolute"
                style={{
                  width: `${(canvasW / w) * 100}%`,
                  height: `${(canvasH / h) * 100}%`,
                  left: `${(-x / w) * 100}%`,
                  top: `${(-y / h) * 100}%`,
                }}
              >
                <Image
                  src={work.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-fill"
                />
              </div>
            </div>
          </div>

          <span
            aria-hidden="true"
            className={`absolute -top-5 left-1/2 h-8 w-24 -translate-x-1/2 bg-[#E9DFC3]/90 sm:-top-6 sm:h-10 sm:w-32 ${hang.tape}`}
            style={{ clipPath: TORN_EDGE }}
          />
        </div>

        <div className="relative z-10 mx-auto -mt-7 flex w-[89%] rotate-[0.4deg] items-center justify-between gap-3 rounded-2xl border-2 border-[#171614] bg-[#F6EDDB] px-4 py-3 text-[#171614] shadow-[5px_6px_0_#171614] sm:-mt-9 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <h3 className="truncate text-[clamp(0.95rem,4.4vw,1.125rem)] leading-tight font-bold tracking-[-0.03em] sm:text-[28px]">
              {work.title}
            </h3>
            <p className="mt-1 truncate text-xs font-medium text-[#171614]/65 sm:text-[15px]">
              {work.meta}
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2B45D9] text-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45 group-hover:scale-110 motion-reduce:transition-none sm:h-[46px] sm:w-[46px]">
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={20} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </Link>
  );
}
