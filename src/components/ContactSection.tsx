import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-2">
            Get In <span className="gold-gradient">Touch</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4 mb-10" />
        </motion.div>

        <motion.div
          className="gold-border-glow rounded-2xl p-8 sm:p-12 bg-card gold-glow"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="text-5xl mb-4">♚</div>
          <h3 className="text-2xl font-serif font-bold text-foreground mb-1">
            Dipak Dhuri
          </h3>
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-6">
            Chess Coach
          </p>
          <p className="text-xl text-foreground font-semibold mb-8">
            +91 99206 05578
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-gold-light text-base px-8 py-6 font-semibold"
              asChild
            >
              <a href="tel:+919920605578">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 text-base px-8 py-6 font-semibold"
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
