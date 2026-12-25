"use client";

import { useLayoutEffect } from "react";
import { pageArrived } from "@/lib/transition";

/** Tells a running card-to-page transition that the new page is ready. */
export default function PageArrived() {
  useLayoutEffect(pageArrived, []);
  return null;
}
