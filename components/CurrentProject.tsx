"use client";

import { useEffect } from "react";
import { carousel } from "@/lib/motion";

/** Remembers which case study was open, so the homepage carousel comes back on it. */
export default function CurrentProject({ index }: { index: number }) {
  useEffect(() => {
    carousel.at = index;
  }, [index]);
  return null;
}
