import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-2">
            Get In <span className="brand-gradient">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-4 mb-10" />
        </motion.div>

        <motion.div
          className="friendly-card p-8 sm:p-12"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="text-5xl mb-4">♚</div>
          <h3 className="text-2xl font-display font-bold text-foreground mb-1">
            Dipak Dhuri
          </h3>
          <p className="text-primary font-bold text-sm tracking-wide uppercase mb-6">
            Chess Coach
          </p>
          <p className="text-xl text-foreground font-bold mb-8">
            +91 99206 05578
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-bold rounded-full shadow-lg shadow-primary/20"
              asChild
            >
              <a href="tel:+919920605578">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </a>
            </Button>
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6 font-bold rounded-full shadow-lg shadow-accent/20"
              asChild
            >
              <a
                href="https://wa.me/919920605578"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
