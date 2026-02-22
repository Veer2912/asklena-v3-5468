import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, } from "react";

// Voice command snippets that float around the visualizer
const voiceCommands = [
  "Schedule my meeting...",
  "Send an email to...",
  "What's on my calendar?",
  "Book a flight to...",
  "Set a reminder for...",
  "Call the team...",
  "Summarize the report...",
  "Find available times...",
];

// Floating voice command component
const FloatingCommand = ({
  command,
  index,
  totalCommands,
}: {
  command: string;
  index: number;
  totalCommands: number;
}) => {
  const angle = (index / totalCommands) * Math.PI * 2;
  const radius = 220 + Math.random() * 60;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius * 0.6;

  return (
    <motion.div
      className="absolute whitespace-nowrap pointer-events-none"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
      }}
      initial={{ opacity: 0, scale: 0.8, x: -20 }}
      animate={{
        opacity: [0, 0.7, 0.7, 0],
        scale: [0.8, 1, 1, 0.9],
        y: [10, 0, 0, -10],
      }}
      transition={{
        duration: 6,
        delay: index * 1.2,
        repeat: Infinity,
        repeatDelay: (totalCommands - 1) * 1.2,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <span className="text-sm text-white/60 font-medium tracking-wide">
          "{command}"
        </span>
        <div
          className="absolute inset-0 blur-lg -z-10"
          style={{
            background: "rgba(14, 165, 233, 0.2)",
          }}
        />
      </div>
    </motion.div>
  );
};

// Glass Sphere Shell - Nested translucent shells
const GlassShell = ({
  size,
  opacity,
  rotationDuration,
  delay,
  gradient
}: {
  size: number;
  opacity: number;
  rotationDuration: number;
  delay: number;
  gradient: string;
}) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size,
      left: "50%",
      top: "50%",
      x: "-50%",
      y: "-50%",
      background: gradient,
      opacity,
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: `
        inset 0 0 ${size / 4}px rgba(14, 165, 233, 0.15),
        0 0 ${size / 6}px rgba(14, 165, 233, 0.1)
      `,
    }}
    animate={{
      rotate: [0, 360],
      scale: [1, 1.02, 1],
    }}
    transition={{
      rotate: { duration: rotationDuration, repeat: Infinity, ease: "linear" },
      scale: { duration: 4, delay, repeat: Infinity, ease: "easeInOut" },
    }}
  />
);

// Smooth Sine Wave Ring - Organic rippling waves
const SineWaveRing = ({
  radius,
  waveAmplitude,
  delay,
  opacity,
  animationDuration,
}: {
  radius: number;
  waveAmplitude: number;
  segments: number;
  delay: number;
  opacity: number;
  animationDuration: number;
}) => {

  return (
    <motion.svg
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        width: radius * 2 + waveAmplitude * 2 + 20,
        height: radius * 2 + waveAmplitude * 2 + 20,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ delay, duration: 1 }}
    >
      <defs>
        <linearGradient id={`waveGradient-${radius}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(14, 165, 233, 0.8)" />
          <stop offset="50%" stopColor="rgba(139, 92, 246, 0.6)" />
          <stop offset="100%" stopColor="rgba(14, 165, 233, 0.8)" />
        </linearGradient>
        <filter id={`glow-${radius}`}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.ellipse
        cx={radius + waveAmplitude + 10}
        cy={radius + waveAmplitude + 10}
        rx={radius}
        ry={radius}
        fill="none"
        stroke={`url(#waveGradient-${radius})`}
        strokeWidth="2"
        filter={`url(#glow-${radius})`}
        initial={{ pathLength: 0 }}
        animate={{
          pathLength: 1,
          rx: [radius, radius + waveAmplitude, radius],
          ry: [radius, radius - waveAmplitude * 0.5, radius],
        }}
        transition={{
          pathLength: { duration: 2, delay },
          rx: { duration: animationDuration, repeat: Infinity, ease: "easeInOut" },
          ry: { duration: animationDuration * 1.3, repeat: Infinity, ease: "easeInOut" },
        }}
      />
    </motion.svg>
  );
};

// Energy Core - Bright pulsing center
const EnergyCore = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    {/* Outer energy field */}
    <motion.div
      className="absolute w-24 h-24 rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(14, 165, 233, 0.6) 0%, rgba(139, 92, 246, 0.3) 40%, transparent 70%)",
      }}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.6, 0.9, 0.6],
      }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Middle energy layer */}
    <motion.div
      className="absolute w-16 h-16 rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(14, 165, 233, 0.8) 30%, rgba(139, 92, 246, 0.4) 60%, transparent 100%)",
        boxShadow: `
          0 0 30px rgba(14, 165, 233, 0.8),
          0 0 60px rgba(14, 165, 233, 0.4),
          0 0 90px rgba(139, 92, 246, 0.3)
        `,
      }}
      animate={{
        scale: [1, 1.15, 1],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Bright core center */}
    <motion.div
      className="absolute w-8 h-8 rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(14, 165, 233, 1) 50%, rgba(14, 165, 233, 0.8) 100%)",
        boxShadow: `
          0 0 20px rgba(255, 255, 255, 0.9),
          0 0 40px rgba(14, 165, 233, 1),
          0 0 80px rgba(14, 165, 233, 0.6)
        `,
      }}
      animate={{
        scale: [0.9, 1.1, 0.9],
        opacity: [0.9, 1, 0.9],
      }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Light rays */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <motion.div
        key={angle}
        className="absolute origin-center"
        style={{
          width: "2px",
          height: "60px",
          background: "linear-gradient(to top, transparent, rgba(14, 165, 233, 0.6), transparent)",
          transform: `rotate(${angle}deg)`,
        }}
        animate={{
          opacity: [0.2, 0.6, 0.2],
          scaleY: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2,
          delay: i * 0.1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

// Orbital Ring with traveling dots
const OrbitalRing = ({
  radius,
  rotationDuration,
  tiltX,
  tiltY,
  dotCount,
  direction = 1,
}: {
  radius: number;
  rotationDuration: number;
  tiltX: number;
  tiltY: number;
  dotCount: number;
  direction?: number;
}) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: radius * 2,
      height: radius * 2,
      left: "50%",
      top: "50%",
      x: "-50%",
      y: "-50%",
      border: "1px solid rgba(14, 165, 233, 0.25)",
      boxShadow: "0 0 10px rgba(14, 165, 233, 0.15)",
      transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
    }}
    animate={{ rotate: direction === 1 ? [0, 360] : [360, 0] }}
    transition={{ duration: rotationDuration, repeat: Infinity, ease: "linear" }}
  >
    {Array.from({ length: dotCount }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full"
        style={{
          background: "rgba(14, 165, 233, 1)",
          boxShadow: "0 0 10px rgba(14, 165, 233, 0.9), 0 0 20px rgba(14, 165, 233, 0.5)",
          top: "50%",
          left: "50%",
          transform: `rotate(${(360 / dotCount) * i}deg) translateX(${radius}px) translateY(-50%)`,
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 2,
          delay: i * (2 / dotCount),
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </motion.div>
);

// Enhanced particle with drift effect
const DriftParticle = ({ index, direction }: { index: number; direction: "in" | "out" }) => {
  const angle = (index / 20) * Math.PI * 2 + Math.random() * 0.5;
  const startDistance = direction === "in" ? 180 + Math.random() * 60 : 50 + Math.random() * 30;
  const endDistance = direction === "in" ? 40 + Math.random() * 20 : 200 + Math.random() * 50;
  const size = 2 + Math.random() * 2;

  const startX = Math.cos(angle) * startDistance;
  const startY = Math.sin(angle) * startDistance;
  const endX = Math.cos(angle) * endDistance;
  const endY = Math.sin(angle) * endDistance;

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        background: direction === "in"
          ? "rgba(14, 165, 233, 0.9)"
          : "rgba(139, 92, 246, 0.8)",
        boxShadow: direction === "in"
          ? `0 0 ${size * 3}px rgba(14, 165, 233, 0.6)`
          : `0 0 ${size * 3}px rgba(139, 92, 246, 0.5)`,
      }}
      animate={{
        x: [startX, endX],
        y: [startY, endY],
        opacity: [0, 0.9, 0],
        scale: direction === "in" ? [0.5, 1.2, 0.3] : [0.3, 1, 0.5],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        delay: index * 0.3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

// Ambient floating particles
const AmbientParticle = ({ index }: { index: number }) => {
  const angle = Math.random() * Math.PI * 2;
  const distance = 100 + Math.random() * 120;
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  const size = 1 + Math.random() * 2;

  return (
    <motion.div
      className="absolute rounded-full bg-sky-400/60"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        width: size,
        height: size,
        boxShadow: `0 0 ${size * 4}px rgba(14, 165, 233, 0.4)`,
      }}
      animate={{
        opacity: [0.2, 0.7, 0.2],
        scale: [1, 1.5, 1],
        y: [0, -15, 0],
        x: [0, Math.random() * 10 - 5, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay: index * 0.4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

// Active listening indicator
const ListeningIndicator = () => (
  <motion.div
    className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
  >
    <motion.div
      className="w-2.5 h-2.5 rounded-full bg-sky-400"
      animate={{
        scale: [1, 1.4, 1],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{ duration: 1.5, repeat: Infinity }}
      style={{ boxShadow: "0 0 15px rgba(14, 165, 233, 0.9)" }}
    />
    <span className="text-sm text-white/50 tracking-wide">Listening...</span>
  </motion.div>
);

// Sound wave ripples emanating outward
const SoundWaveRipple = ({ delay }: { delay: number }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: 120,
      height: 120,
      left: "50%",
      top: "50%",
      x: "-50%",
      y: "-50%",
      border: "1px solid rgba(14, 165, 233, 0.3)",
    }}
    animate={{
      scale: [1, 2.5, 3.5],
      opacity: [0.5, 0.2, 0],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// Main Voice AI Visualizer Component
export const VoiceAIVisualizer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / 40);
      mouseY.set((e.clientY - centerY) / 40);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[550px] flex items-center justify-center"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, rgba(139, 92, 246, 0.06) 40%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Subtle grid background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "60px 60px"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Sound wave ripples */}
      {[0, 1, 1.5, 2.5].map((delay, i) => (
        <SoundWaveRipple key={i} delay={delay} />
      ))}

      {/* Main visualizer with mouse parallax */}
      <motion.div
        className="relative w-[320px] h-[320px]"
        style={{ x: smoothX, y: smoothY }}
      >
        {/* Smooth sine wave rings */}
        <SineWaveRing radius={130} waveAmplitude={8} segments={64} delay={0} opacity={0.6} animationDuration={5} />
        <SineWaveRing radius={110} waveAmplitude={6} segments={48} delay={0.3} opacity={0.5} animationDuration={4} />
        <SineWaveRing radius={90} waveAmplitude={5} segments={40} delay={0.6} opacity={0.4} animationDuration={3.5} />

        {/* Nested glass sphere shells */}
        <GlassShell
          size={160}
          opacity={0.15}
          rotationDuration={60}
          delay={0}
          gradient="linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(139, 92, 246, 0.08) 50%, rgba(14, 165, 233, 0.05) 100%)"
        />
        <GlassShell
          size={130}
          opacity={0.2}
          rotationDuration={45}
          delay={0.5}
          gradient="linear-gradient(225deg, rgba(14, 165, 233, 0.15) 0%, rgba(139, 92, 246, 0.1) 50%, rgba(14, 165, 233, 0.08) 100%)"
        />
        <GlassShell
          size={100}
          opacity={0.25}
          rotationDuration={30}
          delay={1}
          gradient="linear-gradient(315deg, rgba(14, 165, 233, 0.2) 0%, rgba(139, 92, 246, 0.15) 50%, rgba(14, 165, 233, 0.1) 100%)"
        />

        {/* Orbital rings */}
        <OrbitalRing radius={150} rotationDuration={20} tiltX={70} tiltY={10} dotCount={4} direction={1} />
        <OrbitalRing radius={175} rotationDuration={30} tiltX={60} tiltY={-20} dotCount={3} direction={-1} />
        <OrbitalRing radius={195} rotationDuration={40} tiltX={75} tiltY={30} dotCount={2} direction={1} />

        {/* Energy core */}
        <EnergyCore />

        {/* Listening indicator */}
        <ListeningIndicator />
      </motion.div>

      {/* Drift particles - inward (voice being captured) */}
      {Array.from({ length: 8 }).map((_, i) => (
        <DriftParticle key={`in-${i}`} index={i} direction="in" />
      ))}

      {/* Drift particles - outward (voice emanating) */}
      {Array.from({ length: 6 }).map((_, i) => (
        <DriftParticle key={`out-${i}`} index={i} direction="out" />
      ))}

      {/* Ambient floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <AmbientParticle key={`ambient-${i}`} index={i} />
      ))}

      {/* Floating voice commands - desktop */}
      <div className="hidden lg:block">
        {voiceCommands.slice(0, 5).map((cmd, i) => (
          <FloatingCommand
            key={cmd}
            command={cmd}
            index={i}
            totalCommands={5}
          />
        ))}
      </div>

      {/* Mobile: simplified floating commands */}
      <div className="lg:hidden">
        <AnimatePresence>
          {voiceCommands.slice(0, 3).map((cmd, i) => (
            <motion.div
              key={cmd}
              className="absolute whitespace-nowrap"
              style={{
                left: "50%",
                top: i === 0 ? "5%" : i === 1 ? "88%" : "50%",
                transform: `translateX(${i === 2 ? (i % 2 === 0 ? "-150%" : "50%") : "-50%"})`,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 5,
                delay: i * 2,
                repeat: Infinity,
                repeatDelay: 4,
              }}
            >
              <span className="text-xs text-white/50 font-medium">
                "{cmd}"
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VoiceAIVisualizer;
