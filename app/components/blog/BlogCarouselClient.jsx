"use client";

import React, { useEffect, useState } from "react";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";

export default function BlogsClient({ children }) {
  const blogsArray = React.Children.toArray(children);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [blogsPerPage, setBlogsPerPage] = useState(3);

  // Responsive logic — unchanged
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setBlogsPerPage(1);
      else if (window.innerWidth < 1024) setBlogsPerPage(2);
      else setBlogsPerPage(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scroll = (direction) => {
    let newIndex = currentIndex;

    if (direction === "right") {
      newIndex = Math.min(
        currentIndex + blogsPerPage,
        Math.max(blogsArray.length - blogsPerPage, 0)
      );
    } else {
      newIndex = Math.max(currentIndex - blogsPerPage, 0);
    }

    setCurrentIndex(newIndex);
  };

  const visibleBlogs = blogsArray.slice(
    currentIndex,
    currentIndex + blogsPerPage
  );

  return (
    <div className="flex items-center justify-center gap-2 px-2 sm:px-6 md:px-10">
      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        disabled={currentIndex === 0}
        className="rounded-full shadow hover:bg-slate-100 disabled:opacity-40"
      >
        <CircleChevronLeft strokeWidth={1.5} size={34} />
      </button>

      {/* Cards — unchanged */}
      <div className="flex space-x-4 py-5 w-full justify-center overflow-hidden">
        {visibleBlogs}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        disabled={currentIndex + blogsPerPage >= blogsArray.length}
        className="rounded-full shadow hover:bg-slate-100 disabled:opacity-40"
      >
        <CircleChevronRight strokeWidth={1.5} size={34} />
      </button>
    </div>
  );
}
