import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Award, Zap, Timer, Trophy, Target, LucideIcon } from "lucide-react";

const RatingBadge = ({ label, value, icon: Icon, color }: { label: string, value: string, icon: LucideIcon, color: string }) => (
  <div className="flex flex-col items-center p-3 rounded-xl bg-background/50 border border-border/50 shadow-sm backdrop-blur-sm">
    <div className={`p-2 rounded-lg mb-2 ${color}/10 text-${color}`}>
      <Icon size={20} />
    </div>
    <span className="text-xl font-bold font-display">{value}</span>
    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</span>
    <span className="text-[9px] text-muted-foreground/60 italic">inactive</span>
  </div>
);

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [photoLoaded, setPhotoLoaded] = useState(true);

  return (
    <section id="about" className="section-padding overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Meet Our <span className="brand-gradient">Head Coach</span>
          </h2>
          <div className="w-24 h-1.5 bg-secondary rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Photo & Quick Stats */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative z-10 friendly-card p-6 overflow-hidden">
              <div className="aspect-square rounded-2xl bg-muted overflow-hidden border-4 border-white shadow-xl mb-6 relative group">
                {photoLoaded ? (
                  <img
                    src="/dipak_sir.png"
                    alt="Dipak Dhuri"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={() => setPhotoLoaded(false)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-2xl font-bold">
                    DIPAK DHURI
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white text-sm font-medium">FIDE ID: 25061305</p>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-display font-bold mb-1">Dhuri Dipak</h3>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full uppercase tracking-wider border border-secondary/20">
                    National Arbiter
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider border border-primary/20">
                    FIDE Trainer
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <RatingBadge label="Standard" value="1716" icon={Trophy} color="secondary" />
                  <RatingBadge label="Rapid" value="1703" icon={Timer} color="primary" />
                  <RatingBadge label="Blitz" value="1701" icon={Zap} color="yellow-500" />
                </div>
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
          </motion.div>

          {/* Right Side: Detailed Info */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div>
              <h4 className="text-2xl font-display font-bold mb-4 flex items-center gap-3">
                <Award className="text-secondary" /> Professional Profile
              </h4>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  With a legacy dating back to <span className="text-foreground font-semibold">1978</span>, 
                  Coach Dipak Dhuri brings decades of strategic expertise to the chessboard. As a 
                  officially licensed <span className="text-foreground font-semibold">National Arbiter </span> (Member since 2018), 
                  he combines competitive prowess with a deep understanding of international chess regulations.
                </p>
                <p>
                  DD Chess Academy is built on his vision of making professional chess accessible while 
                  maintaining the highest standards of the <span className="text-foreground font-semibold">FIDE (World Chess Federation)</span>.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-1 gap-6">
              <div className="p-6 rounded-2xl bg-secondary/5 border border-secondary/10">
                <h5 className="font-bold text-xl text-foreground mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-secondary" /> FIDE Credentials
                </h5>
                <div className="grid sm:grid-cols-2 gap-6">
                  <ul className="space-y-3 text-sm text-muted-foreground bg-white/50 p-4 rounded-xl border border-border/50 shadow-sm">
                    <li className="flex justify-between border-b pb-2"><span>FIDE ID</span> <span className="font-mono text-foreground font-bold text-lg">25061305</span></li>
                    <li className="flex justify-between border-b pb-2"><span>Federation</span> <span className="font-semibold text-foreground flex items-center gap-1">🇮🇳 India</span></li>
                    <li className="flex justify-between border-b pb-2"><span>Birth Year</span> <span className="text-foreground">1978</span></li>
                    <li className="flex justify-between"><span>Gender</span> <span className="text-foreground">Male</span></li>
                  </ul>
                  <ul className="space-y-3 text-sm text-muted-foreground bg-white/50 p-4 rounded-xl border border-border/50 shadow-sm">
                    <li className="flex justify-between border-b pb-2"><span>License Type</span> <span className="font-semibold text-secondary">National Arbiter</span></li>
                    <li className="flex justify-between border-b pb-2"><span>Status</span> <span className="text-green-600 font-bold px-2 py-0.5 bg-green-50 rounded">YES (Active)</span></li>
                    <li className="flex justify-between"><span>Licensed Since</span> <span className="text-foreground">2018-03-13</span></li>
                  </ul>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform -z-10">
                  <Target className="w-24 h-24" />
                </div>
                <h5 className="font-bold text-xl text-foreground mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" /> Academy Philosophy
                </h5>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed italic text-lg border-l-4 border-primary/30 pl-4 py-1">
                    "At DD Chess Academy, we believe chess is more than a game—it's a tool for developing 
                    critical life skills. Our mission is to nurture strategic minds, build character 
                    through competition, and foster a lifelong love for the royal game."
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-foreground">Strategic Thinking</p>
                      <p className="text-xs text-muted-foreground">Focus on long-term planning.</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-foreground">Character Building</p>
                      <p className="text-xs text-muted-foreground">Patience and resilience.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
