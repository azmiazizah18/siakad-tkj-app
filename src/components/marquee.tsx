
"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}

export function Marquee({ children, className, reverse = false }: MarqueeProps) {
  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden py-4 bg-background border-y",
        className
      )}
    >
      <div
        className={cn("flex min-w-full shrink-0 items-center justify-around animate-marquee motion-reduce:animate-none", {
          "[animation-direction:reverse]": reverse,
        })}
      >
        {children}
      </div>
      <div
        className={cn("flex min-w-full shrink-0 items-center justify-around animate-marquee motion-reduce:animate-none", {
          "[animation-direction:reverse]": reverse,
        })}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}
