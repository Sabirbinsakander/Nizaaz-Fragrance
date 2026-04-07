import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { CheckCircle, CreditCard, Lock, Truck } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(9, "Enter a valid phone number"),
  address: z.string().min(5, "Street address is required"),
  city: z.string().min(2, "City is required"),
  country: z.string().min(2, "Country is required"),
  cardNumber: z.string().regex(/^\d{4} \d{4} \d{4} \d{4}$/, "Enter a valid card number"),
  expiryDate: z.string().regex(/^\d{2}\/\d{2}$/, "Enter MM/YY format"),
  cvv: z.string().regex(/^\d{3,4}$/, "Enter 3-4 digit CVV"),
  cardName: z.string().min(2, "Name on card is required"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 4)
    .replace(/(\d{2})(?=\d)/, "$1/");
}

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber] = useState(() => Math.floor(Math.random() * 90000) + 10000);

  const shipping = total >= 300 ? 0 : 25;
  const grandTotal = total + shipping;

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "United Arab Emirates",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardName: "",
    },
  });

  const onSubmit = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-lg"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3, stiffness: 150 }}
              className="flex justify-center mb-8"
            >
              <CheckCircle size={64} className="text-primary" strokeWidth={1} />
            </motion.div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">Order Confirmed</p>
            <h1 className="font-serif text-5xl text-foreground font-light mb-6">Thank You</h1>
            <div className="w-12 h-px bg-primary mx-auto mb-8" />
            <p className="text-muted-foreground font-light leading-relaxed mb-4">
              Your order <span className="text-foreground font-medium">#{orderNumber}</span> has been received. We are preparing your fragrance with the care it deserves.
            </p>
            <p className="text-muted-foreground font-light mb-12">
              A confirmation has been sent to your email. Expect delivery within 3-5 business days.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 text-xs uppercase tracking-widest"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty.</p>
          <Link href="/" className="text-primary underline">
            Return home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Final Step</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light">Checkout</h1>
            <div className="w-12 h-px bg-primary mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
            {/* Form */}
            <div className="lg:col-span-3">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                  {/* Shipping */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Truck size={18} className="text-primary" />
                      <h2 className="font-serif text-2xl text-foreground">Shipping Information</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              First Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-first-name"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="Khalid"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Last Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-last-name"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="Al-Rashidi"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="email"
                                data-testid="input-email"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="your@email.com"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Phone
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="tel"
                                data-testid="input-phone"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="+971 50 000 0000"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem className="col-span-2">
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Street Address
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-address"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="Apt 204, Building 7, Downtown"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              City
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-city"
                                className="bg-card border-border focus:border-primary rounded-none"
                                placeholder="Dubai"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Country
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-country"
                                className="bg-card border-border focus:border-primary rounded-none"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard size={18} className="text-primary" />
                      <h2 className="font-serif text-2xl text-foreground">Payment Details</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem className="col-span-2">
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Card Number
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-card-number"
                                className="bg-card border-border focus:border-primary rounded-none font-mono"
                                placeholder="0000 0000 0000 0000"
                                maxLength={19}
                                onChange={(e) =>
                                  field.onChange(formatCardNumber(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cardName"
                        render={({ field }) => (
                          <FormItem className="col-span-2">
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Name on Card
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-card-name"
                                className="bg-card border-border focus:border-primary rounded-none uppercase"
                                placeholder="KHALID AL-RASHIDI"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="expiryDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              Expiry Date
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                data-testid="input-expiry"
                                className="bg-card border-border focus:border-primary rounded-none font-mono"
                                placeholder="MM/YY"
                                maxLength={5}
                                onChange={(e) =>
                                  field.onChange(formatExpiry(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cvv"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                              CVV
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="password"
                                data-testid="input-cvv"
                                className="bg-card border-border focus:border-primary rounded-none font-mono"
                                placeholder="•••"
                                maxLength={4}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock size={12} className="text-primary" />
                    <span>Your payment information is encrypted and secure.</span>
                  </div>

                  <button
                    type="submit"
                    data-testid="button-place-order"
                    disabled={form.formState.isSubmitting}
                    className="w-full py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-sm uppercase tracking-widest disabled:opacity-70"
                  >
                    {form.formState.isSubmitting ? "Processing..." : `Place Order — AED ${grandTotal}`}
                  </button>
                </form>
              </Form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border p-8 sticky top-28">
                <h2 className="font-serif text-2xl text-foreground mb-8">Your Order</h2>

                <div className="space-y-6 mb-8">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-4"
                      >
                        <div className="w-16 h-20 bg-background border border-border overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-serif text-foreground text-sm">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground font-light mt-0.5">
                            {item.size} · Qty {item.quantity}
                          </p>
                          <p className="text-sm text-foreground mt-2">
                            AED {item.product.price * item.quantity}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="space-y-3 border-t border-border pt-6">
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
                  <div className="flex justify-between pt-3 border-t border-border">
                    <span className="font-serif text-lg text-foreground">Total</span>
                    <span className="font-serif text-xl text-foreground">AED {grandTotal}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
