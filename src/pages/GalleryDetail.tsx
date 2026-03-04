import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { usePortfolio, PortfolioImage } from "@/hooks/usePortfolio";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const GalleryDetail = () => {
  const { id } = useParams();
  const [image, setImage] = useState<PortfolioImage | null>(null);
  const [loading, setLoading] = useState(true);
  const { images } = usePortfolio(); // Get all images for "Related" section

  useEffect(() => {
    const fetchImage = async () => {
      if (!id) return;
      const { data } = await supabase
        .from("portfolio_images")
        .select("*")
        .eq("id", id)
        .single();

      if (data) setImage(data);
      setLoading(false);
    };
    fetchImage();
  }, [id]);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!image) {
    return (
      <main className="pt-24 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-4xl mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-primary hover:underline">
            Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  const related = images.filter(
    (img) => img.category === image.category && img.id !== image.id
  );

  return (
    <main className="pt-24 pb-20">
      <div ref={heroRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
        <motion.img
          src={image.image_url}
          alt={image.title}
          className="w-full h-full object-cover"
          style={{ y: heroY }}
          initial={{ filter: "blur(20px)", scale: 1.1 }}
          animate={{ filter: "blur(0px)", scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 max-w-3xl -mt-20 relative z-10">
        <ScrollReveal blur>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase mb-8"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>
          <h1 className="font-heading text-4xl md:text-6xl tracking-wide mb-4">
            {image.title}
          </h1>
          <p className="text-sm text-primary tracking-widest uppercase mb-8">
            {image.category}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} blur>
          <p className="text-muted-foreground text-lg leading-relaxed mb-16">
            {image.description}
          </p>
        </ScrollReveal>

        <ScrollReveal blur>
          <img src={image.image_url} alt={image.title} className="w-full mb-16" loading="lazy" />
        </ScrollReveal>

        {related.length > 0 && (
          <>
            <ScrollReveal blur>
              <h2 className="font-heading text-2xl md:text-3xl tracking-wide mb-8">
                More from {image.category}
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
              {related.map((rel, i) => (
                <ScrollReveal key={rel.id} delay={i * 0.1} blur>
                  <Link to={`/gallery/${rel.id}`} className="group relative block overflow-hidden aspect-video">
                    <img
                      src={rel.image_url}
                      alt={rel.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-500 flex items-end p-6">
                      <span className="text-foreground text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {rel.title}
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default GalleryDetail;
