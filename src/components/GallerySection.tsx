import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Image } from "lucide-react";

const galleryImages = [
  {
    src: "/gallery_2.jpeg",
    alt: "Chess Tournament",
  },
  {
    src: "/gallery_3.jpeg",
    alt: "Young Chess Master",
  },
  {
    src: "/gallery_1.jpg",
    alt: "Chess Training Session",
  },
  {
    src: "/gallery_4.jpeg",
    alt: "Chess Competition",
  },
  {
    src: "/gallery_5.jpeg",
    alt: "Chess Class Action",
  },
  {
    src: "/gallery_6.jpeg",
    alt: "Learning Chess Strategy",
  },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="gallery" className="section-padding bg-sky/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            Our <span className="brand-gradient">Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4 mb-4" />
          <p className="text-muted-foreground text-sm font-semibold">
            📸 Moments from our classrooms and tournaments
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-2xl bg-card border border-border flex items-center justify-center overflow-hidden group cursor-pointer shadow-sm relative"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.08 * i }}
              whileHover={{ scale: 1.03 }}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
