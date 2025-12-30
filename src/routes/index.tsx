import { useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"

import type { Product } from "@/api/product"
import { fetchProducts } from "@/api/product"
import { ProductCard } from "@/components/ProductCard"
// import { start } from "repl"

export const Route = createFileRoute("/")({
  component: Home
})

function Home() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts
  })

  const [selectedCategories, setSelectedCategories] = useState<Array<string>>([])
  const [selectedRating, setSelectedRating] = useState<number | null>(null)

  const [searchTerm, setSearchTerm] = useState<string>("")
  const [sortBy, setSortBy] = useState<string>("default")

  const [cart, setCart] = useState<Array<Product>>([])
  const [wishlist, setWishlist] = useState<Array<Product>>([])

  const categories: Array<string> = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing"
  ]

 const ratings: Array<number> = [4, 3, 2, 1]


  // 🛒 Add to Cart
  const addToCart = (product: Product) => {
    setCart(prev =>
      prev.some(p => p.id === product.id)
        ? prev
        : [...prev, product]
    )
  }

  // ❤️ Wishlist Toggle
  const toggleWishlist = (product: Product) => {
    setWishlist(prev =>
      prev.some(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    )
  }

  const filteredProducts = useMemo(() => {
    let result = data.filter(p => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(p.category)

      const searchMatch = p.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

           const ratingMatch =
      selectedRating === null ||
      p.rating.rate >= selectedRating

    return categoryMatch && searchMatch && ratingMatch
  })
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price)
    }

    if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price)
    }

    if (sortBy === "rating-high") {
      result = [...result].sort(
        (a, b) => b.rating.rate - a.rating.rate
      )
    }

    if (sortBy === "name-asc") {
      result = [...result].sort((a, b) =>
        a.title.localeCompare(b.title)
      )
    }

    return result
  }, [data, selectedCategories, searchTerm, sortBy, selectedRating])

  if (isLoading) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex gap-6 mb-6 text-sm">
        <span>🛒 Cart: {cart.length}</span>
        <span>❤️ Wishlist: {wishlist.length}</span>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="w-64 border rounded-xl p-4">
          <h2 className="font-semibold mb-4">Categories</h2>
          {categories.map(cat => (
            <label key={cat} className="flex gap-2 text-sm mb-1">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() =>
                  setSelectedCategories(prev =>
                    prev.includes(cat)
                      ? prev.filter(c => c !== cat)
                      : [...prev, cat]
                  )
                }
              />
              {cat}
            </label>
          ))}

          {/* Minimum Rating */}
<h2 className="font-semibold mt-4 mb-2">
  Minimum Rating
</h2>

{ratings.map(r => (
  <label
    key={r}
    className="flex items-center gap-2 text-sm mb-1 cursor-pointer"
  >
    <input
      type="checkbox"
      checked={selectedRating === r}
      onChange={() =>
        setSelectedRating(prev =>
          prev === r ? null : r
        )
      }
    />

    <span className="flex items-center gap-1">
      {/* Filled Stars */}
      <span className="text-yellow-400">
        {"★".repeat(r)}
      </span>

      {/* Empty Stars */}
      <span className="text-gray-300">
        {"★".repeat(4 - r)}
      </span>

      <span className="ml-1 text-gray-700">
        {r} + star
      </span>
    </span>
  </label>
))}

        </aside>





        {/* Products */}
        <main className="flex-1">
          {/* Search + Sort */}
          <div className="flex gap-4 mb-4">
            <input
              className="flex-1 border rounded-lg px-4 py-2 text-sm"
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />

            <select
              className="w-56 border rounded-lg px-3 py-2 text-sm"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating-high">
                Rating: High to Low
              </option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <p className="mb-4 text-sm text-gray-500">
            {filteredProducts.length} products found
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.some(
                  p => p.id === product.id
                )}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
