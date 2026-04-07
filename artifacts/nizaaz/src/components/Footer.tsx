import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-[0.2em] text-foreground font-light">
                NIZAAZ
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed font-light">
              Rooted in the ancient traditions of Middle Eastern perfumery, Nizaaz crafts sensory experiences for the true connoisseur. From pure attar distillations to complex modern Extraits de Parfum.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-foreground mb-6 tracking-wider">COLLECTIONS</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/category/attar" className="text-muted-foreground hover:text-primary transition-colors font-light">
                  Traditional Attar
                </Link>
              </li>
              <li>
                <Link href="/category/perfumes" className="text-muted-foreground hover:text-primary transition-colors font-light">
                  Modern Perfumes
                </Link>
              </li>
              <li>
                <Link href="/category/discovery" className="text-muted-foreground hover:text-primary transition-colors font-light">
                  Discovery Sets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-foreground mb-6 tracking-wider">ATELIER</h4>
            <ul className="space-y-4">
              <li>
                <span className="text-muted-foreground font-light block">Dubai Design District</span>
                <span className="text-muted-foreground font-light block">Building 4, Studio 204</span>
                <span className="text-muted-foreground font-light block">Dubai, UAE</span>
              </li>
              <li>
                <a href="mailto:concierge@nizaaz.com" className="text-primary hover:text-primary/80 transition-colors font-light">
                  concierge@nizaaz.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-light">
            &copy; {new Date().getFullYear()} Nizaaz Parfums. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground font-light">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
