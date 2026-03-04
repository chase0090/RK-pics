import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import Lightbox from "@/components/Lightbox";
import { categories, type Category } from "@/data/portfolio";
import { usePortfolio } from "@/hooks/usePortfolio";

const Portfolio = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get("category") as Category | null) || "All";
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { images: portfolioImages, loading } = usePortfolio();

  const filtered = activeCategory === "All"
    ? portfolioImages
    : portfolioImages.filter((img) => img.category === activeCategory);

  useEffect(() => {
    const urlCategory = searchParams.get("category") as Category | null;
    if (urlCategory && urlCategory !== activeCategory && categories.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    }
  }, [searchParams, activeCategory]);

  const handleCategoryClick = (cat: Category) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        <ScrollReveal blur>
          <h1 className="font-heading text-4xl md:text-6xl text-center tracking-wide mb-4">
            Portfolio
          </h1>
          <p className="text-center text-muted-foreground mb-12 tracking-wide">
            Explore the full collection
          </p>
        </ScrollReveal>

        {/* Filters */}
        <div className="flex justify-center gap-6 mb-16 flex-wrap">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`text-sm tracking-widest uppercase transition-all duration-300 pb-1 border-b ${activeCategory === cat
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <motion.div
                  className="group relative overflow-hidden aspect-square cursor-pointer"
                  onClick={() => openLightbox(i)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-500 flex flex-col items-start justify-end p-6">
                    <span className="text-foreground text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      {img.title}
                    </span>
                    <span className="text-muted-foreground text-xs tracking-wider opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        images={filtered.map((img) => ({ src: img.image_url, title: img.title }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % filtered.length)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length)}
      />
    </main>
  );
};

export default Portfolio;
