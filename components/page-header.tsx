import Link from "next/link";
import { ArrowLeft, CircleHelp } from "lucide-react";
import { Brand } from "./brand";

export function PageHeader({ back }: { back?: string }) {
  return (
    <header className="flex items-center justify-between px-5 py-5">
      {back ? (
        <Link href={back} className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-mist text-ink transition hover:bg-lime hover:text-[#0D0E0C] focus:outline-none focus:ring-2 focus:ring-moss" aria-label="Back to dashboard">
          <ArrowLeft size={20} strokeWidth={2.3} />
        </Link>
      ) : <Brand />}
      <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-mist text-lime" aria-label="Challenge help">
        <CircleHelp size={19} />
      </span>
    </header>
  );
}
