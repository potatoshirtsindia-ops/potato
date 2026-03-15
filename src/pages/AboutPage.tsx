import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Link } from "react-router-dom";
import heroLeft from "@/assets/hero-left.jpg";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <CartDrawer />

      <div className="pt-16">
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
          <div className="aspect-[3/4] md:aspect-auto overflow-hidden">
            <img src={heroLeft} alt="About Potato Shirts" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 md:px-16 py-16">
            <p className="label-caps text-muted-foreground mb-6">ABOUT US</p>
            <h1 className="font-display text-section font-black tracking-tighter uppercase mb-8">
              THE ARCHIVE
            </h1>
            <div className="space-y-6 font-mono text-sm text-muted-foreground leading-relaxed max-w-lg">
              <p>
                POTATO SHIRTS WAS FOUNDED ON THE PRINCIPLE THAT FASHION IS NOT DECORATION — IT IS ARCHITECTURE FOR THE BODY. EVERY GARMENT IS ENGINEERED, NOT MERELY DESIGNED.
              </p>
              <p>
                WE SOURCE THE FINEST MATERIALS FROM SPECIALIZED MILLS ACROSS PORTUGAL, JAPAN, AND ITALY. EACH PIECE UNDERGOES RIGOROUS QUALITY CONTROL TO MEET OUR EXACTING STANDARDS.
              </p>
              <p>
                OUR COMMITMENT: HEAVYWEIGHT CONSTRUCTION. ZERO COMPROMISE. GARMENTS THAT OUTLAST SEASONS AND DEFY TRENDS.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-block border border-foreground px-10 py-4 mt-10 font-display text-sm font-bold tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-colors duration-200 self-start"
            >
              VIEW DROP
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
