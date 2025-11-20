interface DoodleFigureProps {
  onClick: () => void;
}

export default function DoodleFigure({ onClick }: DoodleFigureProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 hover:scale-105 transition-transform duration-300 cursor-pointer group"
      data-testid="button-doodle-figure"
      aria-label="Share your thoughts button"
    >
      <svg
        width="160"
        height="180"
        viewBox="0 0 160 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg animate-pulse"
        style={{ animationDuration: "3s" }}
      >
        <g className="group-hover:opacity-80 transition-opacity">
          {/* Head - abstract circular form */}
          <ellipse
            cx="80"
            cy="40"
            rx="25"
            ry="28"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="3 4"
            className="group-hover:stroke-primary transition-colors"
          />
          
          {/* Abstract swirls in head */}
          <path
            d="M 70 35 Q 75 30, 80 35 T 90 35"
            stroke="hsl(var(--foreground))"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            className="opacity-60"
          />
          <path
            d="M 75 45 Q 80 42, 85 45"
            stroke="hsl(var(--foreground))"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            className="opacity-60"
          />

          {/* Neck - flowing line */}
          <path
            d="M 80 68 Q 78 78, 80 88"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Body - organic shape */}
          <path
            d="M 55 90 Q 50 110, 55 130 Q 60 145, 70 155 Q 75 160, 80 160 Q 85 160, 90 155 Q 100 145, 105 130 Q 110 110, 105 90 Q 100 75, 80 85 Q 60 75, 55 90 Z"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="5 3"
          />

          {/* Left arm - flowing curve */}
          <path
            d="M 60 95 Q 40 100, 30 110 Q 25 115, 28 120"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx="28"
            cy="120"
            r="4"
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            fill="none"
          />

          {/* Right arm - flowing curve */}
          <path
            d="M 100 95 Q 120 100, 130 110 Q 135 115, 132 120"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx="132"
            cy="120"
            r="4"
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            fill="none"
          />

          {/* Decorative internal swirls */}
          <path
            d="M 70 105 Q 75 110, 80 105 Q 85 100, 90 105"
            stroke="hsl(var(--foreground))"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            className="opacity-50"
          />
          <circle
            cx="80"
            cy="125"
            r="8"
            stroke="hsl(var(--foreground))"
            strokeWidth="1.5"
            fill="none"
            className="opacity-40"
            strokeDasharray="2 3"
          />

          {/* Legs - abstract loops */}
          <path
            d="M 70 155 Q 65 170, 60 175"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="175"
            r="3"
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            fill="none"
          />

          <path
            d="M 90 155 Q 95 170, 100 175"
            stroke="hsl(var(--foreground))"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx="100"
            cy="175"
            r="3"
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            fill="none"
          />
        </g>

        {/* Glow effect on hover */}
        <ellipse
          cx="80"
          cy="100"
          rx="50"
          ry="70"
          fill="hsl(var(--primary))"
          className="opacity-0 group-hover:opacity-10 transition-opacity blur-xl"
        />
      </svg>
    </button>
  );
}
