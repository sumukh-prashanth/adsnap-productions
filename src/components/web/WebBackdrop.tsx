import { cn } from "@/lib/utils/cn";
import { WebStrand, type WebStrandPosition } from "./WebStrand";

interface WebBackdropProps {
  theme?: "light" | "dark";
  intensity?: "subtle" | "medium";
  positions?: Exclude<WebStrandPosition, "horizontal-bridge">[];
  className?: string;
}

const POSITION_CLASSES: Record<
  Exclude<WebStrandPosition, "horizontal-bridge">,
  string
> = {
  "top-right": "top-0 right-0",
  "top-left": "top-0 left-0",
  "bottom-right": "bottom-0 right-0",
  "bottom-left": "bottom-0 left-0",
};

/**
 * Reusable section-level orange web texture backdrop.
 * Positioned at container corners so foreground typography remains unobstructed.
 */
export function WebBackdrop({
  theme = "light",
  intensity = "subtle",
  positions = ["top-right"],
  className,
}: WebBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {positions.map((pos) => (
        <div
          key={pos}
          className={cn(
            "absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96",
            POSITION_CLASSES[pos]
          )}
        >
          <WebStrand
            position={pos}
            theme={theme}
            intensity={intensity}
            className="w-full h-full"
          />
        </div>
      ))}
    </div>
  );
}
