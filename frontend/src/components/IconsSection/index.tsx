"use client";

import Image from "next/image";
import { useRef } from "react";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const icons = [
  "/icons/react.svg",
  "/icons/nextjs.svg",
  "/icons/javascript.svg",
  "/icons/typescript.svg",
  "/icons/bun.svg",
  "/icons/redux.svg",
  "/icons/nestjs.svg",
  "/icons/css3.svg",
  "/icons/tailwindcss.svg",
  "/icons/html5.svg",
  "/icons/figma.svg",
  "/icons/angular.svg",
  "/icons/vuejs.svg",
  "/icons/postgresql.svg",
  "/icons/mysql.svg",
  "/icons/mongodb.svg",
  "/icons/redis.svg",
  "/icons/rabbitmq.svg",
  "/icons/java.svg",
  "/icons/spring.svg",
  "/icons/docker.svg",
];

const IconsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const duration = 60;
    gsap.to(containerRef.current, {
      x: "-100%",
      duration,
      repeat: -1,
      yoyo: true,
      ease: "none",
    });
  });

  return (
    <section data-speed="clamp(1.7)" className="center edge-fade">
      <div ref={containerRef} className="flex gap-10 h-30 w-full">
        {icons.map((icon) => (
          <div
            key={icon}
            className="center p-5 h-full aspect-square rounded-xl bg-linear-45 from-info/30 to-warning/30 backdrop-blur-xs"
          >
            <Image
              src={icon}
              alt={icon}
              width={100}
              height={100}
              className="image"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default IconsSection;
