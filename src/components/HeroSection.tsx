import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingPieces = [
  { piece: "♚", size: 60, left: "5%", top: "15%", delay: 0, rotate: -15 },
  { piece: "♛", size: 55, left: "88%", top: "12%", delay: 1, rotate: 12 },
  { piece: "♟", size: 40, left: "12%", top: "75%", delay: 0.5, rotate: 20 },
  { piece: "♞", size: 50, left: "82%", top: "70%", delay: 1.5, rotate: -25 },
  { piece: "♜", size: 45, left: "48%", top: "85%", delay: 2, rotate: 10 },
  { piece: "♝", size: 42, left: "92%", top: "45%", delay: 0.8, rotate: -15 },
  { piece: "♟", size: 35, left: "3%", top: "50%", delay: 1.2, rotate: 10 },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky to-background">
      {/* soft decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px] animate-pulse" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

      {/* Floating chess pieces with improved motion */}
      {floatingPieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20 select-none pointer-events-none font-serif"
          style={{ fontSize: p.size, left: p.left, top: p.top }}
          animate={{ 
            y: [0, -25, 0],
            rotate: [p.rotate, p.rotate + 15, p.rotate],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        >
          {p.piece}
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "backOut" }}
        >
          <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold border-2 border-secondary/50 text-secondary-foreground bg-secondary/15 backdrop-blur-sm mb-10 shadow-sm">
            <span className="animate-bounce">🏆</span> Regular Chess – 5 Years & Above
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black mb-6 tracking-tight drop-shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          <span className="brand-gradient drop-shadow-md">DD Chess</span>
          <br />
          <span className="text-foreground relative">
            Academy
            <motion.span 
              className="absolute -bottom-2 left-1/4 right-1/4 h-2 bg-secondary/30 rounded-full -z-1"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-muted-foreground mb-2 font-sans font-semibold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Chess Classes – Beginners | Intermediate | Advanced
        </motion.p>

        <motion.p
          className="text-base sm:text-lg text-primary font-display italic mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          "Build Strategy. Build Confidence. Master the Game."
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-bold rounded-full shadow-lg shadow-primary/20"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            🎯 Enroll Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary/5 text-base px-8 py-6 font-bold rounded-full"
            asChild
          >
            <a href="tel:+919920605578">
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z" fill="hsl(210 33% 98%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
