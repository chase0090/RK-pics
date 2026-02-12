import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import aboutPhoto from "@/assets/about-photo.jpg";
import { Camera, Aperture, Sun } from "lucide-react";
import { useRef } from "react";

const About = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        <ScrollReveal blur>
          <h1 className="font-heading text-4xl md:text-6xl text-center tracking-wide mb-16">
            About
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto mb-24">
          <ScrollReveal direction="left" blur>
            <div ref={imageRef} className="overflow-hidden">
              <motion.img
                src={aboutPhoto}
                alt="RK Photography"
                className="w-full aspect-[3/4] object-cover"
                style={{ y: imageY }}
                initial={{ filter: "blur(20px)", scale: 1.1 }}
                whileInView={{ filter: "blur(0px)", scale: 1 }}
                transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                viewport={{ once: true }}
              />
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal direction="right" blur>
              <h2 className="font-heading text-3xl md:text-4xl tracking-wide mb-6">
                The Story Behind the Lens
              </h2>
            </ScrollReveal>

            {[
              "I'm RK — a Lagos-based visual storyteller driven by light, shadow, and the richness of African culture. With over a decade behind the lens, I've dedicated my craft to capturing the beauty, energy, and soul of our people and places.",
              "My approach is rooted in patience and observation. I believe the most powerful images emerge when the photographer becomes invisible — when the subject forgets the camera exists and their true essence shines through.",
              "From intimate portraits celebrating melanin beauty to the electric chaos of Lagos markets, every frame is an exercise in emotion. I work with natural light whenever possible, embracing the golden warmth of the African sun.",
            ].map((text, i) => (
              <ScrollReveal key={i} delay={0.1 * (i + 1)} direction="right" blur>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {text}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal blur>
          <div className="border-t border-border pt-16 max-w-4xl mx-auto">
            <h2 className="font-heading text-2xl md:text-3xl text-center tracking-wide mb-12">
              Tools of the Trade
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { icon: Camera, title: "Camera", desc: "Sony A7IV & Leica Q2" },
                { icon: Aperture, title: "Lenses", desc: "35mm f/1.4 · 85mm f/1.2 · 24-70mm f/2.8" },
                { icon: Sun, title: "Lighting", desc: "Natural light · Profoto B10" },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.15} blur>
                  <motion.div
                    className="flex flex-col items-center"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <item.icon className="text-primary mb-4" size={28} />
                    <h3 className="font-heading text-xl mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
};

export default About;
