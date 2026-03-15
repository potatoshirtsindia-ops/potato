import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as const } },
};

export default function CollectionsPage() {
  const { products, loading } = useProducts(50);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <CartDrawer />

      <div className="pt-16">
        <section className="py-[10vh] px-6 md:px-12">
          <h1 className="font-display text-section font-black tracking-tighter uppercase mb-2">ALL PRODUCTS</h1>
          <p className="label-caps text-muted-foreground">{products.length} ITEMS</p>
        </section>

        <section className="px-6 md:px-12 pb-[15vh]">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-2xl font-black tracking-tighter text-muted-foreground">NO PRODUCTS FOUND</p>
              <p className="label-caps text-muted-foreground mt-2">ADD PRODUCTS TO YOUR SHOPIFY STORE.</p>
            </div>
          ) : (
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6" variants={stagger} initial="hidden" animate="visible">
              {products.map(product => (
                <motion.div key={product.node.id} variants={fadeUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}
