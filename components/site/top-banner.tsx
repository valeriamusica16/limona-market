import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TopBanner() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3 px-4 py-2 text-center text-[0.72rem] leading-snug sm:text-xs">
        <p>
          <span className="font-medium">Propuesta visual para Limona</span>
          <span className="hidden text-primary-foreground/75 md:inline">
            {" "}
            · Carta, precios y fotos de su Menüpp · Valores nutricionales estimados
          </span>
        </p>
        <Link
          href="/#propuesta"
          className="inline-flex shrink-0 items-center gap-1 font-medium underline decoration-primary-foreground/40 underline-offset-4 transition-colors hover:decoration-primary-foreground"
        >
          Ver la propuesta
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}
