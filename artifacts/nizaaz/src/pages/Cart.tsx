import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const [, setLocation] = useLocation();

  const shipping = total >= 300 ? 0 : 25;
  const grandTotal = total + shipping;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-14"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Your Selection</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light">
              Shopping Cart
            </h1>
            <div className="w-12 h-px bg-primary mt-6" />
          </motion.div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <ShoppingBag size={48} className="text-muted-foreground/30 mb-6" strokeWidth={1} />
              <p className="font-serif text-3xl text-muted-foreground font-light mb-4">
                Your cart is empty
              </p>
              <p className="text-muted-foreground font-light mb-10">
                Discover our collections and find your signature scent.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 text-xs uppercase tracking-widest"
              >
                Explore Collections
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-0 border-t border-border">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.4 }}
                      className="flex gap-6 py-8 border-b border-border"
                    >
                      <Link href={`/product/${item.product.id}`} className="flex-shrink-0">
                        <div className="w-28 h-36 bg-card border border-border overflow-hidden">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </Link>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-primary mb-1">
                            {item.product.category}
                          </p>
                          <Link href={`/product/${item.product.id}`}>
                            <h3 className="font-serif text-xl text-foreground hover:text-primary transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground font-light mt-1">
                            Size: {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-border">
                            <button
                              data-testid={`button-decrease-${item.id}`}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors border-r border-border disabled:opacity-30"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-4 py-2 text-sm text-foreground min-w-[40px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              data-testid={`button-increase-${item.id}`}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors border-l border-border"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="flex items-center gap-6">
                            <span className="font-serif text-xl text-foreground">
                              AED {item.product.price * item.quantity}
                            </span>
                            <button
                              data-testid={`button-remove-${item.id}`}
                              onClick={() => removeFromCart(item.id)}
                              className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <div className="pt-6 flex justify-between items-center">
                  <Link
                    href="/"
                    className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                  >
                    Continue Shopping
                  </Link>
                  <button
                    data-testid="button-clear-cart"
                    onClick={clearCart}
                    className="text-xs uppercase tracking-widest text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="bg-card border border-border p-8 sticky top-28"
                >
                  <h2 className="font-serif text-2xl text-foreground mb-8">Order Summary</h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-light">Subtotal</span>
                      <span className="text-foreground">AED {total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-light">Shipping</span>
                      <span className="text-foreground">
                        {shipping === 0 ? "Free" : `AED ${shipping}`}
                      </span>
                    </div>
                    {shipping === 0 && (
                      <p className="text-xs text-primary font-light">
                        Free shipping on orders over AED 300
                      </p>
                    )}
                    {shipping > 0 && (
                      <p className="text-xs text-muted-foreground font-light">
                        Add AED {300 - total} more for free shipping
                      </p>
                    )}
                    <div className="pt-4 border-t border-border flex justify-between">
                      <span className="font-serif text-lg text-foreground">Total</span>
                      <span className="font-serif text-xl text-foreground">AED {grandTotal}</span>
                    </div>
                  </div>

                  <button
                    data-testid="button-checkout"
                    onClick={() => setLocation("/checkout")}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-xs uppercase tracking-widest group"
                  >
                    Proceed to Checkout
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <p className="text-xs text-center text-muted-foreground font-light mt-6">
                    Secure payments. Your data is protected.
                  </p>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
