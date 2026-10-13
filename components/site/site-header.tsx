import Link from "next/link";

import { InstagramIcon } from "@/components/brand/icons";
import { Wordmark } from "@/components/brand/logo";
import { CartButton } from "@/components/cart/cart-buttons";
import { MobileNav } from "@/components/site/mobile-nav";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Limona, inicio"
          className="flex shrink-0 items-center rounded-md text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <Wordmark className="h-[1.15rem] sm:h-[1.35rem]" />
        </Link>
        <nav aria-label="Principal" className="mx-auto hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[0.82rem] font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <Button
            asChild
            variant="ghost"
            size="icon-lg"
            className="hidden size-10 rounded-full text-primary hover:bg-secondary sm:inline-flex"
          >
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Instagram ${SITE.instagramHandle}`}>
              <InstagramIcon className="size-[1.15rem]" />
            </a>
          </Button>
          <CartButton />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
