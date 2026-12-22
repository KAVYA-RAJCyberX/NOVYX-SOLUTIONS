import { useId } from "react";

interface NovyxLogoProps {
  /** Show wordmark next to symbol */
  withWordmark?: boolean;
  /** Show tagline under wordmark */
  withTagline?: boolean;
  /** Light text for dark navy backgrounds */
  reversed?: boolean;
  /** Size of the symbol mark in px */
  size?: number;
  className?: string;
}

/**
 * NOVYX forward-arrow N logomark and optional wordmark lockup.
 */
export function NovyxLogo({
  withWordmark = true,
  withTagline = false,
  reversed = true,
  size = 36,
  className = "",
}: NovyxLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `novyx-grad-${uid}`;
  const gradFold = `novyx-fold-${uid}`;

  return (
    <span
      className={`novyx-logo ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: Math.max(10, Math.round(size * 0.3)),
      }}
    >
      <svg
        width={size}
        height={Math.round(size * 0.85)}
        viewBox="0 0 120 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="novyx-symbol-svg"
      >
        <defs>
          <linearGradient
            id={gradMain}
            x1="4"
            y1="90"
            x2="116"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="52%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient
            id={gradFold}
            x1="56"
            y1="4"
            x2="116"
            y2="98"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#C026D3" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        {/* Left N pillar + diagonal */}
        <path
          className="novyx-mark-part"
          d="M6 6H27L58 58V40H74V96H53L22 44V96H6V6Z"
          fill={`url(#${gradMain})`}
        />
        {/* Forward arrow / right fold */}
        <path
          className="novyx-mark-part"
          d="M58 6H78L114 51L78 96H58L94 51L58 6Z"
          fill={`url(#${gradFold})`}
        />
      </svg>

      {withWordmark && (
        <span
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: Math.max(18, Math.round(size * 0.56)),
              letterSpacing: "0.06em",
              color: reversed ? "var(--novyx-white)" : "var(--novyx-navy)",
            }}
          >
            NOVYX
          </span>
          {withTagline && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: Math.max(9, Math.round(size * 0.22)),
                letterSpacing: "0.14em",
                marginTop: 3,
                color: reversed ? "#c4b5fd" : "var(--novyx-muted)",
              }}
            >
              KNOW WHAT&apos;S NEXT
            </span>
          )}
        </span>
      )}
    </span>
  );
}
