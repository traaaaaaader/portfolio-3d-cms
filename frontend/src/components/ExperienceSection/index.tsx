"use client";

import { useRef } from "react";
import ExperienceCard from "./ExperienceCard";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const cards = [
  {
    title: "Frontend Developer",
    date: "January 2023 - Present",
    description: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
  {
    title: "Frontend Developer",
    date: "January 2023 - Present",
    description: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
  {
    title: "Frontend Developer",
    date: "January 2023 - Present",
    description: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
];

const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        timelineRef.current,
        { scaleY: 0 },
        {
          scaleY: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLDivElement>(".card");

      cards.forEach((card) => {
        const side = card.dataset.side;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: side === "left" ? -80 : 80,
          },
          {
            opacity: 1,
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );
  return (
    <section
      id="experience"
      className="grid grid-cols-[1fr_12px_1fr] gap-10 pb-40"
      ref={containerRef}
    >
      <div
        ref={timelineRef}
        className="col-start-2 row-span-4 w-full h-full origin-top overflow-hidden"
      >
        <div className="h-full w-full rounded-full bg-linear-to-b from-primary via-success to-warning" />
      </div>

      {cards.map((card, index) => {
        const side = index % 2 === 0 ? "right" : "left";

        return (
          <div key={index} className="contents">
            <div className="col-start-1">
              {side === "left" && <ExperienceCard {...card} side={side} />}
            </div>

            <div className="col-start-3">
              {side === "right" && <ExperienceCard {...card} side={side} />}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default ExperienceSection;
