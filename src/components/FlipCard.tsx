import { ReactNode } from "react";

interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  direction?: "horizontal" | "vertical";
  className?: string;
}

export default function FlipCard({
  front,
  back,
  direction = "horizontal",
  className = "",
}: FlipCardProps) {
  const flipClass = direction === "horizontal" ? "flip-y" : "flip-x";
  const backRotate =
    direction === "horizontal" ? "rotate-y-180" : "rotate-x-180";

  return (
    <div className={`group perspective-1500 ${className}`}>
      <div
        className={`relative h-full w-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${flipClass}`}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden">{front}</div>
        {/* Back */}
        <div
          className={`absolute inset-0 backface-hidden ${backRotate}`}
        >
          {back}
        </div>
      </div>
    </div>
  );
}
