import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";

const locations = [
  {
    name: "Atharva Playgroup",
    address: "Devikrupa Bungalow, Nandivali Road, Opp. B.R. Jewellers, Near Parag Bunglow, Dombivli (E)",
  },
  {
    name: "Atharva Playgroup",
    address: "A/01, Prathamesh Apartment, Opp. Laxmi Park, 90 Feet Circle Road, Thakurli (E)",
  },
  {
    name: "Little Krishna's Preschool & Kidzcare",
    address: "102–103, Anand Deep Bldg, Ursekar Wadi, Near Madhuban Theatre, Dombivli (E)",
  },
  {
    name: "SMV Art Hub",
    address: "Cornel, Flat No.105, Building No.10, Regency Anantam, Dombivli (E)",
  },
];

const LocationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="locations" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-2">
            Our <span className="gold-gradient">Locations</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              className="gold-border-glow rounded-xl p-6 bg-card hover:bg-secondary/50 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-1">
                    {loc.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {loc.address}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
