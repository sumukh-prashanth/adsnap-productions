"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion/config";
import { cn } from "@/lib/utils/cn";

interface TeamMascotProps {
  /** Index (0–3) of the currently hovered or locked team card for subtle head-tracking. */
  activeCardIndex: number | null;
  /** Optional transparent-background character render asset to override the built-in mascot. */
  assetSrc?: string | null;
  className?: string;
}

const HEAD_TRACK_X = [-6, -3, 0, 3, 6] as const;
const HEAD_TRACK_ROTATE = [-5, -2.5, 0, 2.5, 5] as const;

/**
 * Central ADSNAP Character Mascot sitting on a black beanbag.
 * Built with independent articulated SVG/Motion layers on a transparent background
 * so it can also be swapped cleanly with an external 3D/transparent render via `assetSrc`.
 */
export function TeamMascot({
  activeCardIndex,
  assetSrc,
  className,
}: TeamMascotProps) {
  const reducedMotion = useReducedMotion();

  const targetHeadX =
    activeCardIndex !== null ? (HEAD_TRACK_X[activeCardIndex] ?? 0) : 0;
  const targetHeadRotate =
    activeCardIndex !== null ? (HEAD_TRACK_ROTATE[activeCardIndex] ?? 0) : 0;

  if (assetSrc) {
    return (
      <div
        className={cn(
          "relative mx-auto select-none pointer-events-none",
          className
        )}
      >
        {/* Ground contact shadow & warm orange rim reflection */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 -bottom-2 h-8 rounded-full blur-xl opacity-85"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(244,119,54,0.32) 65%, transparent 100%)",
          }}
        />
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, -4, 0],
                  scaleY: [1, 1.012, 1],
                  rotateZ: targetHeadRotate * 0.35,
                }
          }
          transition={{
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            scaleY: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: 0.45, ease: MOTION_EASE },
          }}
          style={{ transformOrigin: "50% 85%" }}
          className="relative z-10"
        >
          <Image
            src={assetSrc}
            alt="ADSNAP creative character wearing an orange hoodie on a black beanbag"
            width={420}
            height={440}
            sizes="(max-width: 768px) 280px, 380px"
            className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto select-none pointer-events-none",
        className
      )}
    >
      {/* Ground contact shadow & warm orange rim reflection */}
      <div
        className="absolute inset-x-8 bottom-2 h-8 rounded-full blur-xl opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(244,119,54,0.28) 65%, transparent 100%)",
        }}
      />

      <svg
        viewBox="0 0 420 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-auto w-full overflow-visible drop-shadow-[0_24px_40px_rgba(0,0,0,0.82)]"
      >
        <defs>
          {/* Beanbag 3D shading */}
          <radialGradient id="beanbagBody" cx="44%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#353538" />
            <stop offset="48%" stopColor="#1E1E21" />
            <stop offset="88%" stopColor="#111113" />
            <stop offset="100%" stopColor="#09090B" />
          </radialGradient>
          <linearGradient id="beanbagRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F47736" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F47736" stopOpacity="0.22" />
          </linearGradient>

          {/* ADSNAP Orange Hoodie 3D shading */}
          <linearGradient id="hoodieMain" x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FF9657" />
            <stop offset="45%" stopColor="#F47736" />
            <stop offset="100%" stopColor="#B84B14" />
          </linearGradient>
          <linearGradient id="hoodieShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C85319" />
            <stop offset="100%" stopColor="#7C2D08" />
          </linearGradient>

          {/* Skin & Hair */}
          <linearGradient id="skinTone" x1="25%" y1="10%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#F5C39E" />
            <stop offset="60%" stopColor="#DDA076" />
            <stop offset="100%" stopColor="#B97952" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#2B2420" />
            <stop offset="100%" stopColor="#110E0D" />
          </linearGradient>

          {/* Dark Trousers */}
          <linearGradient id="trouserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F2D2C" />
            <stop offset="55%" stopColor="#1B1A19" />
            <stop offset="100%" stopColor="#0E0E0F" />
          </linearGradient>

          {/* White Sneakers */}
          <linearGradient id="sneakerWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#EAE8E4" />
            <stop offset="100%" stopColor="#CFCBC4" />
          </linearGradient>
        </defs>

        {/* LAYER 1: LARGE BLACK BEANBAG */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  scaleY: [1, 0.985, 1],
                  scaleX: [1, 1.01, 1],
                }
          }
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "210px 370px" }}
        >
          {/* Main Beanbag Silhouette */}
          <path
            d="M68 290 C54 245, 76 196, 128 186 C165 178, 258 178, 294 188 C346 202, 368 248, 354 295 C342 336, 304 374, 210 376 C116 376, 80 335, 68 290 Z"
            fill="url(#beanbagBody)"
            stroke="url(#beanbagRim)"
            strokeWidth="1.75"
          />
          {/* Beanbag Seam & Creases */}
          <path
            d="M112 212 C96 244, 96 292, 118 338"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M312 214 C326 248, 326 294, 304 338"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M92 268 C142 292, 278 292, 330 266"
            stroke="rgba(0,0,0,0.55)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* ADSNAP 'A' Emblem on Beanbag Side */}
          <g transform="translate(106, 310) rotate(-10) scale(0.72)">
            <path
              d="M18 0 L34 30 L24 30 L18 17 L12 30 L2 30 Z"
              fill="#F47736"
            />
            <path d="M12 22 L24 22 L21 27 L15 27 Z" fill="#18181B" />
          </g>
        </motion.g>

        {/* LAYER 2: CHARACTER TORSO & HOODIE (Gentle Breathing & Sway) */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, -3.5, 0],
                  scaleY: [1, 1.014, 1],
                  rotateZ: targetHeadRotate * 0.2,
                }
          }
          transition={{
            y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
            scaleY: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: 0.55, ease: MOTION_EASE },
          }}
          style={{ transformOrigin: "210px 260px" }}
        >
          {/* Back Hood */}
          <path
            d="M164 132 C156 144, 152 162, 166 174 L254 174 C268 162, 264 142, 256 132 C240 120, 180 120, 164 132 Z"
            fill="url(#hoodieShadow)"
          />

          {/* Left Arm resting relaxed on beanbag */}
          <path
            d="M158 156 C132 166, 114 196, 118 228 C120 242, 134 248, 148 242 C160 236, 168 214, 174 192 Z"
            fill="url(#hoodieMain)"
          />
          {/* Left Hand */}
          <ellipse
            cx="126"
            cy="242"
            rx="14"
            ry="10"
            transform="rotate(-18 126 242)"
            fill="url(#skinTone)"
          />

          {/* Main Hoodie Torso */}
          <path
            d="M156 154 C150 176, 148 218, 156 250 C172 262, 248 262, 264 250 C272 218, 270 176, 264 154 C244 142, 176 142, 156 154 Z"
            fill="url(#hoodieMain)"
          />

          {/* Hoodie Kangaroo Pocket & Folds */}
          <path
            d="M174 214 L246 214 L252 244 C228 250, 192 250, 168 244 Z"
            fill="url(#hoodieShadow)"
            opacity="0.45"
          />
          <path
            d="M180 174 C196 186, 224 186, 240 174"
            stroke="#9D3B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Hoodie Collar & Drawstrings */}
          <path
            d="M176 146 C192 166, 228 166, 244 146"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
          <motion.g
            animate={
              reducedMotion
                ? undefined
                : { rotateZ: [-1.5, 1.5, -1.5] }
            }
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "210px 158px" }}
          >
            <path
              d="M198 158 C196 176, 194 190, 195 202"
              stroke="#FAF9F6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M222 158 C224 176, 226 190, 225 202"
              stroke="#FAF9F6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Crisp ADSNAP 'A' Emblem on Hoodie Chest */}
          <g transform="translate(226, 174) scale(0.68)">
            <path
              d="M18 0 L34 30 L24 30 L18 17 L12 30 L2 30 Z"
              fill="#FFFFFF"
            />
            <path d="M12 22 L24 22 L21 27 L15 27 Z" fill="#F47736" />
          </g>

          {/* Right Arm resting on knee/beanbag */}
          <path
            d="M262 156 C288 166, 306 196, 302 228 C300 242, 286 248, 272 242 C260 236, 252 214, 246 192 Z"
            fill="url(#hoodieMain)"
          />
          {/* Right Hand */}
          <ellipse
            cx="294"
            cy="242"
            rx="14"
            ry="10"
            transform="rotate(18 294 242)"
            fill="url(#skinTone)"
          />
        </motion.g>

        {/* LAYER 3: HEAD, HAIR & EXPRESSIVE FACE (Subtle Idle + Active Card Tracking + Blink) */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  x: targetHeadX,
                  y: [0, -3.5, 0],
                  rotateZ: targetHeadRotate,
                }
          }
          transition={{
            x: { duration: 0.45, ease: MOTION_EASE },
            rotateZ: { duration: 0.45, ease: MOTION_EASE },
            y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "210px 136px" }}
        >
          {/* Neck */}
          <rect
            x="197"
            y="124"
            width="26"
            height="28"
            rx="12"
            fill="url(#skinTone)"
          />

          {/* Ears */}
          <ellipse cx="171" cy="100" rx="7" ry="11" fill="#D4956B" />
          <ellipse cx="249" cy="100" rx="7" ry="11" fill="#D4956B" />

          {/* Head */}
          <path
            d="M174 86 C174 60, 246 60, 246 86 C246 116, 232 136, 210 136 C188 136, 174 116, 174 86 Z"
            fill="url(#skinTone)"
          />

          {/* Stylized Textured Curly/Wavy Hair */}
          <path
            d="M170 92 C164 66, 178 44, 208 42 C238 40, 254 62, 249 92 C244 78, 234 72, 222 74 C210 76, 198 68, 186 76 C178 80, 174 86, 170 92 Z"
            fill="url(#hairGrad)"
          />
          <path
            d="M184 54 C194 40, 224 38, 236 54"
            stroke="#3B312B"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Eyebrows */}
          <path
            d="M186 86 Q194 82 201 86"
            stroke="#221C19"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M219 86 Q226 82 234 86"
            stroke="#221C19"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Natural Blinking Eyes */}
          <motion.g
            animate={
              reducedMotion
                ? undefined
                : {
                    scaleY: [1, 1, 0.08, 1, 1],
                  }
            }
            transition={{
              duration: 4.6,
              times: [0, 0.92, 0.95, 0.98, 1],
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "210px 96px" }}
          >
            <ellipse cx="194" cy="96" rx="4.2" ry="4.6" fill="#181514" />
            <circle cx="195.5" cy="94.5" r="1.4" fill="#FFFFFF" />
            <ellipse cx="226" cy="96" rx="4.2" ry="4.6" fill="#181514" />
            <circle cx="227.5" cy="94.5" r="1.4" fill="#FFFFFF" />
          </motion.g>

          {/* Nose & Confident Friendly Smile */}
          <path
            d="M210 95 L208 107 Q210 110 214 108"
            stroke="#B6764E"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M198 117 Q210 125 222 117"
            stroke="#6C3B24"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M201 118 Q210 122 219 118"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
        </motion.g>

        {/* LAYER 4: DARK TROUSERS & RELAXED CROSSED LEGS + WHITE SNEAKERS */}
        <g>
          {/* Left Leg (Lower / Resting) */}
          <path
            d="M158 246 C142 268, 148 308, 174 328 L236 350 L250 326 L192 292 C186 276, 188 256, 194 246 Z"
            fill="url(#trouserGrad)"
          />
          {/* Right Leg (Crossed Over Relaxed) */}
          <path
            d="M258 246 C278 264, 278 292, 250 304 L182 318 L174 288 L230 274 C232 260, 232 250, 226 246 Z"
            fill="url(#trouserGrad)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* White Sneaker 1 (Crossed Top Foot - Left side) */}
          <g transform="translate(142, 286) rotate(-14)">
            <path
              d="M6 22 C8 8, 28 4, 48 12 L62 22 C66 26, 64 34, 54 34 L10 34 C4 34, 4 26, 6 22 Z"
              fill="url(#sneakerWhite)"
            />
            <rect
              x="4"
              y="30"
              width="60"
              height="6"
              rx="3"
              fill="#DFDCD6"
            />
            <path
              d="M28 12 L38 16 M24 16 L34 20"
              stroke="#B8B3AA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* White Sneaker 2 (Resting Ground Foot - Right side) */}
          <g transform="translate(226, 326) rotate(8)">
            <path
              d="M6 22 C8 8, 28 4, 48 12 L64 22 C68 26, 66 34, 56 34 L10 34 C4 34, 4 26, 6 22 Z"
              fill="url(#sneakerWhite)"
            />
            <rect
              x="4"
              y="30"
              width="62"
              height="6"
              rx="3"
              fill="#DFDCD6"
            />
            <path
              d="M28 12 L38 16 M24 16 L34 20"
              stroke="#B8B3AA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
