"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CircleArrowDown } from "lucide-react";

import SplitText from "@/src/libs/gsap/SplitText";
import Observer from "@/src/libs/gsap/Observer";

gsap.registerPlugin(SplitText, Observer);

const words = ["Fullstack", "Frontend", "Backend"];

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef(null);
  const splitRef = useRef(null);

  const buttonRef = useRef<HTMLAnchorElement>(null);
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

      if (!splitRef.current) return;

      const split = new SplitText(splitRef.current, {
        type: "words, chars",
      });
      gsap.from(split.chars, {
        x: 100,
        y: -10,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "power4",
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
    { scope: containerRef }
  );

  return (
    <section className="center lg:flex-row flex-col-reverse lg:min-h-[calc(100vh-240px)] h-full">
      <div className="flex-1 flex flex-col justify-start">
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
          <Link
            href={"#projects"}
            ref={buttonRef}
            className="gradient link-button link gap-4 "
          >
            Посмотреть работы
            <CircleArrowDown ref={arrowRef} size={32} />
          </Link>
        </div>
      </div>
      <div className="flex-1">
        {/* <Image
          src={""}
          alt="Logo"
          width={50}
          height={50}
          loading="lazy"
          className="image"
        /> */}
      </div>
    </section>
  );
};

export default HeroSection;
