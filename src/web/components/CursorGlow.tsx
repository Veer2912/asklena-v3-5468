import { useEffect, useRef, useState } from "react";

export const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const trailRef = useRef<Array<{ x: number; y: number }>>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    // Check if it's a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newPos = { x: e.clientX, y: e.clientY };
      setPosition(newPos);
      setIsVisible(true);
      
      // Add to trail
      trailRef.current.push(newPos);
      if (trailRef.current.length > 8) {
        trailRef.current.shift();
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Detect hovering over interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.classList.contains('interactive');
      
      setIsHovering(isInteractive);
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Don't render on touch devices or when not visible
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      {/* Main cursor glow */}
      <div
        className={`fixed pointer-events-none z-[9999] transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer glow */}
        <div 
          className={`absolute rounded-full transition-all duration-300 ease-out ${
            isHovering ? 'w-16 h-16 bg-cyan/10' : 'w-12 h-12 bg-cyan/5'
          }`}
          style={{
            transform: 'translate(-50%, -50%)',
            filter: 'blur(10px)',
          }}
        />
        
        {/* Middle glow */}
        <div 
          className={`absolute rounded-full transition-all duration-200 ease-out ${
            isHovering ? 'w-8 h-8 bg-cyan/20' : 'w-6 h-6 bg-cyan/10'
          }`}
          style={{
            transform: 'translate(-50%, -50%)',
            filter: 'blur(5px)',
          }}
        />
        
        {/* Core */}
        <div 
          className={`absolute rounded-full transition-all duration-150 ease-out ${
            isHovering ? 'w-3 h-3 bg-cyan/60' : 'w-2 h-2 bg-cyan/40'
          }`}
          style={{
            transform: 'translate(-50%, -50%)',
            boxShadow: isHovering 
              ? '0 0 15px rgba(0, 240, 255, 0.8), 0 0 30px rgba(0, 240, 255, 0.4)'
              : '0 0 8px rgba(0, 240, 255, 0.6)',
          }}
        />
      </div>

      {/* Trail particles */}
      {trailRef.current.map((pos, index) => (
        <div
          key={index}
          className="fixed pointer-events-none z-[9998] rounded-full bg-cyan/20"
          style={{
            left: pos.x,
            top: pos.y,
            width: `${2 + index * 0.5}px`,
            height: `${2 + index * 0.5}px`,
            transform: 'translate(-50%, -50%)',
            opacity: (index / trailRef.current.length) * 0.5,
            filter: 'blur(1px)',
            transition: 'opacity 0.1s ease-out',
          }}
        />
      ))}
    </>
  );
};
