"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";

const HeaderComponent = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const pathPlace = pathname?.startsWith("/place");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full fixed z-60 h-auto transition-all duration-300
        ${
          pathPlace
            ? "bg-white"
            : "bg-linear-to-r from-blue-50 via-white to-white"
        }
        ${
          isScrolled
            ? "border-b border-gray-300 shadow-lg"
            : "border-b-transparent"
        }
      `}
    >
      {/* Mobile */}
      <MobileHeader pathPlace={pathPlace} />

      {/* Desktop */}
      <DesktopHeader pathPlace={pathPlace} />
    </header>
  );
};

export default HeaderComponent;
