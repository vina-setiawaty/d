import { useEffect, useState } from "react";
import Star from "./Star";
import type { Quote } from "@shared/schema";

interface StarfieldProps {
  quotes: Quote[];
}

interface StarPosition {
  quote: Quote;
  top: number;
  left: number;
}

export default function Starfield({ quotes }: StarfieldProps) {
  const [starPositions, setStarPositions] = useState<StarPosition[]>([]);

  useEffect(() => {
    const generatePositions = () => {
      const positions: StarPosition[] = [];
      const minDistance = 12;

      const isValidPosition = (x: number, y: number) => {
        return positions.every((pos) => {
          const distance = Math.sqrt(
            Math.pow(pos.left - x, 2) + Math.pow(pos.top - y, 2),
          );
          return distance >= minDistance;
        });
      };

      quotes.forEach((quote) => {
        let attempts = 0;
        let placed = false;

        while (!placed && attempts < 50) {
          const top = Math.random() * 70 + 5;
          const left = Math.random() * 90 + 5;

          if (isValidPosition(left, top)) {
            positions.push({ quote, top, left });
            placed = true;
          }
          attempts++;
        }
      });

      setStarPositions(positions);
    };

    generatePositions();
  }, [quotes]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {starPositions.map((position) => (
        <Star
          key={position.quote.id}
          quote={position.quote}
          style={{
            top: `${position.top}%`,
            left: `${position.left}%`,
          }}
        />
      ))}
    </div>
  );
}
