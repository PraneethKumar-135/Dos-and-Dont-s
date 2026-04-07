"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { putAllImpression } from "@/services/internal/imperssionservice";

export default function PageImpressionLogger() {
  const pathname = usePathname(); // current page
  const lastLoggedPath = useRef(null);

  useEffect(() => {
    if (!pathname) return;

    // 1. Remove leading slash
    // 2. If homepage ("/"), convert to "home"
    const normalizedPath = pathname.replace(/^\/+/, "") || "home";
    if (lastLoggedPath.current === normalizedPath) return;
    // 3. Log the path to check what is being sent
    console.log("Sending page name to API:", normalizedPath);

    // 4. Send to API
    putAllImpression(normalizedPath).catch((error) => {
      console.error("Page impression error:", error);
    });

    lastLoggedPath.current = normalizedPath;
  }, [pathname]);

  return null;
}
