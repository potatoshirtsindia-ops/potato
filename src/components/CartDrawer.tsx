import { useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, Trash2, ExternalLink, Loader2, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

export function CartDrawer() {
  const { items, isLoading, isSyncing, isOpen, setOpen, updateQuantity, removeItem, getCheckoutUrl, syncCart } = useCartStore();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);

  useEffect(() => { if (isOpen) syncCart(); }, [isOpen, syncCart]);

  const handleCheckout = () => {
    const checkoutUrl = getCheckoutUrl();
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank');
      setOpen(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full md:w-[450px] bg-background border-l border-foreground/[0.15] flex flex-col h-full p-0">
        <SheetHeader className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-foreground/[0.15]">
          <SheetTitle className="font-display text-2xl font-black tracking-tighter">BAG ({totalItems})</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col flex-1 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="font-display text-3xl font-black tracking-tighter text-muted-foreground">EMPTY</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4 border-b border-foreground/[0.15] pb-6">
                      <div className="w-20 h-28 bg-secondary overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img src={item.product.node.images.edges[0].node.url} alt={item.product.node.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-sm font-bold tracking-tighter uppercase truncate">{item.product.node.title}</h4>
                        <p className="label-caps text-muted-foreground mt-1">{item.selectedOptions.map(o => o.value).join(' / ')}</p>
                        <p className="font-mono text-sm font-semibold mt-2">{item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-7 h-7 border border-foreground/[0.15] flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-mono">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-7 h-7 border border-foreground/[0.15] flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                            <Plus className="w-3 h-3" />
                          </button>
                          <button onClick={() => removeItem(item.variantId)} className="ml-auto text-muted-foreground hover:text-foreground transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 border-t border-foreground/[0.15] p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="label-caps">TOTAL</span>
                  <span className="font-mono text-xl font-bold">{items[0]?.price.currencyCode || '$'} {totalPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={items.length === 0 || isLoading || isSyncing}
                  className="w-full bg-accent text-accent-foreground py-5 font-display text-lg font-black tracking-tighter uppercase hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoading || isSyncing ? <Loader2 className="w-5 h-5 animate-spin" /> : <><ExternalLink className="w-5 h-5" /> CHECKOUT</>}
                </button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
