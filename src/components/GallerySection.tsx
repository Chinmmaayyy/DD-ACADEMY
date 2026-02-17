import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Image } from "lucide-react";

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const placeholders = Array.from({ length: 6 });

  return (
    <section id="gallery" className="section-padding pastel-bg-sky" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            <span className="brand-gradient">Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4 mb-4" />
          <p className="text-muted-foreground text-sm font-semibold">
            📸 Photos of students, classes & tournaments will be added
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholders.map((_, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-2xl bg-card border border-border flex items-center justify-center overflow-hidden group cursor-pointer shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.06 * i }}
              whileHover={{ scale: 1.03, transition: { duration: 0.25 } }}
            >
              <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                <Image className="h-8 w-8" />
                <span className="text-xs font-semibold">Coming Soon</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
