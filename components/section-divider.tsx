const variants = {
  "hero-rhema":
    "from-section-light via-white to-rhema-soft [--accent:var(--rhema)]",
  "rhema-mult":
    "from-rhema-soft via-white to-mult-soft [--accent:var(--mult)]",
  "mult-gescon":
    "from-mult-soft via-white to-gescon-soft [--accent:var(--gescon)]",
  "gescon-contact":
    "from-gescon-soft via-section-soft to-section-dark [--accent:var(--gescon)]",
} as const

export type SectionDividerVariant = keyof typeof variants

export function SectionDivider({ variant }: { variant: SectionDividerVariant }) {
  return (
    <div
      className="relative h-0 w-full"
      aria-hidden
    >
      <div className={`pointer-events-none absolute inset-x-0 -top-8 h-16 bg-gradient-to-b sm:-top-10 sm:h-20 ${variants[variant]}`} />
      <div
        className="pointer-events-none absolute left-[12%] right-[12%] top-0 h-px -translate-y-8 bg-gradient-to-r from-transparent to-transparent sm:-translate-y-10"
        style={{
          backgroundImage: `linear-gradient(90deg, transparent, color-mix(in oklab, var(--accent) 35%, transparent), transparent)`,
        }}
      />
    </div>
  )
}
