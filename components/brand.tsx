import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2 font-black tracking-[-0.06em] text-ink" aria-label="ABTalks home">
      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-lime text-[12px] tracking-[-0.12em] text-[#0D0E0C] transition-transform group-hover:-rotate-6">AB</span>
      <span className="text-[21px]">Talks</span>
    </Link>
  );
}
