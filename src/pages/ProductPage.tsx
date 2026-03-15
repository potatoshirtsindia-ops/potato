import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface ProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { edges: Array<{ node: { url: string; altText: string | null } }> };
  variants: { edges: Array<{ node: { id: string; title: string; price: { amount: string; currencyCode: string }; availableForSale: boolean; selectedOptions: Array<{ name: string; value: string }> } }> };
  options: Array<{ name: string; values: string[] }>;
}

export default function ProductPage() {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ProductNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const addItem = useCartStore(s => s.addItem);
  const isLoading = useCartStore(s => s.isLoading);
  const setOpen = useCartStore(s => s.setOpen);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
        const p = data?.data?.productByHandle;
        setProduct(p);
        if (p?.options) {
          const defaults: Record<string, string> = {};
          p.options.forEach((opt: { name: string; values: string[] }) => {
            defaults[opt.name] = opt.values[0];
          });
          setSelectedOptions(defaults);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (handle) fetchProduct();
  }, [handle]);

  const selectedVariant = product?.variants.edges.find(v =>
    v.node.selectedOptions.every(o => selectedOptions[o.name] === o.value)
  )?.node;

  const handleAddToCart = async () => {
    if (!selectedVariant || !product) return;
    await addItem({
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions,
    });
    toast.success("ADDED TO BAG", { description: product.title, position: "top-center" });
    setOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar /><CartDrawer />
        <div className="flex items-center justify-center h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar /><CartDrawer />
        <div className="flex flex-col items-center justify-center h-screen gap-4">
          <p className="font-display text-3xl font-black tracking-tighter">PRODUCT NOT FOUND</p>
          <Link to="/" className="label-caps text-muted-foreground hover:text-foreground border-b border-foreground/[0.15] pb-1">BACK TO HOME</Link>
        </div>
      </div>
    );
  }

  const images = product.images.edges;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <CartDrawer />

      <div className="pt-16">
        <div className="px-6 md:px-12 py-6">
          <Link to="/collections" className="label-caps text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> BACK TO COLLECTION
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Images */}
          <div className="px-6 md:px-12">
            <div className="aspect-[3/4] overflow-hidden bg-secondary mb-4">
              {images[selectedImage] && (
                <img src={images[selectedImage].node.url} alt={images[selectedImage].node.altText || product.title} className="w-full h-full object-cover" />
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-4">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 flex-shrink-0 overflow-hidden border-2 ${i === selectedImage ? 'border-foreground' : 'border-transparent'}`}>
                    <img src={img.node.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="px-6 md:px-12 py-6 md:py-0">
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tighter uppercase">{product.title}</h1>
            <p className="font-mono text-2xl font-semibold mt-4">
              {selectedVariant?.price.currencyCode || product.priceRange.minVariantPrice.currencyCode}{" "}
              {parseFloat(selectedVariant?.price.amount || product.priceRange.minVariantPrice.amount).toFixed(2)}
            </p>

            {/* Options */}
            <div className="mt-8 space-y-6">
              {product.options.map(option => (
                <div key={option.name}>
                  <p className="label-caps text-muted-foreground mb-3">{option.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {option.values.map(value => (
                      <button
                        key={value}
                        onClick={() => setSelectedOptions(prev => ({ ...prev, [option.name]: value }))}
                        className={`px-5 py-3 border font-mono text-sm font-medium transition-colors duration-200 ${
                          selectedOptions[option.name] === value
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-foreground/[0.15] hover:border-foreground'
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isLoading || !selectedVariant?.availableForSale}
              className="w-full bg-accent text-accent-foreground py-5 mt-8 font-display text-lg font-black tracking-tighter uppercase hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : !selectedVariant?.availableForSale ? "SOLD OUT" : "ACQUIRE"}
            </button>

            {product.description && (
              <div className="mt-8 pt-8 border-t border-foreground/[0.15]">
                <p className="label-caps text-muted-foreground mb-3">DESCRIPTION</p>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
