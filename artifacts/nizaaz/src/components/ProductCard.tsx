import { useState } from "react";
import { Product } from "@/lib/cart-context";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const attarGradients = [
  "linear-gradient(145deg, #1a1008 0%, #2d1e04 40%, #1a1008 100%)",
  "linear-gradient(145deg, #0d1008 0%, #1a2804 40%, #0d1008 100%)",
  "linear-gradient(145deg, #12080d 0%, #280418 40%, #12080d 100%)",
  "linear-gradient(145deg, #0a100d 0%, #042818 40%, #0a100d 100%)",
];
const perfumeGradients = [
  "linear-gradient(145deg, #08080f 0%, #100c28 40%, #08080f 100%)",
  "linear-gradient(145deg, #0f0808 0%, #281010 40%, #0f0808 100%)",
  "linear-gradient(145deg, #080e10 0%, #0c2028 40%, #080e10 100%)",
  "linear-gradient(145deg, #0e0d08 0%, #281c04 40%, #0e0d08 100%)",
];

function ProductPlaceholder({ product }: { product: Product }) {
  const gradients = product.category === "attar" ? attarGradients : perfumeGradients;
  const idx = parseInt(product.id.replace(/\D/g, ""), 10) % gradients.length;
  const gradient = gradients[idx] || gradients[0];

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{ background: gradient }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.12) 0%, transparent 60%)" }} />
      <div className="relative flex flex-col items-center gap-4">
        {product.category === "attar" ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-20 rounded-full border border-primary/50 flex items-end justify-center pb-2" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(201,168,76,0.35) 100%)" }}>
              <div className="w-2 h-2 rounded-full bg-primary/70" />
            </div>
            <div className="w-4 h-4 rounded-full border border-primary/60 bg-primary/20" />
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-4 h-6 border-t border-x border-primary/50 rounded-t-full bg-primary/20" />
            <div className="w-16 h-24 border border-primary/40 rounded-sm flex items-center justify-center" style={{ background: "linear-gradient(160deg, rgba(201,168,76,0.15), rgba(201,168,76,0.03))" }}>
              <span className="font-serif text-[8px] tracking-[0.3em] text-primary/80">NIZAAZ</span>
            </div>
          </div>
        )}
        <p className="text-primary/60 font-serif text-xs tracking-[0.2em] uppercase">{product.name}</p>
      </div>
    </div>
  );
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className="group"
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-card border border-border group-hover:border-primary/50 transition-colors duration-500 rounded-sm">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />

          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
              onError={() => setImgError(true)}
            />
          ) : (
            <motion.div
              className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
            >
              <ProductPlaceholder product={product} />
            </motion.div>
          )}
        </div>

        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-primary mb-2 font-medium">
            {product.category === "perfume" ? "Extrait de Parfum" : "Pure Attar"}
          </p>
          <h3 className="font-serif text-2xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground font-light">
            from AED {product.price}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
