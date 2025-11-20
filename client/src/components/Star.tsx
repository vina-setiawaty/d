import { useEffect, useId, useRef, useState } from "react";
import type { Quote } from "@shared/schema";

interface StarProps {
  quote: Quote;
  style: React.CSSProperties;
}

export default function Star({ quote, style }: StarProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ left: 0, top: 0 });

  // Per-star randomised appearance config
  const [starConfig] = useState(() => {
    const points = Math.floor(Math.random() * 6) + 4; // 4–9 points
    const scale = 0.8 + Math.random() * 0.8; // 0.8–1.6x
    const animationDuration = 1.8 + Math.random() * 2.2; // ~1.8–4s
    const blur = 0.6 + Math.random() * 1.2; // edge blur
    return { points, scale, animationDuration, blur };
  });

  const filterId = useId();

  // Refs for bounding box calculation
  const starRef = useRef<HTMLButtonElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const tooltipWidth = 320; // px – keeps quotes visually similar in width
    const padding = 16; // px from viewport edges

    const centerX = rect.left + rect.width / 2;
    let left = centerX - tooltipWidth / 2;

    // Clamp so tooltip never goes off-screen horizontally
    if (left < padding) {
      left = padding;
    } else if (left + tooltipWidth + padding > window.innerWidth) {
      left = window.innerWidth - tooltipWidth - padding;
    }

    setTooltipPosition({
      left,
      top: rect.top,
    });

    setShowTooltip(true);
  };

  const handleClick = () => {
    setShowTooltip((prev) => !prev);
  };

  // Generate star path (4–9 points)
  const generateStarPath = (
    points: number,
    outerRadius: number,
    innerRadius: number,
    cx: number,
    cy: number,
  ) => {
    const step = Math.PI / points;
    let d = "";

    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = i * step - Math.PI / 2; // start at top
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      d += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    }

    return d + " Z";
  };

  const starPath = generateStarPath(
    starConfig.points,
    10, // outer radius
    4.5, // inner radius
    12,
    12,
  );

  // Close tooltip only when mouse leaves the combined bounding box of star + tooltip
  useEffect(() => {
    if (!showTooltip) return;

    const handleMouseMove = (e: MouseEvent) => {
      const starEl = starRef.current;
      const tooltipEl = tooltipRef.current;

      if (!starEl && !tooltipEl) return;

      let minLeft = Infinity;
      let maxRight = -Infinity;
      let minTop = Infinity;
      let maxBottom = -Infinity;

      if (starEl) {
        const r = starEl.getBoundingClientRect();
        minLeft = Math.min(minLeft, r.left);
        maxRight = Math.max(maxRight, r.right);
        minTop = Math.min(minTop, r.top);
        maxBottom = Math.max(maxBottom, r.bottom);
      }

      if (tooltipEl) {
        const r = tooltipEl.getBoundingClientRect();
        minLeft = Math.min(minLeft, r.left);
        maxRight = Math.max(maxRight, r.right);
        minTop = Math.min(minTop, r.top);
        maxBottom = Math.max(maxBottom, r.bottom);
      }

      const { clientX, clientY } = e;

      const insideBoundingBox =
        clientX >= minLeft &&
        clientX <= maxRight &&
        clientY >= minTop &&
        clientY <= maxBottom;

      if (!insideBoundingBox) {
        setShowTooltip(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [showTooltip]);

  return (
    <>
      <button
        ref={starRef}
        className="absolute cursor-pointer group"
        style={style}
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        data-testid={`star-${quote.id}`}
        aria-label="Quote star"
      >
        <div
          className="relative animate-pulse"
          style={{
            width: "0.75rem",
            height: "0.75rem",
            transform: `scale(${starConfig.scale})`,
            animationDuration: `${starConfig.animationDuration}s`,
          }}
        >
          {/* Star shape using SVG with edge blur */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              className="group-hover:scale-150 transition-transform duration-300"
            >
              <defs>
                <filter
                  id={`${filterId}-star-blur`}
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feGaussianBlur
                    in="SourceGraphic"
                    stdDeviation={starConfig.blur}
                    result="blur"
                  />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d={starPath}
                fill="hsl(var(--foreground))"
                filter={`url(#${filterId}-star-blur)`}
                className="opacity-70 group-hover:opacity-100"
              />
            </svg>
          </div>

          {/* Outer glow */}
          <div className="absolute inset-0 bg-foreground/30 rounded-full blur-sm group-hover:blur-md" />
        </div>
      </button>

      {showTooltip && (
        <div
          ref={tooltipRef}
          className="fixed z-50 animate-in fade-in duration-200 pointer-events-auto"
          style={{
            left: tooltipPosition.left,
            top: tooltipPosition.top - 16,
            transform: "translateY(-100%)", // only vertical shift now
          }}
        >
          <div className="bg-card/95 backdrop-blur-md border border-card-border rounded-lg p-6 w-80 shadow-xl">
            {/* w-80 (≈320px) keeps all quotes visually similar in width */}
            <p className="font-serif text-base leading-relaxed text-card-foreground">
              "{quote.text}"
            </p>
            {quote.author && (
              <p className="mt-2 text-sm italic text-muted-foreground">
                — {quote.author}
              </p>
            )}
            {quote.source && (
              <div className="mt-2">
                <span className="inline-block px-2 py-1 text-xs rounded-full bg-muted/50 text-muted-foreground">
                  {quote.source}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
