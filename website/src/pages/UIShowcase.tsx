import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Vortex } from "@/components/ui/vortex";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";

// Card 1: 3D Tilt Card
const TiltCard = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">3D Tilt Card</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Hover to see 3D perspective effect
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
            <span className="text-4xl">🎯</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Card 2: Shadow Border Card (replaced Gradient Border)
const ShadowBorderCard = () => {
  return (
    <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20 hover:shadow-xl dark:hover:shadow-2xl transition-shadow">
      <CardHeader>
        <CardTitle className="text-slate-900 dark:text-white">Shadow Effect</CardTitle>
        <CardDescription className="text-slate-600 dark:text-slate-400">
          Elegant shadow border effect
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
          <span className="text-4xl">✨</span>
        </div>
      </CardContent>
    </Card>
  );
};

// Card 3: Floating Card
const FloatingCard = () => {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="h-full"
    >
      <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Floating Card</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Continuous floating animation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg flex items-center justify-center">
            <span className="text-4xl">🎈</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Card 4: Glow Card
const GlowCard = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="h-full relative group"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300"></div>
      <Card className="h-full relative bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Glow Effect</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Hover for glowing border
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
            <span className="text-4xl">💫</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Card 5: Flip Card
const FlipCard = () => {
  const [isFlipped, setIsFlipped] = React.useState(false);
  
  return (
    <div className="h-full" style={{ perspective: 1000 }}>
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
        className="h-full"
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <div style={{ backfaceVisibility: "hidden" }} className="h-full">
          <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">Flip Card</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Hover to flip
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center">
                <span className="text-4xl">🔄</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 h-full"
        >
          <Card className="h-full bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">Back Side</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Flipped content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-white/50 dark:bg-slate-900/50 rounded-lg flex items-center justify-center">
                <span className="text-4xl">✨</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

// Card 6: Shimmer Card
const ShimmerCard = () => {
  return (
    <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm relative overflow-hidden group shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/10 to-transparent"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <CardHeader>
        <CardTitle className="text-slate-900 dark:text-white relative z-10">Shimmer Effect</CardTitle>
        <CardDescription className="text-slate-600 dark:text-slate-400 relative z-10">
          Continuous shimmer animation
        </CardDescription>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg flex items-center justify-center">
          <span className="text-4xl">⚡</span>
        </div>
      </CardContent>
    </Card>
  );
};

// Card 7: Morphing Card
const MorphingCard = () => {
  return (
    <motion.div
      whileHover={{
        borderRadius: ["1rem", "2rem", "1rem"],
        scale: 1.05,
      }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Morphing Card</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Shape morphing on hover
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
            <span className="text-4xl">🌀</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Card 8: Parallax Card
const ParallaxCard = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };
  
  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
      className="h-full"
    >
      <motion.div
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="h-full"
      >
        <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">Parallax Card</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">
              Move mouse for parallax effect
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-32 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🌊</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

// Card 9: Glass Card
const GlassCard = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="h-full bg-white/40 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-700/50 backdrop-blur-xl shadow-2xl">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Glass Morphism</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Frosted glass effect
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <span className="text-4xl">🔮</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Card 10: Particle Card
const ParticleCard = () => {
  return (
    <Card className="h-full bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 backdrop-blur-sm relative overflow-hidden shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              y: [null, Math.random() * 100 + "%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      <CardHeader className="relative z-10">
        <CardTitle className="text-slate-900 dark:text-white">Particle Effect</CardTitle>
        <CardDescription className="text-slate-600 dark:text-slate-400">
          Animated particles background
        </CardDescription>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center">
          <span className="text-4xl">✨</span>
        </div>
      </CardContent>
    </Card>
  );
};

interface UIShowcaseProps {
  onNavigateHome?: () => void;
}

export default function UIShowcase({ onNavigateHome }: UIShowcaseProps) {
  const { theme } = useTheme();
  const cards = [
    { title: "3D Tilt", component: <TiltCard /> },
    { title: "Shadow Effect", component: <ShadowBorderCard /> },
    { title: "Floating", component: <FloatingCard /> },
    { title: "Glow Effect", component: <GlowCard /> },
    { title: "Flip Card", component: <FlipCard /> },
    { title: "Shimmer", component: <ShimmerCard /> },
    { title: "Morphing", component: <MorphingCard /> },
    { title: "Parallax", component: <ParallaxCard /> },
    { title: "Glass Morphism", component: <GlassCard /> },
    { title: "Particle Effect", component: <ParticleCard /> },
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

      <div className="min-h-screen w-full py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              UI/UX Showcase
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              10 animated card components with minimalistic, 3D, and modern styles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-[300px]"
              >
                {card.component}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  if (theme === 'dark') {
    return (
      <Vortex
        backgroundColor="black"
        baseHue={217}
        className="min-h-screen w-full"
        containerClassName="min-h-screen w-full"
      >
        {content}
      </Vortex>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {content}
    </div>
  );
}
