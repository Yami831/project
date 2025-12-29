import { Star } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Card, CardContent } from '@/components/ui/card'

export function ProductCard({ product }: { product: any }) {
  return (
    <Link
      to="/product/$productId"
      params={{ productId: product.id }}
    >
      <Card className="hover:shadow-lg transition cursor-pointer">
        <CardContent className="p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-48 w-full object-contain"
          />

          <p className="mt-2 text-xs text-muted-foreground">
            {product.category}
          </p>

          <h3 className="text-sm font-medium line-clamp-2">
            {product.title}
          </h3>

          <div className="flex items-center gap-1 mt-1">
            {Array(5).fill(0).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(product.rating.rate)
                    ? 'fill-yellow-400 stroke-yellow-400'
                    : 'stroke-gray-300'
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground">
              ({product.rating.count})
            </span>
          </div>

          <p className="font-bold mt-2">${product.price}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
