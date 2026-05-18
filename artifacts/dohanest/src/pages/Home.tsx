import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building, Key, MapPin, Star, Shield, Globe, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="font-serif text-2xl font-semibold tracking-wider">DohaNest.com</div>
        <a href="mailto:dohanest@gmail.com" className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity">
          Inquire
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Doha Skyline" 
            className="w-full h-full object-cover brightness-[0.6] sepia-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background/90" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="block text-sm md:text-base tracking-[0.3em] uppercase mb-6 text-white/80">
              Premium Digital Asset
            </span>
          </motion.div>
          
          <motion.h1 
            className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 font-medium tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            DohaNest.com
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Button 
              size="lg"
              className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-sm tracking-widest uppercase"
              asChild
            >
              <a href="mailto:dohanest@gmail.com">
                Acquire This Domain
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">A Foundation for Luxury</h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            More than a domain name. DohaNest is a category-defining brand waiting to be realized. Perfectly positioned for the next era of Qatari excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: Building, title: "Real Estate", desc: "A premier platform for exclusive properties and luxury developments in the capital." },
            { icon: Key, title: "Hospitality", desc: "An upscale vacation rental or boutique hotel brand offering sanctuary." },
            { icon: MapPin, title: "Relocation", desc: "The definitive concierge service for expatriates moving to Qatar." },
            { icon: Star, title: "Lifestyle", desc: "A curated guide to elite living, dining, and experiences in Doha." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              className="flex flex-col items-start"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center mb-6 text-primary">
                <item.icon strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className="relative py-32 w-full bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/coast.png" 
            alt="Qatar Coastline" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-8">The Rise of Doha</h2>
            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-8">
              As a global hub of commerce, culture, and luxury, Doha demands brands that match its ambition. The right digital presence here is not just an address—it is a statement of authority.
            </p>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-none px-8 py-6 tracking-widest uppercase text-xs" asChild>
              <a href="mailto:dohanest@gmail.com">Secure Your Position</a>
            </Button>
          </motion.div>
          <div className="flex-1" />
        </div>
      </section>

      {/* Attributes Section */}
      <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-6">The Anatomy of a Premium Asset</h2>
        </motion.div>

        <div className="space-y-8">
          {[
            { title: "Definitive", desc: "Instantly establishes authority in the Qatar market. It sounds like a brand that already exists and leads.", icon: Shield },
            { title: "Memorable", desc: "Two syllables, easy to spell, impossible to forget. Passes the radio test flawlessly.", icon: Award },
            { title: "Global TLD", desc: "The ubiquitous .com extension remains the undisputed gold standard for serious enterprises.", icon: Globe }
          ].map((attr, i) => (
            <motion.div 
              key={i}
              className="flex flex-col md:flex-row items-start md:items-center gap-6 p-8 border border-border/50 hover:border-primary/30 transition-colors bg-card/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="p-4 bg-primary/5 text-primary rounded-full">
                <attr.icon size={32} strokeWidth={1} />
              </div>
              <div>
                <h3 className="font-serif text-2xl mb-2">{attr.title}</h3>
                <p className="text-muted-foreground font-light text-lg">{attr.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Texture Break */}
      <section className="h-[60vh] w-full relative flex items-center justify-center">
        <img 
          src="/texture.png" 
          alt="Luxury Texture" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <motion.h2 
          className="relative z-10 font-serif text-5xl md:text-7xl text-white text-center px-4 mix-blend-overlay"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Your Sanctuary<br/>in the Capital.
        </motion.h2>
      </section>

      {/* CTA / Footer */}
      <footer className="bg-foreground text-background py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-6xl mb-8">Ready to Build the Future?</h2>
          <p className="text-background/70 text-lg md:text-xl mb-12 font-light">
            DohaNest.com is a rare digital asset. Inquire now to discuss acquisition terms and transfer process.
          </p>
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-12 py-8 text-base tracking-widest uppercase mb-24"
            asChild
          >
            <a href="mailto:dohanest@gmail.com">
              Inquire About This Domain <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>

          <div className="border-t border-background/10 pt-12 text-sm text-background/50 tracking-widest uppercase flex flex-col items-center gap-4">
            <span className="font-serif text-2xl text-background/80 normal-case tracking-normal">DohaNest.com</span>
            <span>This domain is currently for sale</span>
            <span>© {new Date().getFullYear()} All Rights Reserved</span>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
