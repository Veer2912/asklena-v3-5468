import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "scale";
  delay?: number;
  threshold?: number;
}

export const ScrollReveal = ({
  children,
  className = "",
  direction = "up",
  delay = 0,
  threshold = 0.1,
}: ScrollRevealProps) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsRevealed(true), delay);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay, threshold]);

  const directionClass = {
    up: "scroll-reveal",
    left: "scroll-reveal scroll-reveal-left",
    right: "scroll-reveal scroll-reveal-right",
    scale: "scroll-reveal scroll-reveal-scale",
  }[direction];

  return (
    <div
      ref={ref}
      className={`${directionClass} ${isRevealed ? "revealed" : ""} ${className}`}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </div>
  );
};

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export const PageTransition = ({ children, className = "" }: PageTransitionProps) => {
  return (
    <div className={`page-transition-enter ${className}`}>
      {children}
    </div>
  );
};

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  threshold?: number;
}

export const StaggerContainer = ({
  children,
  className = "",
  threshold = 0.1,
}: StaggerContainerProps) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`stagger-children ${isRevealed ? "revealed" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

interface LoadingSkeletonProps {
  className?: string;
  variant?: "text" | "card" | "circle" | "rect";
  width?: string;
  height?: string;
}

export const LoadingSkeleton = ({
  className = "",
  variant = "rect",
  width,
  height,
}: LoadingSkeletonProps) => {
  const variantStyles = {
    text: "h-4 w-full rounded",
    card: "h-48 w-full rounded-2xl",
    circle: "w-12 h-12 rounded-full",
    rect: "rounded-lg",
  };

  return (
    <div
      className={`skeleton ${variantStyles[variant]} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
};
