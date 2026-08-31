interface PhotoPlaceholderProps {
  popis: string;
  className?: string;
  rotate?: number;
  gradientIndex?: number;
}

const GRADIENTS = [
  "linear-gradient(135deg, #21406B 0%, #C08A2E 100%)",
  "linear-gradient(135deg, #152230 0%, #21406B 100%)",
  "linear-gradient(135deg, #8A6118 0%, #21406B 100%)",
  "linear-gradient(135deg, #21406B 0%, #152230 60%, #C08A2E 100%)",
];

// PLACEHOLDER: nahradit reálným <img>/next/image ve stejném poměru stran
// a rádiusu, jakmile klientka dodá fotky (viz README sekce "Assets").
export function PhotoPlaceholder({
  popis,
  className,
  rotate,
  gradientIndex = 0,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center text-center p-4 text-white/85 text-xs font-sans ${className ?? ""}`}
      style={{
        background: GRADIENTS[gradientIndex % GRADIENTS.length],
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
      }}
    >
      [FOTO — {popis}]
    </div>
  );
}
