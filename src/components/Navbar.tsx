import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { useState } from "react";

const NAV_LINKS = [
{ label: "SHOP", to: "/collections" },
{ label: "ABOUT", to: "/about" }];


export function Navbar() {
  const items = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-foreground/[0.15] backdrop-blur-md bg-background/50">
        <div className="flex items-center justify-between px-6 md:px-12 h-16">
          <button onClick={() => setMenuOpen(true)} className="label-caps flex items-center gap-2 md:hidden">
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) =>
            <Link key={link.to} to={link.to} className="label-caps text-foreground/70 hover:text-foreground transition-colors duration-200">
                {link.label}
              </Link>
            )}
          </div>

          <Link to="/" className="font-display text-lg md:text-xl font-black tracking-tighter absolute left-1/2 -translate-x-1/2">
            POTATO SHIRTS 
          </Link>

          <div className="flex items-center gap-4">
            <button className="text-foreground/70 hover:text-foreground transition-colors duration-200">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setOpen(true)} className="relative text-foreground/70 hover:text-foreground transition-colors duration-200">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 &&
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold w-4 h-4 flex items-center justify-center">
                  {totalItems}
                </span>
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen &&
      <div className="fixed inset-0 z-[60] bg-background flex flex-col">
          <div className="flex items-center justify-between px-6 h-16 border-b border-foreground/[0.15]">
            <span className="font-display text-lg font-black tracking-tighter">POTATO SHIRTS</span>
            <button onClick={() => setMenuOpen(false)}><X className="w-6 h-6" /></button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8">
            {NAV_LINKS.map((link) =>
          <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="font-display text-4xl font-black tracking-tighter hover:text-accent transition-colors">
                {link.label}
              </Link>
          )}
          </div>
        </div>
      }
    </>);

}