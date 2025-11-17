import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Boxes } from "@/components/ui/background-boxes";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";

// Background 1: Animated Mesh Gradient
const MeshGradientBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 80% 80%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 20%, #ec4899 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%), radial-gradient(circle at 20% 80%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 60% 50%, #ec4899 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 80% 80%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 20%, #ec4899 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="absolute inset-0 bg-black/40 dark:bg-black/40 bg-white/20 flex items-center justify-center">
        <span className="text-white dark:text-white text-slate-900 font-semibold">Animated Mesh Gradient</span>
      </div>
    </div>
  );
};

// Background 2: Grid Pattern
const GridBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ["0% 0%", "50px 50px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Animated Grid</span>
      </div>
    </div>
  );
};

// Background 3: Wave Animation
const WaveBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
        <motion.path
          d="M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z"
          fill="rgba(99, 102, 241, 0.3)"
          animate={{
            d: [
              "M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z",
              "M0,200 Q300,300 600,200 T1200,200 L1200,400 L0,400 Z",
              "M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z"
          fill="rgba(139, 92, 246, 0.2)"
          animate={{
            d: [
              "M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z",
              "M0,250 Q300,350 600,250 T1200,250 L1200,400 L0,400 Z",
              "M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z",
            ],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Wave Animation</span>
      </div>
    </div>
  );
};

// Background 4: Radial Gradient Pulse
const RadialPulseBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(99, 102, 241, ${0.3 - i * 0.1}) 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.1, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Radial Pulse</span>
      </div>
    </div>
  );
};

// Background 5: Dot Matrix
const DotMatrixBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle, rgba(99, 102, 241, 0.3) 1px, transparent 1px)`,
        backgroundSize: "30px 30px",
      }}>
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Dot Matrix</span>
      </div>
    </div>
  );
};

// Background 6: Blob Animation
const BlobBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: "200px",
            height: "200px",
            background: `rgba(${99 + i * 50}, ${102 + i * 30}, ${241 - i * 50}, 0.4)`,
            left: `${20 + i * 30}%`,
            top: `${20 + i * 20}%`,
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5 + i * 2,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Blob Animation</span>
      </div>
    </div>
  );
};

// Background 7: Starfield
const StarfieldBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-black">
      {[...Array(100)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 1,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Starfield</span>
      </div>
    </div>
  );
};

// Background 8: Lines/Rays
const RaysBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-full origin-center"
            style={{
              background: `linear-gradient(to bottom, transparent, rgba(99, 102, 241, 0.5), transparent)`,
              transform: `rotate(${i * 30}deg)`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Rays</span>
      </div>
    </div>
  );
};

// Background 9: Noise Texture
const NoiseBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const imageData = ctx.createImageData(canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const value = Math.random() * 255;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
      data[i + 3] = 30;
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-30" />
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 30% 30%, rgba(99, 102, 241, 0.3), transparent)",
            "radial-gradient(circle at 70% 70%, rgba(99, 102, 241, 0.3), transparent)",
            "radial-gradient(circle at 30% 30%, rgba(99, 102, 241, 0.3), transparent)",
          ],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Noise Texture</span>
      </div>
    </div>
  );
};

// Background 10: Hexagon Pattern
const HexagonBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse">
            <polygon
              points="24.8,22 37.3,14.2 37.3,7.1 24.8,0 12.3,7.1 12.3,14.2"
              fill="none"
              stroke="rgba(99, 102, 241, 0.5)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexagons)" />
      </svg>
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      >
        <svg className="w-full h-full opacity-30">
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </motion.div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Hexagon Pattern</span>
      </div>
    </div>
  );
};

// Background 11: Circular Ripples
const RippleBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            className="absolute border-2 border-blue-400 rounded-full"
            style={{
              width: "100px",
              height: "100px",
            }}
            animate={{
              scale: [0, 4],
              opacity: [1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeOut",
            }}
          />
        </motion.div>
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Circular Ripples</span>
      </div>
    </div>
  );
};

// Background 12: Diagonal Lines
const DiagonalLinesBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(99, 102, 241, 0.3) 10px, rgba(99, 102, 241, 0.3) 20px)",
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(139, 92, 246, 0.2) 10px, rgba(139, 92, 246, 0.2) 20px)",
        }}
        animate={{
          x: [0, 20, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Diagonal Lines</span>
      </div>
    </div>
  );
};

// Background 13: Gradient Orb
const GradientOrbBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.6), rgba(139, 92, 246, 0.4), transparent)",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Gradient Orb</span>
      </div>
    </div>
  );
};

// Background 14: Checkerboard
const CheckerboardBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(99, 102, 241, 0.1) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(99, 102, 241, 0.1) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(99, 102, 241, 0.1) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(99, 102, 241, 0.1) 75%)
          `,
          backgroundSize: "40px 40px",
          backgroundPosition: "0 0, 0 20px, 20px -20px, -20px 0px",
        }}
        animate={{
          backgroundPosition: [
            "0 0, 0 20px, 20px -20px, -20px 0px",
            "40px 40px, 40px 60px, 60px 20px, 20px 40px",
            "0 0, 0 20px, 20px -20px, -20px 0px",
          ],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Animated Checkerboard</span>
      </div>
    </div>
  );
};

// Background 15: Spotlight
const SpotlightBackground = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 50, y: 50 });

  return (
    <div
      className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-900"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle 200px at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.4), transparent)`,
        }}
        animate={{
          background: `radial-gradient(circle 200px at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.4), transparent)`,
        }}
        transition={{ duration: 0.1 }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Spotlight (Move Mouse)</span>
      </div>
    </div>
  );
};

// Background 16: Vortex (using existing component)
const VortexBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden">
      <Vortex
        backgroundColor="black"
        baseHue={217}
        className="w-full h-full"
        containerClassName="w-full h-full"
      >
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <span className="text-slate-900 dark:text-white font-semibold">Vortex</span>
        </div>
      </Vortex>
    </div>
  );
};

// Background 17: Background Boxes (using existing component)
const BoxesBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0">
        <Boxes />
      </div>
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <span className="text-slate-900 dark:text-white font-semibold">Background Boxes</span>
      </div>
    </div>
  );
};

// Background 18: Spiral Animation
const SpiralBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full">
        {[...Array(5)].map((_, i) => (
          <motion.path
            key={i}
            d={`M ${256 + i * 20},256 A 50,50 0 1,1 ${256 + i * 20},156`}
            fill="none"
            stroke={`rgba(99, 102, 241, ${0.6 - i * 0.1})`}
            strokeWidth="2"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "256px 256px" }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Spiral Animation</span>
      </div>
    </div>
  );
};

// Background 19: Conic Gradient Rotation
const ConicGradientBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <motion.div
        className="absolute inset-0"
        style={{
          background: "conic-gradient(from 0deg, #6366f1, #8b5cf6, #ec4899, #f59e0b, #6366f1)",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="absolute inset-0 bg-slate-900/70 dark:bg-slate-900/70 bg-white/70 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Conic Gradient</span>
      </div>
    </div>
  );
};

// Background 20: Liquid Morphing
const LiquidMorphBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 256">
        <motion.path
          d="M0,128 Q100,80 200,128 T400,128 L400,256 L0,256 Z"
          fill="rgba(99, 102, 241, 0.3)"
          animate={{
            d: [
              "M0,128 Q100,80 200,128 T400,128 L400,256 L0,256 Z",
              "M0,128 Q100,180 200,128 T400,128 L400,256 L0,256 Z",
              "M0,128 Q100,60 200,128 T400,128 L400,256 L0,256 Z",
              "M0,128 Q100,80 200,128 T400,128 L400,256 L0,256 Z",
            ],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M0,150 Q150,100 300,150 T400,150 L400,256 L0,256 Z"
          fill="rgba(139, 92, 246, 0.2)"
          animate={{
            d: [
              "M0,150 Q150,100 300,150 T400,150 L400,256 L0,256 Z",
              "M0,150 Q150,200 300,150 T400,150 L400,256 L0,256 Z",
              "M0,150 Q150,80 300,150 T400,150 L400,256 L0,256 Z",
              "M0,150 Q150,100 300,150 T400,150 L400,256 L0,256 Z",
            ],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Liquid Morphing</span>
      </div>
    </div>
  );
};

// Background 21: Circuit Board Pattern
const CircuitBoardBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.line
            key={i}
            x1={Math.random() * 400}
            y1={Math.random() * 256}
            x2={Math.random() * 400}
            y2={Math.random() * 256}
            stroke="rgba(99, 102, 241, 0.5)"
            strokeWidth="1"
            animate={{
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        {[...Array(30)].map((_, i) => (
          <motion.circle
            key={`dot-${i}`}
            cx={Math.random() * 400}
            cy={Math.random() * 256}
            r="2"
            fill="rgba(99, 102, 241, 0.6)"
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: Math.random() * 1.5,
            }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Circuit Board</span>
      </div>
    </div>
  );
};

// Background 22: Matrix Rain Effect
const MatrixRainBackground = () => {
  const columns = 20;
  const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
  
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-black">
      {[...Array(columns)].map((_, col) => (
        <div
          key={col}
          className="absolute top-0"
          style={{
            left: `${(col / columns) * 100}%`,
            width: `${100 / columns}%`,
          }}
        >
          {[...Array(15)].map((_, row) => (
            <motion.div
              key={row}
              className="absolute text-green-400 text-xs font-mono"
              style={{
                top: `${row * 7}%`,
                left: "50%",
                transform: "translateX(-50%)",
              }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, 256],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2 + col * 0.1,
                ease: "linear",
              }}
            >
              {chars[Math.floor(Math.random() * chars.length)]}
            </motion.div>
          ))}
        </div>
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Matrix Rain</span>
      </div>
    </div>
  );
};

// Background 23: Kaleidoscope Pattern
const KaleidoscopeBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: "200px",
              height: "200px",
              background: `conic-gradient(from ${i * 45}deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3), rgba(99, 102, 241, 0.3))`,
              clipPath: `polygon(50% 0%, 0% 100%, 100% 100%)`,
              transformOrigin: "center",
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear",
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Kaleidoscope</span>
      </div>
    </div>
  );
};

// Background 24: Plasma Effect
const PlasmaBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const animate = () => {
      timeRef.current += 0.01;
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const index = (y * canvas.width + x) * 4;
          const value = Math.sin((x * 0.01) + timeRef.current) * Math.cos((y * 0.01) + timeRef.current) * 128 + 128;
          data[index] = 99;
          data[index + 1] = 102;
          data[index + 2] = value;
          data[index + 3] = 150;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Plasma Effect</span>
      </div>
    </div>
  );
};

// Background 25: Gradient Mesh with Moving Points
const GradientMeshBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[
        { x: 20, y: 20, color: "rgba(99, 102, 241, 0.4)" },
        { x: 80, y: 30, color: "rgba(139, 92, 246, 0.4)" },
        { x: 50, y: 70, color: "rgba(236, 72, 153, 0.4)" },
        { x: 70, y: 80, color: "rgba(245, 158, 11, 0.4)" },
      ].map((point, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: "150px",
            height: "150px",
            background: point.color,
            left: `${point.x}%`,
            top: `${point.y}%`,
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, -20, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Gradient Mesh</span>
      </div>
    </div>
  );
};

// Background 26: Animated Stripes
const AnimatedStripesBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-full"
          style={{
            height: "12.5%",
            top: `${i * 12.5}%`,
            background: i % 2 === 0 
              ? "linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent)"
              : "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)",
          }}
          animate={{
            x: [0, 100, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "linear",
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Animated Stripes</span>
      </div>
    </div>
  );
};

// Background 27: Dot Pattern with Connections
const DotConnectionsBackground = () => {
  const dots = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full">
        {dots.map((dot, i) => {
          const nextDot = dots[(i + 1) % dots.length];
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${dot.x}%`}
              y1={`${dot.y}%`}
              x2={`${nextDot.x}%`}
              y2={`${nextDot.y}%`}
              stroke="rgba(99, 102, 241, 0.3)"
              strokeWidth="1"
              animate={{
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          );
        })}
        {dots.map((dot) => (
          <motion.circle
            key={`dot-${dot.id}`}
            cx={`${dot.x}%`}
            cy={`${dot.y}%`}
            r="4"
            fill="rgba(99, 102, 241, 0.8)"
            animate={{
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: dot.id * 0.2,
            }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Dot Connections</span>
      </div>
    </div>
  );
};

// Background 28: Geometric Shapes
const GeometricShapesBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            width: "60px",
            height: "60px",
            border: "2px solid rgba(99, 102, 241, 0.5)",
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 2) * 30}%`,
            clipPath: i % 3 === 0 
              ? "polygon(50% 0%, 0% 100%, 100% 100%)"
              : i % 3 === 1
              ? "polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)"
              : "none",
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Geometric Shapes</span>
      </div>
    </div>
  );
};

// Background 29: Animated Lines Connecting
const AnimatedLinesBackground = () => {
  const points = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: 50 + Math.cos((i / 8) * Math.PI * 2) * 30,
    y: 50 + Math.sin((i / 8) * Math.PI * 2) * 30,
  }));

  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full">
        {points.map((point, i) => {
          const nextPoint = points[(i + 1) % points.length];
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${point.x}%`}
              y1={`${point.y}%`}
              x2={`${nextPoint.x}%`}
              y2={`${nextPoint.y}%`}
              stroke="rgba(99, 102, 241, 0.5)"
              strokeWidth="2"
              animate={{
                pathLength: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Animated Lines</span>
      </div>
    </div>
  );
};

// Background 30: Radial Scan Lines
const RadialScanBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-full origin-center"
            style={{
              background: `linear-gradient(to bottom, transparent, rgba(99, 102, 241, 0.6), transparent)`,
              transform: `rotate(${i * 18}deg)`,
            }}
            animate={{
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (i * 2) / 20,
            }}
          />
        ))}
      </div>
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-blue-400"
        style={{
          width: "200px",
          height: "200px",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          scale: [1, 2, 1],
          opacity: [0.8, 0, 0.8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Radial Scan</span>
      </div>
    </div>
  );
};

// Background 31: Animated Dots Forming Patterns
const PatternDotsBackground = () => {
  const rows = 8;
  const cols = 12;
  
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      {Array.from({ length: rows * cols }).map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        return (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${(col / cols) * 100}%`,
              top: `${(row / rows) * 100}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (row + col) * 0.1,
            }}
          />
        );
      })}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Pattern Dots</span>
      </div>
    </div>
  );
};

// Background 32: Gradient Waves
const GradientWavesBackground = () => {
  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-900">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 256">
        {[...Array(4)].map((_, i) => (
          <motion.path
            key={i}
            d={`M0,${128 + i * 20} Q100,${80 + i * 20} 200,${128 + i * 20} T400,${128 + i * 20} L400,256 L0,256 Z`}
            fill={`rgba(${99 + i * 20}, ${102 + i * 15}, ${241 - i * 30}, ${0.3 - i * 0.05})`}
            animate={{
              d: [
                `M0,${128 + i * 20} Q100,${80 + i * 20} 200,${128 + i * 20} T400,${128 + i * 20} L400,256 L0,256 Z`,
                `M0,${128 + i * 20} Q100,${180 + i * 20} 200,${128 + i * 20} T400,${128 + i * 20} L400,256 L0,256 Z`,
                `M0,${128 + i * 20} Q100,${80 + i * 20} 200,${128 + i * 20} T400,${128 + i * 20} L400,256 L0,256 Z`,
              ],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-slate-900 dark:text-white font-semibold">Gradient Waves</span>
      </div>
    </div>
  );
};

interface BackgroundShowcaseProps {
  onNavigateHome?: () => void;
}

export default function BackgroundShowcase({ onNavigateHome }: BackgroundShowcaseProps) {
  const { theme } = useTheme();
  const backgrounds = [
    { title: "Vortex", component: <VortexBackground /> },
    { title: "Background Boxes", component: <BoxesBackground /> },
    { title: "Animated Mesh Gradient", component: <MeshGradientBackground /> },
    { title: "Animated Grid", component: <GridBackground /> },
    { title: "Wave Animation", component: <WaveBackground /> },
    { title: "Radial Pulse", component: <RadialPulseBackground /> },
    { title: "Dot Matrix", component: <DotMatrixBackground /> },
    { title: "Blob Animation", component: <BlobBackground /> },
    { title: "Starfield", component: <StarfieldBackground /> },
    { title: "Rays", component: <RaysBackground /> },
    { title: "Noise Texture", component: <NoiseBackground /> },
    { title: "Hexagon Pattern", component: <HexagonBackground /> },
    { title: "Circular Ripples", component: <RippleBackground /> },
    { title: "Diagonal Lines", component: <DiagonalLinesBackground /> },
    { title: "Gradient Orb", component: <GradientOrbBackground /> },
    { title: "Animated Checkerboard", component: <CheckerboardBackground /> },
    { title: "Spotlight", component: <SpotlightBackground /> },
    { title: "Spiral Animation", component: <SpiralBackground /> },
    { title: "Conic Gradient", component: <ConicGradientBackground /> },
    { title: "Liquid Morphing", component: <LiquidMorphBackground /> },
    { title: "Circuit Board", component: <CircuitBoardBackground /> },
    { title: "Matrix Rain", component: <MatrixRainBackground /> },
    { title: "Kaleidoscope", component: <KaleidoscopeBackground /> },
    { title: "Plasma Effect", component: <PlasmaBackground /> },
    { title: "Gradient Mesh", component: <GradientMeshBackground /> },
    { title: "Animated Stripes", component: <AnimatedStripesBackground /> },
    { title: "Dot Connections", component: <DotConnectionsBackground /> },
    { title: "Geometric Shapes", component: <GeometricShapesBackground /> },
    { title: "Animated Lines", component: <AnimatedLinesBackground /> },
    { title: "Radial Scan", component: <RadialScanBackground /> },
    { title: "Pattern Dots", component: <PatternDotsBackground /> },
    { title: "Gradient Waves", component: <GradientWavesBackground /> },
  ];

  const content = (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              🗳️ Aerodrome Analytics
            </div>
            <div className="flex gap-6 items-center">
              {onNavigateHome && (
                <button
                  onClick={onNavigateHome}
                  className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-colors"
                >
                  Home
                </button>
              )}
              <a 
                href="/dashboard.html" 
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-colors"
              >
                Dashboard
              </a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <div className="min-h-screen w-full py-20 px-6 pt-32">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              Background Showcase
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {backgrounds.length} animated background components with various styles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {backgrounds.map((bg, index) => (
              <motion.div
                key={bg.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-white/50 dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
                  <h3 className="text-slate-900 dark:text-white font-semibold mb-2 text-center">{bg.title}</h3>
                  {bg.component}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  if (theme === 'dark') {
    return (
      <div className="min-h-screen w-full bg-black">
        {content}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {content}
    </div>
  );
}

