import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Target, Lightbulb, Star, Eye, Trophy } from "lucide-react";

const benefits = [
  { icon: Brain, text: "Improve strategic thinking abilities" },
  { icon: Target, text: "Strengthen decision-making skills" },
  { icon: Lightbulb, text: "Learn smart move planning" },
  { icon: Star, text: "Build confidence" },
  { icon: Eye, text: "Predict consequences of actions" },
  { icon: Trophy, text: "Regular chess tournaments" },
];

const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="benefits" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-2">
            Why <span className="gold-gradient">Chess?</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.text}
              className="flex items-start gap-4 group"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <b.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-foreground font-medium pt-2.5">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
