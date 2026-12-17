"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hd/fabric1.jpg", alt: "Natural garments and considered textile textures", caption: "Material study — natural linen, Normandy" },
  { src: "/images/hd/fabric2.jpg", alt: "Deep red woven textile with a rich hand", caption: "Hearth wool — compact woven structure" },
  { src: "/images/hd/hero.jpg", alt: "Light blue shirt arranged in an artisan setting", caption: "Cotton study — washed and softened" },
  { src: "/images/hd/loom.jpg", alt: "Artisan inspecting textile work at the loom", caption: "The loom room — Biella, Italy" },
  { src: "/images/hd/atelier.jpg", alt: "Craftsperson working on fine textile detail", caption: "Atelier finish — evidence in every detail" },
  { src: "/images/hd/origin.jpg", alt: "European textile origin and heritage study", caption: "Origin study — fibre, place and tradition" }
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Aevora textile studies"
    >
      {slides.map((slide, index) => (
        <div
          className={`hero-slide${active === index ? " is-active" : ""}`}
          key={slide.src}
          aria-hidden={active !== index}
        >
          <Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="100vw" />
        </div>
      ))}
      <div className="carousel-shade" aria-hidden="true" />
      <figcaption>
        <span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
        <span>{slides[active].caption}</span>
      </figcaption>
    </div>
  );
}
