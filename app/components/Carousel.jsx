"use client";

import { useEffect, useState } from "react";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";
import React from "react";

export default function Carousel({
  children,
  breakpoints = {
    mobile: 568,
    tablet: 760,
  },
  itemsPerPage = {
    mobile: 1,
    tablet: 2,
    desktop: 3,
  },
  arrowSize = 40,
  className = "",
  onIndexChange = undefined,
  onPerPageChange = undefined,
}) {
  const items = React.Children.toArray(children);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [perPage, setPerPage] = useState(itemsPerPage.desktop);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;

      let newPerPage;
      if (width <= breakpoints.mobile) {
        newPerPage = itemsPerPage.mobile;
      } else if (width <= breakpoints.tablet) {
        newPerPage = itemsPerPage.tablet;
      } else {
        newPerPage = itemsPerPage.desktop;
      }

      setPerPage(newPerPage);
      onPerPageChange?.(newPerPage); // notify parent
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [breakpoints, itemsPerPage, onPerPageChange]);

  const maxIndex = Math.max(items.length - perPage, 0);

  const scroll = (dir) => {
    if (!items.length) return;
    let newIndex;
    if (dir === "right") {
      newIndex = Math.min(currentIndex + perPage, maxIndex);
    } else {
      newIndex = Math.max(currentIndex - perPage, 0);
    }
    setCurrentIndex(newIndex);
    onIndexChange?.(newIndex); // notify parent
  };

  const visibleItems = items.slice(currentIndex, currentIndex + perPage);

  if (!items.length) return null;

  // Centralized width logic
  const itemStyle =
    perPage === 1
      ? { width: "90%" }
      : perPage === 2
      ? { width: "45%" }
      : { width: "32%" };

  return (
    <div
      className={`flex items-center px-4 justify-center space-x-2 ${className}`}
    >
      {/* Left */}
      <button
        onClick={() => scroll("left")}
        disabled={currentIndex === 0}
        className="rounded-full shadow hover:bg-slate-100 disabled:opacity-40"
      >
        <CircleChevronLeft size={arrowSize} strokeWidth={1.5} />
      </button>

      {/* Items */}
      <div className="flex space-x-4 py-6 w-full justify-center overflow-hidden">
        {visibleItems.map((child, index) => (
          <div
            key={index}
            style={itemStyle}
            className=" shrink-0 bg-white shadow-lg rounded-xl p-4 cursor-pointer hover:shadow-2xl"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Right */}
      <button
        onClick={() => scroll("right")}
        disabled={currentIndex >= maxIndex}
        className="rounded-full shadow hover:bg-slate-100 disabled:opacity-40"
      >
        <CircleChevronRight size={arrowSize} strokeWidth={1.5} />
      </button>
    </div>
  );
}
