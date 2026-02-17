import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Target, Lightbulb, Star, Eye, Trophy } from "lucide-react";

const benefits = [
  { icon: Brain, text: "Improve strategic thinking abilities", bg: "pastel-bg-sky" },
  { icon: Target, text: "Strengthen decision-making skills", bg: "pastel-bg-peach" },
  { icon: Lightbulb, text: "Learn smart move planning", bg: "pastel-bg-lavender" },
  { icon: Star, text: "Build confidence", bg: "pastel-bg-mint" },
  { icon: Eye, text: "Predict consequences of actions", bg: "pastel-bg-sky" },
  { icon: Trophy, text: "Regular chess tournaments", bg: "pastel-bg-peach" },
];

const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="benefits" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            Why <span className="brand-gradient">Chess?</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.text}
              className="friendly-card p-5 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 * i }}
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl ${b.bg} flex items-center justify-center`}>
                <b.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-foreground font-semibold text-sm">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
