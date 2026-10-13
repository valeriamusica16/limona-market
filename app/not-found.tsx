import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Monkey } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <Monkey className="w-40 text-primary" />
      <p className="eyebrow mt-10 text-ember">Error 404</p>
      <h1 className="display mt-4 text-5xl text-primary sm:text-6xl">
        Este plato <span className="accent text-ember">se nos escapó.</span>
      </h1>
      <p className="mt-5 max-w-md text-muted-foreground">
        Puede que ya no esté en la carta o que el enlace tenga un error. Te dejamos la carta completa para que sigas
        explorando.
      </p>
      <Button asChild size="lg" className="mt-9 h-12 rounded-full px-7">
        <Link href="/#carta">
          Ver la carta
          <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}
