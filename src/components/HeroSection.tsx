import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingPieces = [
  { piece: "♚", size: 50, left: "8%", top: "20%", delay: 0 },
  { piece: "♛", size: 45, left: "85%", top: "15%", delay: 1 },
  { piece: "♟", size: 35, left: "15%", top: "70%", delay: 0.5 },
  { piece: "♞", size: 40, left: "78%", top: "65%", delay: 1.5 },
  { piece: "♜", size: 38, left: "50%", top: "80%", delay: 2 },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pastel-bg-sky">
      {/* Soft decorative blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-60 h-60 rounded-full bg-accent/5 blur-3xl" />

      {/* Floating chess pieces - gentle */}
      {floatingPieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/15 select-none pointer-events-none"
          style={{ fontSize: p.size, left: p.left, top: p.top }}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        >
          {p.piece}
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-5 py-2 rounded-full text-sm font-bold border-2 border-secondary text-secondary-foreground bg-secondary/20 mb-6">
            🏆 Regular Chess – 5 Years & Above
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-4 tracking-tight"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="brand-gradient">DD Chess</span>
          <br />
          <span className="text-foreground">Academy</span>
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
