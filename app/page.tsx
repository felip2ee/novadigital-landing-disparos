import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Pricing } from "@/components/sections/Pricing";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Reactivation } from "@/components/sections/Reactivation";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Pricing />
      <CaseStudy />
      <Reactivation />
    </main>
  );
}
