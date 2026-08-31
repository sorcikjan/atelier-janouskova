interface LogoProps {
  size: number;
  variant?: "light" | "dark";
  className?: string;
}

// Kroužek s italickým monogramem "rj" a hořčicovou tečkou — dle Design Tokens v handoffu.
export function Logo({ size, variant = "light", className }: LogoProps) {
  const isDark = variant === "dark";
  const ringColor = isDark ? "rgba(245,240,230,.6)" : "var(--color-primary)";
  const textColor = isDark ? "#F5F0E6" : "var(--color-primary)";
  const fontSize = size * 0.52;
  const dotSize = size * 0.2;
  const dotCx = size - dotSize * 0.04 - dotSize / 2;
  const dotCy = dotSize * 0.08 + dotSize / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label="Ateliér Janoušková"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 0.75}
        fill="none"
        stroke={ringColor}
        strokeWidth={1.5}
      />
      <text
        x="50%"
        y="53%"
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize }}
        fill={textColor}
      >
        rj
      </text>
      <circle cx={dotCx} cy={dotCy} r={dotSize / 2} fill="#C08A2E" />
    </svg>
  );
}
