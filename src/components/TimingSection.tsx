import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock } from "lucide-react";

const TimingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding pastel-bg-lavender" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          className="friendly-card p-10 sm:p-14"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-5 flex items-center justify-center">
            <Clock className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-2">
            Class <span className="brand-gradient">Timing</span>
          </h2>
          <div className="w-12 h-1 bg-secondary rounded-full mx-auto my-6" />
          <p className="text-4xl sm:text-5xl font-display font-bold text-primary">
            7:00 PM – 8:30 PM
          </p>
          <p className="text-muted-foreground mt-3 text-sm font-semibold">Daily Sessions</p>
        </motion.div>
      </div>
    </section>
  );
};

export default TimingSection;
