import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock } from "lucide-react";

const TimingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          className="gold-border-glow rounded-2xl p-10 sm:p-14 gold-glow bg-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <Clock className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-2">
            Class <span className="gold-gradient">Timing</span>
          </h2>
          <div className="w-12 h-0.5 bg-primary mx-auto my-6" />
          <p className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
            7:00 PM – 8:30 PM
          </p>
          <p className="text-muted-foreground mt-3 text-sm">Daily Sessions</p>
        </motion.div>
      </div>
    </section>
  );
};

export default TimingSection;
