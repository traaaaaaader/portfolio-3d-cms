"use client";

import Image from "next/image";
import Link from "next/link";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import Observer from "@/src/libs/gsap/Observer";
import ScrollTrigger from "@/src/libs/gsap/ScrollTrigger";

gsap.registerPlugin(Observer, ScrollTrigger);

interface ObserverSelf {
  x: number;
  y: number;
  deltaX: number;
  deltaY: number;
  velocityX: number;
  velocityY: number;
  isDragging: boolean;
  target: Element;
  event: Event;
}

interface ProjectCardProps {
  src: string;
  title: string;
  description: string;
  href: string;
}

const ProjectCard = ({ src, title, description, href }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      let allowMove = false;

      gsap.fromTo(
        card,
        {
          rotationY: -180,
          opacity: 0,
          transformPerspective: 800,
          transformOrigin: "center center",
        },
        {
          rotationY: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "center bottom",
            scrub: 1,
            onUpdate: (self) => {
              allowMove = self.progress === 1;
            },
          },
        }
      );

      Observer.create({
        target: card,
        type: "pointer,touch",
        onMove: (self: ObserverSelf) => {
          if (!allowMove) return;
          const rect = card.getBoundingClientRect();
          const x = self.x - rect.left;
          const y = self.y - rect.top;

          const rotationX = ((y - rect.height / 2) / rect.height) * 5;
          const rotationY = ((x - rect.width / 2) / rect.width) * -5;

          gsap.to(card, {
            rotationX,
            rotationY,
            duration: 0.3,
            ease: "power3.out",
          });
        },
        onHoverEnd: () => {
          if (!allowMove) return;
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power3.out",
          });
        },
      });
    },
    { scope: cardRef }
  );

  return (
    <Link href={href}>
      <div className="card shadow-highlight" ref={cardRef}>
        <div>
          <Image
            src={src}
            alt={title}
            width={50}
            height={50}
            loading="lazy"
            className="image"
          />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
};

export default ProjectCard;
