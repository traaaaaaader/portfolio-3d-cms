"use client";

import HeroSection from "@/src/components/HeroSection";
import IconsSection from "@/src/components/IconsSection";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollSmoother from "@/src/libs/gsap/ScrollSmoother";
import ScrollTrigger from "@/src/libs/gsap/ScrollTrigger";
import { useRef } from "react";
import ProjectsSection from "../src/components/ProjectsSection";
import ExperienceSection from "../src/components/ExperienceSection";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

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
