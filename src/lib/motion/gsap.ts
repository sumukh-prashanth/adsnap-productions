import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

/**
 * Safely registers GSAP plugins on the client side.
 */
export function registerGSAP(): void {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

/**
 * Checks user reduced motion preference safely on the client.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface ScrollRevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

/**
 * Attaches a one-shot GSAP ScrollTrigger reveal animation to an element.
 * Respects prefers-reduced-motion by using an opacity-only fade.
 */
export function animateScrollReveal(
  target: gsap.TweenTarget,
  triggerEl: Element,
  options: ScrollRevealOptions = {}
): gsap.core.Tween {
  registerGSAP();

  const reduced = prefersReducedMotion();
  const {
    y = 32,
    duration = 0.7,
    delay = 0,
    start = "top 85%",
  } = options;

  return gsap.fromTo(
    target,
    reduced ? { opacity: 0 } : { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration: reduced ? 0.3 : duration,
      delay,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: triggerEl,
        start,
        once: true,
      },
    }
  );
}

export { gsap, ScrollTrigger };
