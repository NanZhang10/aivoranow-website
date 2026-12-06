/**
 * Simple cartoon kid avatar, drawn in SVG so no real photos of the kids
 * are published. Tweak colors / hair style per kid.
 */
type Props = {
  bg: string;
  skin: string;
  hair: string;
  hairStyle: "short" | "spiky";
  accessory?: "goggles" | "star";
  className?: string;
};

export function KidAvatar({ bg, skin, hair, hairStyle, accessory, className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-hidden="true">
      <circle cx="60" cy="60" r="60" fill={bg} />
      {/* shirt */}
      <path d="M22 120c4-22 20-32 38-32s34 10 38 32z" fill="#ffffff" opacity="0.9" />
      {/* neck + head */}
      <rect x="53" y="78" width="14" height="12" rx="5" fill={skin} />
      <circle cx="60" cy="56" r="27" fill={skin} />
      {/* hair */}
      {hairStyle === "short" ? (
        <path
          d="M33 54c0-17 12-28 27-28s27 10 27 26c-6-6-14-9-22-9-8 0-11 4-19 4-6 0-10 3-13 7z"
          fill={hair}
        />
      ) : (
        <path
          d="M33 54l-2-12 9 4 2-13 9 8 6-12 7 11 9-8 1 13 10-3-4 13c-6-6-14-9-22-9-8 0-11 4-19 4-6 0-10 3-13 7z"
          fill={hair}
        />
      )}
      {/* cheeks */}
      <circle cx="44" cy="64" r="4.5" fill="#ff8f8f" opacity="0.45" />
      <circle cx="76" cy="64" r="4.5" fill="#ff8f8f" opacity="0.45" />
      {/* eyes */}
      <circle cx="50" cy="57" r="3" fill="#2b2b2b" />
      <circle cx="70" cy="57" r="3" fill="#2b2b2b" />
      <circle cx="51" cy="56" r="1" fill="#fff" />
      <circle cx="71" cy="56" r="1" fill="#fff" />
      {/* smile */}
      <path d="M52 67c4 5 12 5 16 0" stroke="#2b2b2b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {accessory === "goggles" && (
        <g>
          <rect x="36" y="34" width="48" height="5" rx="2.5" fill="#5e5ce6" />
          <circle cx="48" cy="37" r="7" fill="#bfe3ff" stroke="#5e5ce6" strokeWidth="3" />
          <circle cx="72" cy="37" r="7" fill="#bfe3ff" stroke="#5e5ce6" strokeWidth="3" />
        </g>
      )}
      {accessory === "star" && (
        <path
          d="M84 30l3 6 6.5 1-4.7 4.5 1.1 6.5-5.9-3.1-5.9 3.1 1.1-6.5L74.5 37l6.5-1z"
          fill="#ffcc00"
          stroke="#f5a400"
          strokeWidth="1"
        />
      )}
    </svg>
  );
}
