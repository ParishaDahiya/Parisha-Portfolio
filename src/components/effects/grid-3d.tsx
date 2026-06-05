"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const GridScene = dynamic(() => import("./grid-scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
  ),
});

export function Grid3D() {
  return (
    <div className="absolute inset-0 opacity-30 pointer-events-none">
      <Suspense fallback={null}>
        <GridScene />
      </Suspense>
    </div>
  );
}
