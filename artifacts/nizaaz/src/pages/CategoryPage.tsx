import { useParams } from "wouter";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { getProductsByCategory } from "@/lib/data";
import { Navbar } from "@/components/Navbar";

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as "attar" | "perfumes";

  const categoryKey = slug === "perfumes" ? "perfume" : "attar";
  const products = getProductsByCategory(categoryKey);

  const meta = {
    attar: {
      title: "Traditional Attar",
      subtitle: "The Attar Collection",
      desc: "Pure botanical essences distilled using centuries-old methods. Each attar is a journey — a single bloom captured in oil, worn close to the skin and shared only with those who matter.",
    },
    perfumes: {
      title: "Modern Perfumes",
      subtitle: "Extrait de Parfum",
      desc: "Ancient materials rendered in a contemporary language. Our Extraits de Parfum push old-world ingredients through a modern lens — bold, complex, and built for longevity.",
    },
  };

  const current = meta[slug === "perfumes" ? "perfumes" : "attar"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-40 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1 }}
            className="text-xs uppercase text-primary mb-6 tracking-[0.4em] font-medium"
          >
            {current.subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl text-foreground font-light mb-8 tracking-wide"
          >
            {current.title}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-20 h-px bg-primary mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-muted-foreground font-light max-w-xl mx-auto leading-relaxed text-lg"
          >
            {current.desc}
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 pb-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
