"use client";

import Image from "next/image";

import { ScrollSmoother } from "gsap/dist/ScrollSmoother";

const Header = () => {
  const handleScrollTo = (target: string) => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(target, true, "top 160px");
    }
  };
  return (
    <header className="center w-full h-20 p-10 my-10 sticky top-10 bg-bg-dark/80 backdrop-blur-md shadow-highlight rounded-md z-100">
      <div className="flex justify-between w-full">
        <button
          className="relative h-12 aspect-square"
          onClick={() => handleScrollTo("#hero")}
        >
          <Image
            src={"/logo.png"}
            alt="Logo"
            fill
            loading="lazy"
            objectFit="contain"
          />
        </button>
        <nav className="flex w-full justify-end gap-10">
          <button
            className="link"
            onClick={() => {
              handleScrollTo("#projects");
            }}
          >
            Проекты
          </button>
          <button
            className="link"
            onClick={() => {
              handleScrollTo("#skills");
            }}
          >
            Навыки
          </button>
          <button
            className="link"
            onClick={() => {
              handleScrollTo("#experience");
            }}
          >
            Опыт
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
