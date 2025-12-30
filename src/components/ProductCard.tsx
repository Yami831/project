import { Heart, ShoppingCart } from "lucide-react"
import type { Product } from "@/api/product"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  isWishlisted: boolean
}

export function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}: ProductCardProps) {
  return (
    <div className="relative bg-white border rounded-xl p-4">
      {/* Wishlist */}
      <button
        onClick={() => onToggleWishlist(product)}
        className="absolute top-3 right-3"
      >
        <Heart
          className={`h-5 w-5 ${
            isWishlisted
              ? "fill-black text-black"
              : "text-gray-400"
          }`}
        />
      </button>

      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain mb-3"
      />

      <p className="text-sm font-medium line-clamp-2">
        {product.title}
      </p>

      <p className="mt-1 font-semibold">${product.price}</p>

      <p className="text-xs text-gray-500 mt-1">
        ⭐ {product.rating.rate}
      </p>

      <button
        onClick={() => onAddToCart(product)}
        className="mt-3 w-full bg-black text-white py-2 rounded-lg flex items-center justify-center gap-2 text-sm"
      >
        <ShoppingCart size={16} />
        Add to Cart
      </button>
    </div>
  )
}
