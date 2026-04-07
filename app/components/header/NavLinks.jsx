"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Dot } from "lucide-react"; // Add this import for the icon

const navLinks = ["Home", "Blogs", "What's New", "About"];

const NavLinks = ({ direction = "row", setMenuOpen }) => {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const aboutRef = useRef(null);
  const blogsRef = useRef(null);
  const homeRef = useRef(null);
  const whatsNewRef = useRef(null);

  // Detect Mobile
  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth <= 768);
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  const getRef = (item) => {
    if (item === "Blogs") return blogsRef;
    if (item === "About") return aboutRef;
    if (item === "Home") return homeRef;
    if (item === "What's New") return whatsNewRef;
    return null;
  };

  const handleClick = (item) => {
    const routes = {
      Blogs: "/blog",
      Home: "/",
      About: "/about",
    };

    // "What's New" dropdown logic
    if (item === "What's New") {
      setOpenDropdown(openDropdown === item ? null : item);
      setOpenSubDropdown(null);
      return;
    }

    if (routes[item]) {
      if (setMenuOpen) setMenuOpen(false);
      setOpenDropdown(null);
      setOpenSubDropdown(null);
      router.push(routes[item]);
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!openDropdown) return;
      const ref = getRef(openDropdown);
      if (!ref || !ref.current) return;
      if (!ref.current.contains(e.target)) {
        setOpenDropdown(null);
        setOpenSubDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [openDropdown]);

  return (
    <div
      className={`relative flex text-lg ${
        direction === "column"
          ? "flex-col space-y-2 items-start py-3 px-2 w-full"
          : "p-8 mr-10"
      }`}
    >
      {navLinks.map((item, index) => {
        const ref = getRef(item);
        return (
          <div key={index} className="w-full relative" ref={ref}>
            <div
              className="flex items-center justify-between cursor-pointer px-6 py-2 max-md:rounded-lg rounded-full text-blue-600 hover:bg-blue-200 transition"
              onClick={() => handleClick(item)}
            >
              <span className="flex items-center gap-2 whitespace-nowrap">
                {item}
              </span>
            </div>

            {/* What's New Dropdown */}
            {item === "What's New" && openDropdown === item && (
              <div className="absolute top-full left-12 mt-3 w-80 rounded-md bg-white shadow-2xl p-4 z-50">
                {/* Arrow at top-left */}
                <div className="absolute -top-2 left-4 w-4 h-4 bg-white rotate-45 z-50" />

                {/* Travel */}
                {/* Travel (hover) */}
                <div
                  className="relative"
                  onMouseEnter={() => setOpenSubDropdown("travel")}
                  onMouseLeave={() => setOpenSubDropdown(null)}
                >
                  <div className="p-2 text-blue-500 hover:bg-gray-100 cursor-pointer font-medium flex items-center justify-between w-full">
                    <span>Travel</span>
                    <ChevronDown size={16} />
                  </div>

                  {openSubDropdown === "travel" && (
                    <div
                      className="ml-4 mb-2 px-3 py-2  rounded-md cursor-pointer text-blue-500 hover:text-blue-600 flex items-center gap-2"
                      onClick={() => {
                        setOpenDropdown(null);
                        setOpenSubDropdown(null);
                        if (setMenuOpen) setMenuOpen(false);
                        router.push("/airbnb/faodail");
                      }}
                    >
                      <Dot />
                      <span className="text-[16px] leading-none whitespace-nowrap">
                        Faodail BnB
                      </span>
                    </div>
                  )}
                </div>

                {/* Events */}
                {/* Events (hover) */}
                <div
                  className="relative"
                  onMouseEnter={() => setOpenSubDropdown("events")}
                  onMouseLeave={() => setOpenSubDropdown(null)}
                >
                  <div className="p-2 text-blue-500  hover:bg-gray-100 cursor-pointer font-medium flex items-center justify-between w-full">
                    <span>Events</span>
                    <ChevronDown size={16} />
                  </div>

                  {openSubDropdown === "events" && (
                    <div
                      className="ml-4 mb-2 p-2 rounded-md cursor-pointer text-blue-500 hover:text-blue-600 flex items-center gap-2"
                      onClick={() => {
                        setOpenDropdown(null);
                        setOpenSubDropdown(null);
                        if (setMenuOpen) setMenuOpen(false);
                        router.push("/marathon/pangongfrozenlake");
                      }}
                    >
                      <Dot />
                      <span className="text-[16px] leading-none whitespace-nowrap">
                        Pangong Frozen Lake Marathon
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default NavLinks;
