import { Link } from "react-router-dom";

const FOOTER_LINKS = [
{ label: "SHOP", to: "/collections" },
{ label: "ABOUT", to: "/about" }];


const SOCIAL_LINKS = ["INSTAGRAM", "TWITTER", "TIKTOK"];

export function Footer() {
  return (
    <footer className="border-t border-foreground/[0.15]">
      <div className="px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl font-black tracking-tighter mb-6">POTATO SHIRTS</h3>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-xs">
              EDITORIAL FASHION. UNCOMPROMISING DESIGN. MADE FOR THOSE WHO REFUSE TO BLEND IN.
            </p>
          </div>
          <div>
            <p className="label-caps text-muted-foreground mb-4">NAVIGATION</p>
            <div className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) =>
              <Link key={link.to} to={link.to} className="label-caps text-foreground/70 hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              )}
            </div>
          </div>
          <div>
            <p className="label-caps text-muted-foreground mb-4">FOLLOW</p>
            <div className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((s) =>
              <span key={s} className="label-caps text-foreground/70 hover:text-foreground transition-colors cursor-pointer">
                  {s}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-foreground/[0.15] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="label-caps text-muted-foreground">© 2026 POTATO SHIRTS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span className="label-caps text-muted-foreground hover:text-foreground cursor-pointer transition-colors">PRIVACY</span>
            <span className="label-caps text-muted-foreground hover:text-foreground cursor-pointer transition-colors">TERMS</span>
          </div>
        </div>
      </div>
    </footer>);

}