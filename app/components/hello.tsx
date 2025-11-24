"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const FONT_WEIGHTS = {
  title: { min: 400, max: 700, default: 400 },
  subtitle: { min: 100, max: 400, default: 100 },
};

const renderText = (
  text: string,
  className?: string,
  baseWeight: number = 400
) => {
  return [...text].map((char, index) => {
    return (
      <span
        key={index}
        className={className}
        style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    );
  });
};

const setupTextHover = (
  container: HTMLElement,
  type: keyof typeof FONT_WEIGHTS
) => {
  if (!container || !type) return;

  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHTS[type as keyof typeof FONT_WEIGHTS];

  const animateLetter = (
    letter: HTMLElement,
    weight: number,
    duration: number = 0.25
  ) => {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${weight}`,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;

    letters.forEach((letter) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      const distance = Math.abs(mouseX - (l - left + w / 2));
      const intensity = Math.exp(-(distance ** 2) / 2000);

      animateLetter(letter, min + (max - min) * intensity);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((letter) => {
      animateLetter(letter, base, 0.3);
    });
  };

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const Hello = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (titleRef.current) {
      setupTextHover(titleRef.current, "title");
    }
    if (subtitleRef.current) {
      setupTextHover(subtitleRef.current, "subtitle");
    }
  });

  return (
    <section className="hidden md:flex flex-col items-center justify-center h-[calc(100vh-40px)]">
      <p ref={subtitleRef}>
        {renderText(
          "Hey, I'm Wilber Ulloa & Welcome to my portfolio",
          "text-3xl text-white/70 font-[georama]",
          100
        )}
      </p>
      <h1 ref={titleRef}>
        {renderText(
          "Welcome",
          "text-9xl font-bold italic font-[georama]",
          400
        )}
      </h1>
    </section>
  );
};

export default Hello;
