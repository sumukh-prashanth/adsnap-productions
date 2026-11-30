export interface TeamMemberProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  shortBio?: string;
  skills?: string[];
  /** Default portrait (black hoodie). */
  portraitDefault?: string | null;
  /** Hover/selected portrait (matching orange hoodie of the same person). */
  portraitActive?: string | null;
  /** Optional single portrait fallback if only one image is supplied. */
  portrait?: string | null;
  github?: string | null;
  linkedin?: string | null;
  instagram?: string | null;
  isRolePlaceholder?: boolean;
}

export const TEAM_SECTION_CONFIG = {
  id: "team",
  eyebrow: "OUR TEAM",
  headingPrefix: "The People Behind",
  headingHighlight: "ADSNAP",
  supportingText:
    "A passionate team of creators, developers and problem-solvers, turning ideas into impactful digital experiences.",
  leftTaglineTop: "WE DON'T JUST",
  leftTaglineBottom: "BUILD BRANDS,",
  rightTaglineTop: "WE GROW",
  rightTaglineBottom: "THEM.",
  mascotAssetPath: "/images/brand/adsnap-team-mascot.png" as string | null,
} as const;

/**
 * ADSNAP PRODUCTIONS Team Members — exact order and names.
 * Supply `portraitDefault` (black hoodie) and `portraitActive` (orange hoodie)
 * in `public/images/team/` to enable the two-state portrait crossfade.
 */
export const TEAM_PROFILES: TeamMemberProfile[] = [
  {
    id: "sumukh-prashanth",
    index: "01",
    name: "Sumukh Prashanth",
    role: "Founder & Head of Sales and Marketing",
    shortBio: undefined,
    skills: undefined,
    portraitDefault: null,
    portraitActive: null,
    portrait: "/images/team/sumukh.png",
    github: null,
    linkedin: null,
    instagram: null,
  },
  {
    id: "pranav",
    index: "02",
    name: "Pranav",
    role: "Head of Design",
    shortBio: undefined,
    skills: undefined,
    portraitDefault: null,
    portraitActive: null,
    portrait: null,
    github: null,
    linkedin: null,
    instagram: null,
  },
  {
    id: "kundan-dr",
    index: "03",
    name: "Kundan DR",
    role: "Role to be updated",
    isRolePlaceholder: true,
    shortBio: undefined,
    skills: undefined,
    portraitDefault: null,
    portraitActive: null,
    portrait: "/images/team/kundan.png",
    github: null,
    linkedin: null,
    instagram: null,
  },
  {
    id: "mokshith",
    index: "04",
    name: "Mokshith",
    role: "Role to be updated",
    isRolePlaceholder: true,
    shortBio: undefined,
    skills: undefined,
    portraitDefault: null,
    portraitActive: null,
    portrait: null,
    github: null,
    linkedin: null,
    instagram: null,
  },
  {
    id: "jeevan-kumar-p",
    index: "05",
    name: "JEEVAN KUMAR P",
    role: "Role to be updated",
    isRolePlaceholder: true,
    shortBio: undefined,
    skills: undefined,
    portraitDefault: null,
    portraitActive: null,
    portrait: "/images/team/jeevan.png",
    github: null,
    linkedin: null,
    instagram: null,
  },
];
