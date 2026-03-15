import { Link } from "react-router-dom";
import { type ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

interface ProductCardProps {
  product: ShopifyProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore(s => s.addItem);
  const isLoading = useCartStore(s => s.isLoading);
  const setOpen = useCartStore(s => s.setOpen);
  const { node } = product;
  const image = node.images.edges[0]?.node;
  const secondImage = node.images.edges[1]?.node;
  const variant = node.variants.edges[0]?.node;
  const price = node.priceRange.minVariantPrice;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("ADDED TO BAG", {
      description: node.title,
      position: "top-center",
    });
    setOpen(true);
  };

  return (
    <Link to={`/product/${node.handle}`} className="group block">
      <div className="aspect-[3/4] overflow-hidden bg-secondary relative">
        {image && (
          <>
            <img
              src={image.url}
              alt={image.altText || node.title}
              className={`w-full h-full object-cover ${secondImage ? 'group-hover:opacity-0' : ''} transition-opacity duration-0`}
            />
            {secondImage && (
              <img
                src={secondImage.url}
                alt={secondImage.altText || node.title}
                className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-0"
              />
            )}
          </>
        )}
        <button
          onClick={handleAddToCart}
          disabled={isLoading || !variant}
          className="absolute bottom-0 left-0 right-0 bg-foreground text-background py-3 font-display text-xs font-bold tracking-[0.2em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-expo-out disabled:opacity-50"
        >
          ACQUIRE
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between">
        <h3 className="font-display text-sm font-bold tracking-tighter uppercase">{node.title}</h3>
        <span className="font-mono text-sm font-semibold shrink-0 ml-2">
          {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
        </span>
      </div>
    </Link>
  );
}
