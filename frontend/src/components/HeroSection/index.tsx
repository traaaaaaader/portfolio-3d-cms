"use client";

import { useRef } from "react";
import { CircleArrowDown } from "lucide-react";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { SplitText } from "gsap/dist/SplitText";
import { Observer } from "gsap/dist/Observer";
import { ScrollSmoother } from "gsap/dist/ScrollSmoother";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { Room } from "./HeroModel/Room";
import HeroLights from "./HeroModel/HeroLights";

const words = ["Fullstack", "Frontend", "Backend"];

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLParagraphElement>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!wordsRef.current) return;
      const timeline = gsap.timeline({ repeat: -1 });
      words.forEach((_, index) => {
        timeline.to(wordsRef.current, {
          y: `-${(100 / words.length) * index + 1}%`,
          duration: 2,
          ease: "power2.inOut",
        });
      });
      timeline.to(wordsRef.current, {
        y: "0%",
        duration: 2,
        ease: "power2.inOut",
      });

      SplitText.create(splitRef.current, {
        type: "chars",
        onSplit: (self) => {
          return gsap.from(self.chars, {
            x: 100,
            y: -10,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.05,
          });
        },
      });

      if (!buttonRef.current || !arrowRef.current) return;

      const arrowTl = gsap.timeline({ paused: true, repeat: -1, yoyo: true });
      arrowTl.to(arrowRef.current, {
        y: -5,
        duration: 0.5,
        ease: "power1.inOut",
      });

      Observer.create({
        target: buttonRef.current,
        type: "pointer, touch",
        onHover: () => {
          gsap.to(buttonRef.current, {
            y: -5,
            duration: 0.5,
            ease: "power3.out",
          });
          arrowTl.play();
        },
        onHoverEnd: () => {
          gsap.to(buttonRef.current, {
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          });
          arrowTl.pause();
          gsap.to(arrowRef.current, { y: 0, duration: 0.5 });
        },
      });
    },
    { scope: containerRef, revertOnUpdate: true }
  );

  const handleScrollTo = (target: string) => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(target, true, "top 160px");
    }
  };

  return (
    <section
      id="hero"
      className="center lg:flex-row flex-col gap-10 min-h-screen h-full"
    >
      <div className="flex-1 flex flex-col justify-start not-lg:mt-30">
        <h1 className="center lg:justify-start gap-3">
          <div ref={containerRef} className="overflow-hidden h-20 relative">
            <div ref={wordsRef} className="flex flex-col">
              {words.map((word) => (
                <span
                  key={word}
                  className="bg-linear-to-br from-primary to-danger bg-clip-text text-transparent"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
          <span className="bg-linear-to-br from-danger to-warning bg-clip-text text-transparent">
            - разработчик
          </span>
        </h1>
        <p ref={splitRef}>
          Привет! Меня зовут Доронин Константин. Люблю создавать приложения,
          которые работают быстро, выглядят современно и понятны пользователям.
        </p>
        <div>
          <button
            ref={buttonRef}
            className="gradient link-button link gap-4"
            onClick={() => {
              handleScrollTo("#projects");
            }}
          >
            Посмотреть работы
            <CircleArrowDown ref={arrowRef} size={32} />
          </button>
        </div>
      </div>
      <div className="flex-1 center w-full aspect-square">
        <Canvas
          camera={{ position: [0, 0, 0], fov: 45 }}
          className="flex-1 w-full h-full cursor-grab :cursor-grabbing"
        >
          <OrbitControls
            minDistance={30}
            maxDistance={40}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            minAzimuthAngle={-Math.PI / 4}
            maxAzimuthAngle={Math.PI / 4}
          />
          <HeroLights />
          <group position={[0, -4, 0]} rotation={[0, -Math.PI / 4, 0]}>
            <Room />
          </group>
        </Canvas>
      </div>
    </section>
  );
};

export default HeroSection;
