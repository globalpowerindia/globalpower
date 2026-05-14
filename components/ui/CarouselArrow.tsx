"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function CarouselArrow({
  dir,
  onClick,
  className = "",
}: {
  dir: "left" | "right";
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "Scroll left" : "Scroll right"}
      className={`absolute top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:shadow-lg hover:scale-105 active:scale-95 ${
        dir === "left" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
      } ${className}`}
    >
      {dir === "left"
        ? <ChevronLeft className="h-5 w-5 text-gray-600" />
        : <ChevronRight className="h-5 w-5 text-gray-600" />
      }
    </button>
  );
}
