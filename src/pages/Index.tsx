import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/hero-image.jpg";
import { portfolioImages } from "@/data/portfolio";
import { useRef } from "react";

const Index = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <main>
      {/* Hero with parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY, scale: heroScale }}>
          <motion.img
            src={heroImage}
            alt="Nigerian portrait in golden light"
            className="w-full h-full object-cover"
            initial={{ filter: "blur(20px)", scale: 1.1 }}
            animate={{ filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-foreground leading-tight"
          >
            Capture the Moment
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-muted-foreground text-lg md:text-xl tracking-wide"
          >
            RK Photography — Visual storytelling through light and emotion
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <Link
              to="/portfolio"
              className="group inline-block mt-10 px-8 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
            >
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                View Portfolio
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-muted-foreground animate-scroll-hint" size={28} />
        </motion.div>
      </section>

      {/* Featured Gallery */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <ScrollReveal blur>
            <h2 className="font-heading text-3xl md:text-5xl text-center tracking-wide mb-4">
              Selected Works
            </h2>
            <p className="text-center text-muted-foreground mb-16 tracking-wide">
              A curated selection of recent projects
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioImages.slice(0, 6).map((img, i) => (
              <ScrollReveal key={img.id} delay={i * 0.1} blur>
                <Link to={`/gallery/${img.id}`} className="group relative block overflow-hidden aspect-square">
                  <motion.img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    whileHover={{ filter: "brightness(1.1)" }}
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-500 flex items-end p-6">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <span className="text-foreground text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 block">
                        {img.title}
                      </span>
                      <span className="text-muted-foreground text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75 block mt-1">
                        {img.category}
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <ScrollReveal blur>
            <blockquote className="font-heading text-2xl md:text-4xl font-light italic leading-relaxed text-foreground">
              "Photography is the story I fail to put into words."
            </blockquote>
            <p className="mt-6 text-sm text-muted-foreground tracking-widest uppercase">
              — Destin Sparks
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default Index;
