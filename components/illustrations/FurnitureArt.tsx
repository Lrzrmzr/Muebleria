type ArtProps = {
  base?: string;
  accent?: string;
  shadow?: string;
  className?: string;
};

const DEFAULTS = {
  base: "var(--clay)",
  accent: "var(--walnut)",
  shadow: "var(--walnut-dark)",
};

/** Ilustraciones planas propias (sin fotografía de stock) para cada categoría del catálogo. */
export function SofaArt({ base = DEFAULTS.base, accent = DEFAULTS.accent, shadow = DEFAULTS.shadow, className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none">
      <ellipse cx="100" cy="140" rx="82" ry="8" fill={shadow} opacity="0.15" />
      <rect x="8" y="58" width="24" height="66" rx="12" fill={accent} />
      <rect x="168" y="58" width="24" height="66" rx="12" fill={accent} />
      <rect x="22" y="46" width="156" height="52" rx="16" fill={base} />
      <rect x="30" y="80" width="68" height="40" rx="12" fill={accent} opacity="0.9" />
      <rect x="102" y="80" width="68" height="40" rx="12" fill={accent} opacity="0.9" />
      <rect x="24" y="118" width="10" height="16" rx="3" fill={shadow} />
      <rect x="166" y="118" width="10" height="16" rx="3" fill={shadow} />
      <rect x="60" y="118" width="10" height="16" rx="3" fill={shadow} />
      <rect x="130" y="118" width="10" height="16" rx="3" fill={shadow} />
    </svg>
  );
}

export function ArmchairArt({ base = DEFAULTS.base, accent = DEFAULTS.accent, shadow = DEFAULTS.shadow, className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none">
      <ellipse cx="100" cy="140" rx="60" ry="8" fill={shadow} opacity="0.15" />
      <rect x="46" y="40" width="108" height="58" rx="18" fill={base} />
      <rect x="34" y="60" width="20" height="60" rx="10" fill={accent} />
      <rect x="146" y="60" width="20" height="60" rx="10" fill={accent} />
      <rect x="52" y="86" width="96" height="42" rx="14" fill={accent} opacity="0.9" />
      <rect x="46" y="122" width="10" height="16" rx="3" fill={shadow} />
      <rect x="144" y="122" width="10" height="16" rx="3" fill={shadow} />
    </svg>
  );
}

export function DiningArt({ base = DEFAULTS.base, accent = DEFAULTS.accent, shadow = DEFAULTS.shadow, className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none">
      <ellipse cx="100" cy="140" rx="82" ry="8" fill={shadow} opacity="0.15" />
      {/* sillas */}
      <g opacity="0.85">
        <rect x="18" y="60" width="26" height="34" rx="6" fill={accent} />
        <rect x="22" y="92" width="18" height="30" rx="4" fill={shadow} />
        <rect x="156" y="60" width="26" height="34" rx="6" fill={accent} />
        <rect x="160" y="92" width="18" height="30" rx="4" fill={shadow} />
      </g>
      {/* mesa */}
      <rect x="34" y="76" width="132" height="16" rx="8" fill={base} />
      <rect x="42" y="92" width="8" height="34" rx="3" fill={shadow} />
      <rect x="150" y="92" width="8" height="34" rx="3" fill={shadow} />
      <ellipse cx="100" cy="70" rx="46" ry="6" fill={accent} opacity="0.6" />
    </svg>
  );
}

export function BedArt({ base = DEFAULTS.base, accent = DEFAULTS.accent, shadow = DEFAULTS.shadow, className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none">
      <ellipse cx="100" cy="140" rx="82" ry="8" fill={shadow} opacity="0.15" />
      <rect x="26" y="26" width="148" height="50" rx="14" fill={accent} />
      <rect x="16" y="70" width="168" height="34" rx="10" fill={base} />
      <rect x="30" y="52" width="34" height="26" rx="8" fill="white" opacity="0.85" />
      <rect x="70" y="52" width="34" height="26" rx="8" fill="white" opacity="0.7" />
      <rect x="16" y="96" width="168" height="26" rx="8" fill={shadow} opacity="0.35" />
      <rect x="22" y="118" width="10" height="14" rx="3" fill={shadow} />
      <rect x="168" y="118" width="10" height="14" rx="3" fill={shadow} />
    </svg>
  );
}

export function MattressArt({ base = DEFAULTS.base, accent = DEFAULTS.accent, shadow = DEFAULTS.shadow, className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none">
      <ellipse cx="100" cy="140" rx="82" ry="8" fill={shadow} opacity="0.15" />
      <rect x="20" y="96" width="160" height="24" rx="8" fill={shadow} opacity="0.5" />
      <rect x="20" y="70" width="160" height="30" rx="10" fill={accent} />
      <rect x="20" y="44" width="160" height="30" rx="10" fill={base} />
      <path
        d="M40 58 L54 58 L60 48 L70 68 L80 58 L160 58"
        stroke="white"
        strokeOpacity="0.7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const CATEGORY_ART = {
  salas: SofaArt,
  sillas: ArmchairArt,
  comedores: DiningArt,
  recamaras: BedArt,
  colchones: MattressArt,
} as const;

export type CategoryArtKey = keyof typeof CATEGORY_ART;
