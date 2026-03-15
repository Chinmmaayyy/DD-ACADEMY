import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "CHINMAY SINGHAL",
    role: "STUDENT",
    text: "My game planning improved a lot within a few weeks. The classes are clear, focused, and very motivating.",
    rating: 5,
  },
  {
    name: "RONIT SAWANT",
    role: "STUDENT",
    text: "I now understand how to think three moves ahead. Tournament confidence and decision-making have both improved.",
    rating: 5,
  },
  {
    name: "ABHAY SINGH",
    role: "STUDENT",
    text: "The coaching style is practical and supportive. Every session gives me something useful to apply immediately.",
    rating: 5,
  },
  {
    name: "LEKSHMI PILLAI",
    role: "STUDENT",
    text: "Focusing on the openings and endgames coached here has completely changed my perspective on competitive chess.",
    rating: 5,
  },
  {
    name: "ADITYA VERMA",
    role: "STUDENT",
    text: "The puzzle-solving sessions are my favorite! They've helped me spot tactical combinations much faster in my games.",
    rating: 5,
  },
  {
    name: "NEHA KULKARNI",
    role: "STUDENT",
    text: "Excellent coaching! The professional approach to analyzing my own mistakes has helped me climb the rating ladder quickly.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Triple the testimonials for a seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section-padding bg-muted/30 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto mb-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold leading-tight mb-4">
            Trusted by <span className="brand-gradient">Chess Aspirants</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary/20 rounded-full mx-auto" />
        </motion.div>
      </div>

      {/* Infinite Horizontal Scroll Container */}
      <div className="relative flex overflow-hidden py-10">
        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{
            x: ["0%", "-33.33%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
          style={{ width: "fit-content" }}
        >
          {duplicatedTestimonials.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="inline-block w-[350px] sm:w-[450px] bg-white p-8 rounded-2xl shadow-sm border border-border/50 relative group select-none whitespace-normal"
            >
              <div className="flex flex-col h-full relative z-10">
                <div className="flex items-center gap-1 mb-4">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                
                <blockquote className="text-muted-foreground text-base sm:text-lg italic mb-6 relative">
                  <span className="relative z-10 leading-relaxed">"{t.text}"</span>
                </blockquote>

                <div className="mt-auto">
                  <h4 className="font-bold text-foreground tracking-tight">{t.name}</h4>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                    {t.role}
                  </p>
                </div>
              </div>
              
              <div className="absolute top-8 right-8 text-primary/5 group-hover:text-primary/10 transition-colors">
                <Quote size={40} />
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Subtle Gradient Overlays for smooth edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-muted/30 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-muted/30 to-transparent z-20" />
      </div>
    </section>
  );
};

export default TestimonialsSection;
