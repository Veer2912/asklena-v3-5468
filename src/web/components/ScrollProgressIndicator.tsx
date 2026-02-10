import { useState, useEffect } from "react";

export const ScrollProgressIndicator = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / documentHeight) * 100;
      
      setScrollProgress(Math.min(progress, 100));
      setIsVisible(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className={`fixed right-4 top-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
    >
      {/* HUD-style container */}
      <div className="relative">
        {/* Corner brackets */}
        <div className="absolute -top-2 -left-2 w-3 h-3 border-t border-l border-cyan/40" />
        <div className="absolute -top-2 -right-2 w-3 h-3 border-t border-r border-cyan/40" />
        <div className="absolute -bottom-2 -left-2 w-3 h-3 border-b border-l border-cyan/40" />
        <div className="absolute -bottom-2 -right-2 w-3 h-3 border-b border-r border-cyan/40" />
        
        {/* Progress track */}
        <div className="relative w-2 h-48 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
          {/* Animated scan line */}
          <div 
            className="absolute inset-x-0 h-4 bg-gradient-to-b from-transparent via-cyan/30 to-transparent pointer-events-none"
            style={{
              top: `${scrollProgress}%`,
              transform: 'translateY(-50%)',
              transition: 'top 0.1s ease-out'
            }}
          />
          
          {/* Progress fill */}
          <div 
            className="absolute bottom-0 left-0 right-0 rounded-full transition-all duration-150 ease-out"
            style={{
              height: `${scrollProgress}%`,
              background: 'linear-gradient(to top, rgba(0, 240, 255, 0.8), rgba(139, 92, 246, 0.6), rgba(0, 240, 255, 0.3))',
              boxShadow: '0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.3)'
            }}
          />
          
          {/* Glow orbs at intervals */}
          {[0, 25, 50, 75, 100].map((position) => (
            <div 
              key={position}
              className={`absolute left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-all duration-300 ${
                scrollProgress >= position ? 'bg-cyan scale-100' : 'bg-white/20 scale-75'
              }`}
              style={{ 
                bottom: `${position}%`,
                boxShadow: scrollProgress >= position ? '0 0 6px rgba(0, 240, 255, 0.8)' : 'none'
              }}
            />
          ))}
        </div>
        
        {/* Progress percentage */}
        <div className="absolute -left-10 top-1/2 -translate-y-1/2 font-mono text-[10px] text-cyan/60">
          {Math.round(scrollProgress)}%
        </div>
        
        {/* Labels */}
        <div className="absolute -left-6 -top-1 font-mono text-[8px] text-foreground/30 rotate-90 origin-left">
          TOP
        </div>
        <div className="absolute -left-6 -bottom-1 font-mono text-[8px] text-foreground/30 rotate-90 origin-left">
          END
        </div>
      </div>
    </div>
  );
};
