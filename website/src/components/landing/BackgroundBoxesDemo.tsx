"use client";

import React from "react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";

export default function BackgroundBoxesDemo() {
  return (
    <div className="h-96 relative w-full overflow-hidden bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center rounded-lg">
      <div className="absolute inset-0 w-full h-full bg-slate-50 dark:bg-slate-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
      <Boxes />
      <h1 className={cn("md:text-5xl text-2xl font-bold text-slate-900 dark:text-white relative z-20")}>
        Welcome to Aerodrome
      </h1>
      <p className="text-center mt-4 text-lg text-neutral-600 dark:text-neutral-300 relative z-20 max-w-2xl px-4">
        Decentralized governance and voting analytics for the Base ecosystem
      </p>
    </div>
  );
}
