"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

/**
 * Central 3D isometric glowing cube platform with open illuminated top cavity,
 * golden-orange core glow, and official ADSNAP logo on the front face.
 */
export function ContactPlatform3D() {
  return (
    <div
      className="relative mx-auto flex h-56 w-72 items-center justify-center sm:h-64 sm:w-80 select-none"
      style={{ perspective: "1100px" }}
    >
      {/* Floor base shadow & orange underglow */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 h-14 w-64 rounded-full blur-xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(244, 119, 54, 0.55) 0%, rgba(0, 0, 0, 0.9) 72%)",
        }}
      />

      {/* 3D Isometric Cube */}
      <div
        className="relative h-36 w-36 sm:h-40 sm:w-40"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(-24deg) rotateY(-40deg)",
        }}
      >
        {/* Top Open Illuminated Cavity */}
        <div
          className="absolute inset-0 border border-[#F47736]/80"
          style={{
            transform: "rotateX(90deg) translateZ(72px)",
            background:
              "radial-gradient(circle at center, #FFF6E5 0%, #FFB067 28%, #F47736 62%, #2B1306 100%)",
            boxShadow:
              "0 0 42px rgba(244, 119, 54, 0.75), inset 0 0 24px rgba(255, 240, 210, 0.9)",
          }}
        />

        {/* Left Side Face */}
        <div
          className="absolute inset-0 border border-[#F47736]/30"
          style={{
            transform: "rotateY(0deg) translateZ(72px)",
            background:
              "linear-gradient(180deg, rgba(46,24,12,0.98) 0%, rgba(17,17,17,0.98) 70%, rgba(10,10,10,1) 100%)",
          }}
        >
          {/* Subtle top edge highlight */}
          <div className="h-1 w-full bg-gradient-to-r from-[#F47736]/60 via-[#FFB067]/80 to-[#F47736]/30" />
        </div>

        {/* Front / Right Branded Face (ADSNAP Logo) */}
        <div
          className="absolute inset-0 flex items-center justify-center border border-[#F47736]/40 p-4"
          style={{
            transform: "rotateY(90deg) translateZ(72px)",
            background:
              "linear-gradient(180deg, rgba(36,20,11,0.98) 0%, rgba(14,14,14,0.99) 75%, rgba(8,8,8,1) 100%)",
          }}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F47736]/80 via-[#FFD3A6] to-[#F47736]/50" />
          <Image
            src={SITE_CONFIG.logoPath}
            alt="ADSNAP PRODUCTIONS"
            width={1024}
            height={309}
            className="h-auto w-28 object-contain opacity-95"
          />
        </div>

        {/* Back Faces for solid 3D volume */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0D0B0A] border border-white/5"
          style={{ transform: "rotateY(180deg) translateZ(72px)" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0D0B0A] border border-white/5"
          style={{ transform: "rotateY(-90deg) translateZ(72px)" }}
        />
      </div>
    </div>
  );
}
