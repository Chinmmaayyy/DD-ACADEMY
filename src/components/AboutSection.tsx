import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-2">
            About <span className="gold-gradient">Us</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              DD Chess Academy offers professional chess coaching focused on
              strategic thinking, confidence building, and competitive play. Our
              structured programs cater to all skill levels, from absolute beginners
              to advanced players preparing for tournaments.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe chess is more than a game — it's a tool that sharpens the
              mind, builds patience, and develops critical thinking skills that last
              a lifetime.
            </p>
          </motion.div>

          <motion.div
            className="gold-border-glow rounded-xl p-8 text-center"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <div className="text-6xl mb-4">♚</div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-1">
              Dipak Dhuri
            </h3>
            <p className="text-primary font-medium text-sm tracking-widest uppercase">
              Chess Coach
            </p>
            <div className="mt-6 w-20 h-20 rounded-full bg-secondary mx-auto flex items-center justify-center border border-primary/20">
              <span className="text-muted-foreground text-xs">Photo</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
