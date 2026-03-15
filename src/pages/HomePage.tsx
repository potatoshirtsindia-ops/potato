import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/hero-right.jpg";
import category1 from "@/assets/category-1.jpg";
import category2 from "@/assets/category-2.jpg";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Loader2 } from "lucide-react";

const CATEGORIES = [
  "OUTERWEAR",
  "KNITWEAR",
  "ACCESSORIES",
  "ESSENTIALS",
  "FOOTWEAR",
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] as const } },
};

export default function HomePage() {
  const { products, loading } = useProducts(8);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <CartDrawer />

      {/* Hero */}
      <section className="h-svh grid grid-cols-1 md:grid-cols-2 relative">
        <div className="relative overflow-hidden">
          <img src={heroLeft} alt="Editorial fashion" className="w-full h-full object-cover" />
        </div>
        <div className="relative overflow-hidden hidden md:block">
          <img src={heroRight} alt="Editorial fashion" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 flex items-end p-6 md:p-12 pb-16 mix-blend-difference pointer-events-none">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}>
            <h1 className="font-display text-hero font-black uppercase tracking-tighter">
              POTATO<br />SHIRTS
            </h1>
            <p className="label-caps text-foreground/60 mt-4 max-w-sm">
              A WELL-ARRANGED MIXTURE OF VISUAL AND TEXTILE TO MAKE THE STATEMENT PERMANENT.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-6 right-6 md:right-12 pointer-events-none">
          <p className="font-display text-[8vw] md:text-[6vw] font-black tracking-tighter opacity-30">2026</p>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-accent text-accent-foreground py-4 overflow-hidden whitespace-nowrap">
        <div className="animate-marquee inline-flex gap-12">
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="font-display text-xl md:text-2xl font-black tracking-tighter">
              NEW DROP — ACQUIRE NOW — FREE SHIPPING — NEW DROP — ACQUIRE NOW —
            </span>
          ))}
        </div>
      </div>

      {/* Shop by Categories */}
      <section className="py-[15vh] px-6 md:px-12">
        <h2 className="font-display text-section font-black tracking-tighter text-center mb-16">
          SHOP BY CATEGORIES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="aspect-[3/4] overflow-hidden">
            <img src={category1} alt="Category" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          </div>
          <div className="flex flex-col gap-4 justify-center py-8">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to="/collections"
                className="font-display text-xl md:text-2xl font-black tracking-tighter hover:text-accent transition-colors duration-200 border-b border-foreground/[0.15] pb-3"
              >
                {cat}
              </Link>
            ))}
          </div>
          <div className="aspect-[3/4] overflow-hidden">
            <img src={category2} alt="Category" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-[15vh] px-6 md:px-12">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-display text-section font-black tracking-tighter">THE DROP</h2>
          <Link to="/collections" className="label-caps text-muted-foreground hover:text-foreground transition-colors border-b border-foreground/[0.15] pb-1">
            VIEW ALL
          </Link>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl font-black tracking-tighter text-muted-foreground">NO PRODUCTS FOUND</p>
            <p className="label-caps text-muted-foreground mt-2">ADD PRODUCTS TO YOUR SHOPIFY STORE TO DISPLAY THEM HERE.</p>
          </div>
        ) : (
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {products.map((product) => (
              <motion.div key={product.node.id} variants={fadeUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* Brand Statement */}
      <section className="bg-secondary py-[15vh] px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-8">
            <span className="font-display text-accent-foreground text-2xl font-black">✦</span>
          </div>
          <blockquote className="font-display text-xl md:text-3xl font-black tracking-tighter leading-tight uppercase">
            "WE PRIDE OURSELVES ON YOUR TRUSTED AND DEDICATED PARTNERS IN THE EXCEPTIONAL, AND INSPIRATIONAL ENVIRONMENTS. OUR MISSION IS BRING YOUR VISION TO LIFE."
          </blockquote>
        </div>
      </section>

      {/* Neon Banner */}
      <section className="bg-accent text-accent-foreground py-[15vh] px-6 md:px-12 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="font-display text-hero font-black tracking-tighter uppercase">
            STYLE SCOUT<br />ENHANCE
          </h2>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[15vh] px-6 md:px-12 text-center">
        <h2 className="font-display text-hero font-black tracking-tighter uppercase mb-8">DRESS TO IMPRESS</h2>
        <Link
          to="/collections"
          className="inline-block border border-foreground px-12 py-5 font-display text-sm font-bold tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-colors duration-200"
        >
          VIEW DROP
        </Link>
      </section>

      <Footer />
    </div>
  );
}
