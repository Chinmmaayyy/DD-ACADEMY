import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation } from "lucide-react";

const locations = [
  {
    name: "Atharva Playgroup",
    address: "Devikrupa Bungalow, Nandivali Road, Opp. B.R. Jewellers, Near Parag Bunglow, Dombivli (E)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Atharva+Playgroup+Devikrupa+Bungalow+Nandivali+Road+Dombivli+East",
  },
  {
    name: "Atharva Playgroup",
    address: "A/01, Prathamesh Apartment, Opp. Laxmi Park, 90 Feet Circle Road, Thakurli (E)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Atharva+Playgroup+Prathamesh+Apartment+Thakurli+East",
  },
  {
    name: "Little Krishna's Preschool & Kidzcare",
    address: "102–103, Anand Deep Bldg, Ursekar Wadi, Near Madhuban Theatre, Dombivli (E)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Little+Krishna's+Preschool+Anand+Deep+Bldg+Dombivli+East",
  },
  {
    name: "SMV Art Hub",
    address: "Cornel, Flat No.105, Building No.10, Regency Anantam, Dombivli (E)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SMV+Art+Hub+Regency+Anantam+Dombivli+East",
  },
];

const LocationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="locations" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            Our <span className="brand-gradient">Locations</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              className="friendly-card p-6 flex flex-col justify-between"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 * i }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-2xl pastel-bg-peach flex items-center justify-center mt-0.5">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-display font-semibold text-foreground mb-1">
                    {loc.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {loc.address}
                  </p>
                </div>
              </div>
              
              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-all group overflow-hidden relative"
              >
                <Navigation className="h-3.5 w-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Get Directions
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
