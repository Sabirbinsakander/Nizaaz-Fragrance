import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Hero3D } from "@/components/Hero3D";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { products } from "@/lib/data";
import { ArrowRight, Star, Droplets, Wind } from "lucide-react";

const featuredAttars = products.filter((p) => p.category === "attar").slice(0, 3);
const featuredPerfumes = products.filter((p) => p.category === "perfume").slice(0, 3);

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-xs uppercase text-primary mb-8 font-medium tracking-[0.4em]"
        >
          Est. 1987 — Dubai, UAE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="font-serif text-7xl md:text-9xl lg:text-[11rem] font-light text-foreground leading-none mb-8 tracking-wide"
        >
          NIZAAZ
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
          className="w-32 h-px bg-primary mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-lg md:text-xl text-muted-foreground font-light tracking-wider max-w-lg mx-auto leading-relaxed"
        >
          Liquid memory. Ancient rites. The scent of another world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-14"
        >
          <Link
            href="/category/attar"
            className="inline-flex items-center gap-2 px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 text-xs uppercase tracking-widest group"
          >
            Explore Attar
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/category/perfumes"
            className="inline-flex items-center gap-2 px-10 py-4 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-500 text-xs uppercase tracking-widest group"
          >
            View Perfumes
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>

      <Hero3D />

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-20" />

      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[5]">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30"
            animate={{
              x: [Math.random() * 100 + "vw", Math.random() * 100 + "vw"],
              y: ["110vh", "-10vh"],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-6">Our Philosophy</p>
            <h2 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-8">
              Fragrance is memory made visible.
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed text-lg mb-6">
              Every drop we craft carries a lineage. Our attars are distilled using centuries-old deg-bhapka methods, where copper vessels and sandalwood base oils extract the pure soul of the bloom.
            </p>
            <p className="text-muted-foreground font-light leading-relaxed mb-10">
              Our modern Extrait de Parfums marry these ancient materials with contemporary artistry — oud meets bergamot, saffron meets iris, and the past speaks to the present.
            </p>
            <Link
              href="/category/attar"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:gap-4 transition-all group"
            >
              Discover Our Heritage
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="grid grid-cols-3 gap-px bg-border"
          >
            {[
              { icon: <Droplets size={28} />, label: "Pure Oil", desc: "No alcohol. Pure botanical essence." },
              { icon: <Star size={28} />, label: "Heritage", desc: "Distilled since 1987 in the old tradition." },
              { icon: <Wind size={28} />, label: "Longevity", desc: "Up to 16 hours on the skin." },
            ].map((item, i) => (
              <div key={i} className="bg-card p-8 flex flex-col items-center text-center gap-4">
                <div className="text-primary">{item.icon}</div>
                <p className="font-serif text-lg text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedSection({
  title,
  subtitle,
  products: productList,
  ctaLink,
  ctaLabel,
}: {
  title: string;
  subtitle: string;
  products: typeof products;
  ctaLink: string;
  ctaLabel: string;
}) {
  return (
    <section className="py-28 bg-card/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">{subtitle}</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground font-light">{title}</h2>
          <div className="w-16 h-px bg-primary mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {productList.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href={ctaLink}
            className="inline-flex items-center gap-3 px-12 py-4 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-500 text-xs uppercase tracking-widest group"
          >
            {ctaLabel}
            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function BannerSection() {
  return (
    <section className="relative py-40 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">The Nizaaz Atelier</p>
          <h2 className="font-serif text-5xl md:text-7xl text-foreground font-light leading-tight mb-8 max-w-4xl mx-auto">
            "Every great perfume tells a story without words."
          </h2>
          <div className="w-16 h-px bg-primary/50 mx-auto mb-8" />
          <p className="text-muted-foreground font-light text-lg mb-14 max-w-md mx-auto">
            Bespoke fragrance consultations available by appointment at our Dubai atelier.
          </p>
          <a
            href="mailto:concierge@nizaaz.com"
            className="inline-flex items-center gap-3 px-12 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-xs uppercase tracking-widest"
          >
            Book a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <PhilosophySection />
      <FeaturedSection
        title="Traditional Attar"
        subtitle="The Attar Collection"
        products={featuredAttars}
        ctaLink="/category/attar"
        ctaLabel="View All Attar"
      />
      <FeaturedSection
        title="Modern Perfumes"
        subtitle="Extrait de Parfum"
        products={featuredPerfumes}
        ctaLink="/category/perfumes"
        ctaLabel="View All Perfumes"
      />
      <BannerSection />
      <Footer />
    </div>
  );
}
