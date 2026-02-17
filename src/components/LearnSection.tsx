import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Swords, Target, Brain, Crown, Shield, Lightbulb } from "lucide-react";

const pastelBgs = ["pastel-bg-sky", "pastel-bg-peach", "pastel-bg-lavender", "pastel-bg-mint", "pastel-bg-sky", "pastel-bg-peach"];

const topics = [
  { icon: Swords, title: "Opening Preparation", desc: "Master key openings and establish early advantages" },
  { icon: Brain, title: "Positional Understanding", desc: "Learn piece placement and pawn structures" },
  { icon: Target, title: "Tactical Tricks", desc: "Forks, pins, skewers, and discovered attacks" },
  { icon: Crown, title: "Endgame Ideas", desc: "Convert advantages into winning positions" },
  { icon: Shield, title: "Checkmate Strategies", desc: "Pattern recognition for delivering checkmate" },
  { icon: Lightbulb, title: "Attack & Defense", desc: "Balance aggression with solid defensive play" },
];

const LearnSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="learn" className="section-padding pastel-bg-mint" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            What Students <span className="brand-gradient">Learn</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.title}
              className="friendly-card p-6 cursor-default group"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 * i }}
            >
              <div className={`w-14 h-14 rounded-2xl ${pastelBgs[i]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <topic.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {topic.title}
              </h3>
              <p className="text-sm text-muted-foreground">{topic.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearnSection;
