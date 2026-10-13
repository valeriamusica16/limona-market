import { Leaf } from "lucide-react";

const WORDS = [
  "Eat good · Feel better",
  "Sin azúcar añadida",
  "Harina de almendras",
  "Endulzado con stevia",
  "Opciones keto",
  "Hecho en casa",
  "Brunch todo el día",
  "Market para llevar",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-primary/15 bg-primary py-4 text-primary-foreground" aria-hidden="true">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {WORDS.map((word) => (
              <li key={word} className="flex items-center gap-6 pr-6 text-sm font-medium tracking-[0.18em] uppercase">
                {word}
                <Leaf className="size-4 text-apricot" strokeWidth={1.6} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
