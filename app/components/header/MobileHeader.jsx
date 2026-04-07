import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

import NavLinks from "./NavLinks";
import SearchInputBox from "../SearchBox";
import SignUpPage from "../sign/SignUpPage";

const MobileHeader = ({ pathPlace }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* Top Row */}
      <div className="flex items-center h-[10vh] justify-between lg:hidden pb-3 pt-4 cursor-pointer px-4">
        {/* Burger Icon */}
        <Menu
          strokeWidth={2}
          onClick={() => setMenuOpen(true)}
          size={28}
          className="text-blue-600"
        />

        {/* Logo */}
        <div
          className="flex items-center gap-2"
          onClick={() => router.push("/")}
        >
          <Image
            src="/assets/DND.png"
            alt="DOD"
            width={40}
            height={40}
            className="logo_dod"
            priority
          />
          <div className="flex flex-col">
            <p className="text-base font-bold text-blue-600">
              Dos and Don&apos;ts
            </p>
            <p className="text-[12px] font-normal">Do it the right way!</p>
          </div>
        </div>

        {/* User Icon */}
        <div className="flex items-center gap-10 text-blue-600">
          <SignUpPage />
        </div>
      </div>

      {/* Search Box (Mobile only) */}
      {pathPlace && (
        <div className="lg:hidden ml-1 pb-2">
          <SearchInputBox />
        </div>
      )}

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-3/4 max-w-xs bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <p className="text-lg font-bold text-blue-600">Menu</p>
          <X
            size={20}
            strokeWidth={2.75}
            onClick={() => setMenuOpen(false)}
            className="cursor-pointer"
          />
        </div>

        {/* Nav Links */}
        <div className="flex flex-col space-y-4">
          <NavLinks direction="column" setMenuOpen={setMenuOpen} />
        </div>
      </div>
    </>
  );
};

export default MobileHeader;
