import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Image } from "lucide-react";

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const placeholders = Array.from({ length: 6 });

  return (
    <section id="gallery" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-2">
            <span className="gold-gradient">Gallery</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4 mb-4" />
          <p className="text-muted-foreground text-sm">
            Photos of students, classes & tournaments will be added
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholders.map((_, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-xl bg-card gold-border-glow flex items-center justify-center overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.08 * i }}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                <Image className="h-8 w-8" />
                <span className="text-xs">Coming Soon</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
