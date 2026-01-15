"use client";

import HeroSection from "@/src/components/HeroSection";
import IconsSection from "@/src/components/IconsSection";
import ProjectsSection from "@/src/components/ProjectsSection";
import ExperienceSection from "@/src/components/ExperienceSection";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ScrollSmoother } from "gsap/dist/ScrollSmoother";
import { SplitText } from "gsap/dist/SplitText";
import { Observer } from "gsap/dist/Observer";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Observer,
  ScrollToPlugin
);

export default function Home() {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      ScrollSmoother.create({
        smooth: 2,
        effects: true,
        smoothTouch: 0.1,
        normalizeScroll: true,
      });
    },
    { scope: containerRef }
  );
  return (
    <div ref={containerRef} id="smooth-wrapper">
      <div id="smooth-content">
        <main>
          <HeroSection />
          <IconsSection />
          <ProjectsSection />
          <ExperienceSection />
        </main>
      </div>
    </div>
  );
}
