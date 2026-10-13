import { BowlBuilder } from "@/components/home/bowl-builder";
import { Glossary } from "@/components/home/glossary";
import { Hero } from "@/components/home/hero";
import { Locations } from "@/components/home/locations";
import { MarketSection } from "@/components/home/market-section";
import { Marquee } from "@/components/home/marquee";
import { MenuExplorer } from "@/components/home/menu-explorer";
import { Orders } from "@/components/home/orders";
import { Proposal } from "@/components/home/proposal";
import { Story } from "@/components/home/story";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Story />
      <MenuExplorer />
      <BowlBuilder />
      <MarketSection />
      <Glossary />
      <Orders />
      <Locations />
      <Proposal />
    </>
  );
}
