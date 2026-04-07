import React from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

function ExploreButton() {
  return (
    <Link
      href="/"
      className="bg-white text-blue-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 hover:scale-105 shadow-lg inline-flex items-center gap-2"
    >
      Explore
      <ChevronRight className="w-5 h-5" />
    </Link>
  );
}

export default ExploreButton;
