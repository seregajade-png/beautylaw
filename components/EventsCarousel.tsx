"use client";

import { useState, useCallback } from "react";
import Image from "next/image";

const PHOTOS = [
  { src: "/photos/event-01.jpg", label: "МЭКСПА Бизнес-форум" },
  { src: "/photos/event-02.jpg", label: "МЭКСПА Бизнес-форум" },
  { src: "/photos/event-03.jpg", label: "Мероприятие" },
  { src: "/photos/event-04.jpg", label: "Мероприятие" },
  { src: "/photos/event-05.jpg", label: "Мероприятие" },
  { src: "/photos/event-06.jpg", label: "Мероприятие" },
  { src: "/photos/event-07.jpg", label: "Мероприятие" },
  { src: "/photos/event-08.jpg", label: "Мероприятие" },
  { src: "/photos/event-09.jpg", label: "Мероприятие" },
  { src: "/photos/event-10.jpg", label: "Мероприятие" },
];

export function EventsCarousel() {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => setIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length), []);
  const next = useCallback(() => setIdx((i) => (i + 1) % PHOTOS.length), []);

  return (
    <div className="relative rounded-2xl overflow-hidden mb-12 h-64 lg:h-96 select-none">
      {/* Photos */}
      {PHOTOS.map((p, i) => (
        <div
          key={p.src}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === idx ? 1 : 0, pointerEvents: i === idx ? "auto" : "none" }}
        >
          <Image
            src={p.src}
            alt={p.label}
            fill
            className="object-cover object-center"
            quality={90}
            priority={i === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900 via-burgundy-900/10 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <span className="chip-gold">{p.label}</span>
          </div>
        </div>
      ))}

      {/* Prev */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        aria-label="Предыдущее фото"
      >
        ‹
      </button>

      {/* Next */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        aria-label="Следующее фото"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 right-6 z-10 flex gap-1.5">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${i === idx ? "bg-gold-400 w-4" : "bg-white/40"}`}
            aria-label={`Фото ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
