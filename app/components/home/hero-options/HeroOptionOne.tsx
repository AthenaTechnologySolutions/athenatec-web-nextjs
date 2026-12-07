import Hero from "./hero-option-1/Hero";
import { heroData } from "./hero-option-1/data";

export default function HeroOptionOne() {
  return (
    <main className="bg-black">
      <Hero slides={heroData.slides} bottomStats={heroData.bottomStats} />
    </main>
  );
}
