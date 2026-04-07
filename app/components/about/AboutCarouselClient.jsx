"use client";

import { useEffect, useState } from "react";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";

export default function AboutCarouselClient({ children, totalCards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 568) setCardsPerPage(1);
      else if (window.innerWidth <= 760) setCardsPerPage(2);
      else setCardsPerPage(3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(totalCards - cardsPerPage, 0);

  return (
    <section className="relative flex justify-center items-center py-2">
      <div className="flex items-center gap-4 max-w-6xl mx-auto">
        {/* Left */}
        <button
          onClick={() => setCurrentIndex((i) => Math.max(i - cardsPerPage, 0))}
          disabled={currentIndex === 0}
          className="rounded-full shadow disabled:opacity-40"
        >
          <CircleChevronLeft size={40} />
        </button>

        {/* Cards */}
        <div className="flex gap-4 overflow-hidden py-10">
          <div
            className="flex gap-4 transition-transform duration-300"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerPage)}%)`,
            }}
          >
            {children}
          </div>
        </div>

        {/* Right */}
        <button
          onClick={() =>
            setCurrentIndex((i) => Math.min(i + cardsPerPage, maxIndex))
          }
          disabled={currentIndex >= maxIndex}
          className="rounded-full shadow disabled:opacity-40"
        >
          <CircleChevronRight size={40} />
        </button>
      </div>
    </section>
  );
}
