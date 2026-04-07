import { useParams, useLocation, Link } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { getProductById, products } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { ChevronRight, Minus, Plus, ShoppingBag } from "lucide-react";

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const product = getProductById(params.id);
  const { addToCart } = useCart();
  const [, setLocation] = useLocation();
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Product not found.</p>
          <Link href="/" className="text-primary underline">
            Return home
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    setLocation("/checkout");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-28 pb-6 border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link
              href={`/category/${product.category === "perfume" ? "perfumes" : "attar"}`}
              className="hover:text-primary transition-colors"
            >
              {product.category === "perfume" ? "Perfumes" : "Attar"}
            </Link>
            <ChevronRight size={12} />
            <span className="text-primary">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-card border border-border overflow-hidden rounded-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid={`img-product-${product.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              {/* Floating tag */}
              <div className="absolute top-6 left-6 bg-background/80 backdrop-blur-sm border border-border px-4 py-2">
                <p className="text-xs uppercase tracking-widest text-primary">
                  {product.category === "perfume" ? "Extrait de Parfum" : "Pure Attar"}
                </p>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="lg:pt-8"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4 font-medium">
                {product.category === "perfume" ? "Modern Perfume" : "Traditional Attar"}
              </p>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light mb-4">
                {product.name}
              </h1>
              <div className="w-12 h-px bg-primary mb-8" />

              <p className="text-muted-foreground font-light leading-relaxed text-lg mb-10">
                {product.description}
              </p>

              {/* Fragrance Notes */}
              <div className="mb-10">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Fragrance Notes
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="px-4 py-1.5 border border-border text-xs uppercase tracking-widest text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Size
                </p>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      data-testid={`button-size-${size}`}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 text-sm uppercase tracking-widest border transition-all duration-300 ${
                        selectedSize === size
                          ? "border-primary text-primary bg-primary/10"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="font-serif text-4xl text-foreground">AED {product.price}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  / {selectedSize}
                </span>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-10">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Qty</p>
                <div className="flex items-center border border-border">
                  <button
                    data-testid="button-qty-minus"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors border-r border-border"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-6 py-3 text-foreground font-light min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    data-testid="button-qty-plus"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors border-l border-border"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  data-testid="button-add-to-cart"
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-3 px-8 py-4 border text-sm uppercase tracking-widest transition-all duration-500 ${
                    added
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  <ShoppingBag size={16} />
                  {added ? "Added!" : "Add to Cart"}
                </button>
                <button
                  data-testid="button-buy-now"
                  onClick={handleBuyNow}
                  className="flex-1 px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-sm uppercase tracking-widest"
                >
                  Buy Now
                </button>
              </div>

              {/* Assurance */}
              <div className="mt-10 pt-8 border-t border-border grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Free Shipping", sub: "Orders over AED 300" },
                  { label: "Authentic", sub: "100% pure ingredients" },
                  { label: "Returns", sub: "14 day policy" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs uppercase tracking-widest text-foreground mb-1">{item.label}</p>
                    <p className="text-xs text-muted-foreground font-light">{item.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-20 bg-card/20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">You May Also Like</p>
              <h2 className="font-serif text-4xl text-foreground font-light">
                Continue Exploring
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
