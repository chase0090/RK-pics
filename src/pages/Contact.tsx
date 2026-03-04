import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Instagram, Mail, Check, Music2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import contactBg from "@/assets/contact-bg.jpg";
import { useRef } from "react";
import { supabase } from "@/lib/supabase";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const bgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bgRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from("contacts").insert([
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
      ]);

      if (error) throw error;

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", message: "" });
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
      // Ideally show an error toast here
    }
  };

  return (
    <main ref={bgRef} className="relative min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="absolute inset-0 overflow-hidden">
        <motion.img src={contactBg} alt="" className="w-full h-full object-cover" style={{ y: bgY }} />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-xl">
        <ScrollReveal blur>
          <h1 className="font-heading text-4xl md:text-6xl text-center tracking-wide mb-4">
            Get in Touch
          </h1>
          <p className="text-center text-muted-foreground mb-12 tracking-wide">
            Let's create something beautiful together
          </p>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
              >
                <Check className="text-primary" size={28} />
              </motion.div>
              <h2 className="font-heading text-2xl mb-2">Message Sent</h2>
              <p className="text-muted-foreground text-sm">Thank you! I'll get back to you soon.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {[
                { name: "name" as const, label: "Name", type: "text" },
                { name: "email" as const, label: "Email", type: "email" },
              ].map((field) => (
                <div key={field.name} className="group">
                  <label className="text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    value={form[field.name]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground outline-none focus:border-primary transition-all duration-500 focus:shadow-[0_2px_10px_hsl(var(--primary)/0.2)] placeholder:text-muted-foreground/40"
                  />
                </div>
              ))}
              <div className="group">
                <label className="text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground outline-none focus:border-primary transition-all duration-500 focus:shadow-[0_2px_10px_hsl(var(--primary)/0.2)] resize-none placeholder:text-muted-foreground/40"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px hsl(var(--primary) / 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500"
              >
                Send Message
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col items-center gap-3 mt-16 text-sm text-muted-foreground tracking-wider">
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://www.instagram.com/rkphotography_25?igsh=ZmNxYW1ndHlrZnlj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors group"
              >
                <Instagram
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
                Instagram
              </a>
              <a
                href="mailto:loveubrufih@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors group"
              >
                <Mail
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
                loveubrufih@gmail.com
              </a>
              <a
                href="https://www.tiktok.com/@rk_created?_r=1&_t=ZS-94M9uZlW7eu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors group"
              >
                <Music2
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
                TikTok
              </a>
            </div>
            <p className="mt-2">Phone / WhatsApp: 09057454522</p>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
};

export default Contact;
