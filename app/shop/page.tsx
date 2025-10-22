"use client"

import Link from "next/link"
import { ShoppingCart, Search, Menu, X, ChevronDown, Eye, Heart } from "lucide-react"
import { useState, useMemo } from "react"

export default function ShopPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [searchQuery, setSearchQuery] = useState("")
  const [quickViewId, setQuickViewId] = useState<number | null>(null)
  const [wishlist, setWishlist] = useState<number[]>([])

  // Product Data (unchanged)
  const allProducts = [ { id: 1, name: "Premium Leather Bag", price: 299, originalPrice: 349, image: "\luxury-leather-bag.png", category: "Accessories", rating: 4.8, reviews: 124, stock: 12, badge: "Sale", description: "Handcrafted Italian leather bag with premium finishing", colors: ["Black", "Brown", "Tan"], material: "Genuine Italian Leather", dimensions: "35cm x 28cm x 12cm", }, { id: 2, name: "Silk Scarf Collection", price: 89, originalPrice: 89, image: "/elegant-silk-scarf.png", category: "Fashion", rating: 4.6, reviews: 89, stock: 25, badge: "Popular", description: "100% pure silk scarves with vibrant patterns", colors: ["Navy", "Burgundy", "Cream"], material: "100% Mulberry Silk", dimensions: "180cm x 90cm", }, { id: 3, name: "Designer Sunglasses", price: 199, originalPrice: 199, image: "/luxury-sunglasses.png", category: "Eyewear", rating: 4.9, reviews: 156, stock: 8, badge: "New", description: "UV protection with premium acetate frames", colors: ["Black", "Tortoise", "Gold"], material: "Acetate & Stainless Steel", dimensions: "140mm x 50mm", }, { id: 4, name: "Premium Watch", price: 599, originalPrice: 699, image: "/luxury-watch.jpg", category: "Watches", rating: 4.7, reviews: 203, stock: 5, badge: "Sale", description: "Swiss-inspired automatic movement with sapphire crystal", colors: ["Silver", "Gold", "Rose Gold"], material: "Stainless Steel", dimensions: "42mm diameter", }, { id: 5, name: "Cashmere Sweater", price: 249, originalPrice: 249, image: "\luxury-cashmere-sweater.png", category: "Fashion", rating: 4.8, reviews: 95, stock: 15, badge: "Popular", description: "100% pure cashmere with luxurious softness", colors: ["Cream", "Grey", "Black"], material: "100% Cashmere", dimensions: "Available in XS-XL", }, { id: 6, name: "Gold Bracelet", price: 449, originalPrice: 449, image: "\luxury-gold-bracelet.jpg", category: "Jewelry", rating: 4.9, reviews: 142, stock: 10, badge: null, description: "18K gold-plated with adjustable sizing", colors: ["Gold", "Rose Gold"], material: "18K Gold Plated", dimensions: "Adjustable 16-20cm", }, { id: 7, name: "Leather Wallet", price: 129, originalPrice: 129, image: "\luxury-leather-wallet.png", category: "Accessories", rating: 4.7, reviews: 178, stock: 30, badge: "Popular", description: "RFID-protected genuine leather wallet", colors: ["Black", "Brown", "Cognac"], material: "Full Grain Leather", dimensions: "11cm x 9cm x 2cm", }, { id: 8, name: "luxury Store", price: 79, originalPrice: 99, image: "\luxury-store-interior.png", category: "Home", rating: 4.6, reviews: 67, stock: 20, badge: "Sale", description: "Hypoallergenic silk pillowcase for better sleep", colors: ["White", "Ivory", "Blush"], material: "100% Mulberry Silk", dimensions: "50cm x 75cm", }, { id: 9, name: "Designer Heels", price: 399, originalPrice: 399, image: "\luxury-designer-heels.jpg", category: "Fashion", rating: 4.8, reviews: 112, stock: 7, badge: "New", description: "Handcrafted Italian leather heels with comfort padding", colors: ["Black", "Red", "Nude"], material: "Italian Leather", dimensions: "Available in 35-42", }, { id: 10, name: "Pearl Necklace", price: 329, originalPrice: 329, image: "\nnecklace.jpg", category: "Jewelry", rating: 4.9, reviews: 189, stock: 6, badge: "Popular", description: "Freshwater pearl necklace with 14K gold clasp", colors: ["White", "Black", "Golden"], material: "Freshwater Pearl & 14K Gold", dimensions: "45cm length", }, { id: 11, name: "Luxury Candle", price: 65, originalPrice: 65, image: "\candles.jpg", category: "Home", rating: 4.7, reviews: 234, stock: 40, badge: null, description: "Hand-poured soy candle with natural fragrance", colors: ["Vanilla", "Rose", "Lavender"], material: "100% Soy Wax", dimensions: "200g", }, { id: 12, name: "Silk Eye Mask", price: 45, originalPrice: 45, image: "\silk-eye.jpg", category: "Accessories", rating: 4.5, reviews: 56, stock: 35, badge: null, description: "Gentle silk eye mask for better sleep quality", colors: ["Black", "Blush", "Lavender"], material: "100% Mulberry Silk", dimensions: "One size fits all", }, ]
  const categories = ["all", "Fashion", "Accessories", "Jewelry", "Watches", "Eyewear", "Home"]

  const filteredProducts = useMemo(() => {
    const filtered = allProducts.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesPrice && matchesSearch
    })

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        break
    }

    return filtered
  }, [selectedCategory, priceRange, searchQuery, sortBy])

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const getBadgeColor = (badge: string | null) => {
    switch (badge) {
      case "Sale":
        return "bg-red-500/20 text-red-600 border border-red-500/30"
      case "New":
        return "bg-blue-500/20 text-blue-600 border border-blue-500/30"
      case "Popular":
        return "bg-amber-500/20 text-amber-600 border border-amber-500/30"
      default:
        return ""
    }
  }

  const getColorValue = (color: string) => {
    const colorMap: Record<string, string> = {
      Black: "#000000",
      White: "#ffffff",
      Brown: "#8B4513",
      Gold: "#FFD700",
      "Rose Gold": "#B76E79",
      Silver: "#C0C0C0",
      Navy: "#001F3F",
      Burgundy: "#800020",
      Cream: "#FFFDD0",
      Grey: "#808080",
      Red: "#FF0000",
      Nude: "#E8B4A8",
      Tortoise: "#CC7722",
      Tan: "#D2B48C",
      Cognac: "#A0522D",
      Blush: "#FFB6C1",
      Lavender: "#E6E6FA",
      Ivory: "#FFFFF0",
      Vanilla: "#F3E5AB",
      Rose: "#FF007F",
    }
    return colorMap[color] || "#999999"
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
    

      {/* Page Header */}
      <section className="bg-gradient-to-br from-secondary via-background to-secondary border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-2">Shop Our Collection</h1>
          <p className="text-xl text-muted-foreground">
            Discover {filteredProducts.length} premium products curated just for you
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6 lg:mb-0">
                <h2 className="text-xl font-bold text-foreground">Filters</h2>
                <button className="lg:hidden" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                  <ChevronDown size={20} className={`transition-transform ${isFilterOpen ? "rotate-180" : ""}`} />
                </button>
              </div>

              {isFilterOpen && (
                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Category</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <label key={category} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={category}
                            checked={selectedCategory === category}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-4 h-4 accent-primary"
                          />
                          <span className="capitalize">{category === "all" ? "All Products" : category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Price Range</h3>
                    <div className="space-y-3">
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                        className="w-full accent-primary"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    className="w-full px-4 py-2 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors font-medium"
                    onClick={() => {
                      setSelectedCategory("all")
                      setPriceRange([0, 1000])
                      setSearchQuery("")
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group">
                    <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col border border-border">
                      {/* Product Image */}
                      <div className="relative h-64 overflow-hidden rounded-t-lg bg-background">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                        />

                        {/* Badge */}
                        {product.badge && (
                          <div
                            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(
                              product.badge
                            )}`}
                          >
                            {product.badge}
                          </div>
                        )}

                        {/* Stock */}
                        <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur px-2 py-1 rounded text-xs font-medium text-foreground">
                          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-4 flex-1 flex flex-col">
                        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                        <Link href={`/product/${product.id}`} className="group/link">
                          <h3 className="text-lg font-semibold mb-2 group-hover/link:text-primary transition-colors line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

                        <div className="flex items-center gap-2 mb-3 text-sm">
                          <span className="text-amber-500 font-semibold">{product.rating}</span>
                          <span className="text-muted-foreground">({product.reviews})</span>
                        </div>

                        <div className="flex items-center gap-2 mt-auto mb-3">
                          <p className="text-xl font-bold text-foreground">${product.price}</p>
                          {product.originalPrice > product.price && (
                            <p className="text-sm text-muted-foreground line-through">${product.originalPrice}</p>
                          )}
                        </div>

                        <div className="space-y-2 mb-3">
                          <p className="text-xs text-muted-foreground font-medium">Material: {product.material}</p>
                          <div className="flex gap-2">
                            {product.colors.slice(0, 3).map((color, idx) => (
                              <div
                                key={idx}
                                className="w-4 h-4 rounded-full border border-border"
                                title={color}
                                style={{ backgroundColor: getColorValue(color) }}
                              />
                            ))}
                            {product.colors.length > 3 && (
                              <div className="text-xs text-muted-foreground flex items-center">
                                +{product.colors.length - 3}
                              </div>
                            )}
                          </div>
                        </div>

                        <Link href={`/product/${product.id}`} className="w-full mt-auto">
                          <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium cursor-pointer">
                            View Details
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 w-full text-muted-foreground">
                <p className="text-lg mb-4">No products found matching your filters.</p>
                <button
                  className="px-6 py-2 border border-border rounded-lg hover:bg-secondary transition-colors font-medium"
                  onClick={() => {
                    setSelectedCategory("all")
                    setPriceRange([0, 1000])
                    setSearchQuery("")
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 px-4 sm:px-6 lg:px-8 mt-20 text-muted-foreground">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">LUXE</h3>
            <p>Premium curated collection for modern living</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="hover:text-primary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=accessories" className="hover:text-primary transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/shop?category=fashion" className="hover:text-primary transition-colors">
                  Fashion
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-primary transition-colors">
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 LUXE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
