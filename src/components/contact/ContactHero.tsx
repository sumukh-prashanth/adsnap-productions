import { Text } from "@/components/ui/Typography";

/**
 * Centered Contact Hero Content positioned in the upper-middle portion of the dark frame.
 */
export function ContactHero() {
  return (
    <div className="relative z-20 mx-auto max-w-2xl px-4 text-center space-y-5">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#F47736]/35 bg-[#1A1613] px-4 py-1.5">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F47736]" />
        <Text variant="caption-4" as="span" className="tracking-wide text-white/90">
          GET IN TOUCH WITH ADSNAP
        </Text>
      </div>

      <h1 className="text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
        Let&apos;s Create Something
        <br />
        <span className="text-[#F47736]">Extraordinary</span>
      </h1>

      <p className="body-3 mx-auto max-w-xl text-[#A0A0A0] [text-wrap:pretty]">
        Have a project in mind? Reach out to us directly through your preferred
        channel. We&apos;re just a click away.
      </p>
    </div>
  );
}
