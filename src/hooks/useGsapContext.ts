"use client";

import { useEffect, useRef, type DependencyList, type RefObject } from "react";
import { gsap, registerGSAP } from "@/lib/motion/gsap";

/**
 * Manages GSAP animation lifecycle inside React components using `gsap.context`.
 * Automatically reverts all animations and ScrollTriggers on unmount.
 */
export function useGsapContext<T extends HTMLElement = HTMLDivElement>(
  callback: (ctx: gsap.Context) => void,
  deps: DependencyList = []
): RefObject<T | null> {
  const scopeRef = useRef<T | null>(null);

  useEffect(() => {
    if (!scopeRef.current) return;
    registerGSAP();

    const ctx = gsap.context((self) => {
      callback(self);
    }, scopeRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
