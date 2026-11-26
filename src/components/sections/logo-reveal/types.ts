export type RevealPhase =
  | "entrance"
  | "web-formation"
  | "character-swing"
  | "landing"
  | "final"
  | "complete";

export interface LogoRevealProps {
  /**
   * Optional callback fired when the sequence finishes or is skipped.
   */
  onComplete?: () => void;
}
