"use client"

import Link from "next/link"
import { ShoppingCart, Search, Menu, X, Heart, Share2, Star } from "lucide-react"
import { useState } from "react"
import React from "react"
import { useCart } from "@/lib/cart-context"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  const { addToCart, cartCount } = useCart()

  const products: Record<string, any> = {
  "1": {
    id: 1,
    name: "Premium Leather Bag",
    price: 299,
    originalPrice: 349,
    images: ["/luxury-leather-bag.png"],
    category: "Accessories",
    rating: 4.8,
    reviews: 124,
    description: "Handcrafted Italian leather bag with premium finishing.",
    details: [
      "Genuine Italian Leather",
      "Dimensions: 35cm x 28cm x 12cm",
      "Adjustable strap and metal zipper",
      "Includes dust protection bag",
    ],
    inStock: true,
    sku: "LB-001",
    customerReviews: [
      { author: "Sarah M.", rating: 5, date: "2 weeks ago", title: "Exceptional quality!", comment: "Superb craftsmanship and design." },
      { author: "James P.", rating: 4, date: "1 month ago", title: "Worth it!", comment: "Beautiful and durable bag." },
    ],
  },
  "2": {
    id: 2,
    name: "Silk Scarf Collection",
    price: 89,
    originalPrice: 89,
    images: ["/elegant-silk-scarf.png"],
    category: "Fashion",
    rating: 4.6,
    reviews: 89,
    description: "100% pure silk scarves with vibrant patterns.",
    details: [
      "100% Mulberry Silk",
      "Dimensions: 180cm x 90cm",
      "Hand-rolled edges",
      "Soft and breathable texture",
    ],
    inStock: true,
    sku: "SC-002",
    customerReviews: [
      { author: "Emily L.", rating: 5, date: "3 weeks ago", title: "So elegant!", comment: "The fabric is incredibly soft." },
    ],
  },
  "3": {
    id: 3,
    name: "Designer Sunglasses",
    price: 199,
    originalPrice: 199,
    images: ["/luxury-sunglasses.png"],
    category: "Eyewear",
    rating: 4.9,
    reviews: 156,
    description: "UV protection with premium acetate frames.",
    details: [
      "UV400 Protection",
      "Stainless steel & acetate frame",
      "Includes hard case and cloth",
    ],
    inStock: true,
    sku: "SG-003",
    customerReviews: [
      { author: "Alex R.", rating: 5, date: "1 month ago", title: "Stylish & comfy!", comment: "Perfect fit and clarity." },
    ],
  },
  "4": {
    id: 4,
    name: "Premium Watch",
    price: 599,
    originalPrice: 699,
    images: ["/luxury-watch.jpg"],
    category: "Watches",
    rating: 4.7,
    reviews: 203,
    description: "Swiss-inspired automatic movement with sapphire crystal.",
    details: [
      "42mm Stainless Steel Case",
      "Sapphire Crystal Glass",
      "Automatic movement",
      "Water-resistant 5ATM",
    ],
    inStock: true,
    sku: "WT-004",
    customerReviews: [
      { author: "Noah B.", rating: 5, date: "1 month ago", title: "Luxury feel!", comment: "Amazing build quality and design." },
    ],
  },
  "5": {
    id: 5,
    name: "Cashmere Sweater",
    price: 249,
    originalPrice: 249,
    images: ["/luxury-cashmere-sweater.png"],
    category: "Fashion",
    rating: 4.8,
    reviews: 95,
    description: "100% pure cashmere with luxurious softness.",
    details: [
      "100% Cashmere",
      "Available in XS-XL",
      "Lightweight and breathable",
      "Hand wash recommended",
    ],
    inStock: true,
    sku: "CS-005",
    customerReviews: [
      { author: "Hannah W.", rating: 5, date: "2 weeks ago", title: "Super soft!", comment: "Absolutely love the quality." },
    ],
  },
  "6": {
    id: 6,
    name: "Gold Bracelet",
    price: 449,
    originalPrice: 449,
    images: ["/luxury-gold-bracelet.jpg"],
    category: "Jewelry",
    rating: 4.9,
    reviews: 142,
    description: "18K gold-plated with adjustable sizing.",
    details: [
      "18K Gold Plated",
      "Adjustable 16–20cm",
      "Hypoallergenic & tarnish-resistant",
    ],
    inStock: true,
    sku: "GB-006",
    customerReviews: [
      { author: "Sophia L.", rating: 5, date: "1 month ago", title: "Elegant piece!", comment: "Looks expensive and classy." },
    ],
  },
  "7": {
    id: 7,
    name: "Leather Wallet",
    price: 129,
    originalPrice: 129,
    images: ["/luxury-leather-wallet.png"],
    category: "Accessories",
    rating: 4.7,
    reviews: 178,
    description: "RFID-protected genuine leather wallet.",
    details: [
      "Full Grain Leather",
      "RFID blocking technology",
      "11cm x 9cm x 2cm",
    ],
    inStock: true,
    sku: "LW-007",
    customerReviews: [
      { author: "Mark D.", rating: 4, date: "2 weeks ago", title: "Solid wallet", comment: "Feels premium, worth it." },
    ],
  },
  "8": {
    id: 8,
    name: "Luxury Store",
    price: 79,
    originalPrice: 99,
    images: ["/luxury-store-interior.png"],
    category: "Home",
    rating: 4.6,
    reviews: 67,
    description: "Hypoallergenic silk pillowcase for better sleep.",
    details: [
      "100% Mulberry Silk",
      "50cm x 75cm",
      "Reduces wrinkles & frizz",
    ],
    inStock: true,
    sku: "SP-008",
    customerReviews: [
      { author: "Lara F.", rating: 5, date: "3 weeks ago", title: "Love this!", comment: "Soft, smooth, and luxurious." },
    ],
  },
  "9": {
    id: 9,
    name: "Designer Heels",
    price: 399,
    originalPrice: 399,
    images: ["/luxury-designer-heels.jpg"],
    category: "Fashion",
    rating: 4.8,
    reviews: 112,
    description: "Handcrafted Italian leather heels with comfort padding.",
    details: [
      "Italian Leather",
      "Available in sizes 35–42",
      "Comfort insole",
      "Slip-resistant sole",
    ],
    inStock: true,
    sku: "DH-009",
    customerReviews: [
      { author: "Ava J.", rating: 5, date: "1 month ago", title: "Stunning heels!", comment: "Very comfortable and stylish." },
    ],
  },
  "10": {
    id: 10,
    name: "Pearl Necklace",
    price: 329,
    originalPrice: 329,
    images: ["/necklace.jpg"],
    category: "Jewelry",
    rating: 4.9,
    reviews: 189,
    description: "Freshwater pearl necklace with 14K gold clasp.",
    details: [
      "Freshwater Pearls",
      "14K Gold Clasp",
      "45cm Length",
      "Elegant box packaging",
    ],
    inStock: true,
    sku: "PN-010",
    customerReviews: [
      { author: "Grace C.", rating: 5, date: "2 weeks ago", title: "Classic beauty!", comment: "Timeless and elegant piece." },
    ],
  },
  "11": {
    id: 11,
    name: "Luxury Candle",
    price: 65,
    originalPrice: 65,
    images: ["/candles.jpg"],
    category: "Home",
    rating: 4.7,
    reviews: 234,
    description: "Hand-poured soy candle with natural fragrance.",
    details: [
      "100% Soy Wax",
      "200g",
      "Available in Vanilla, Rose, Lavender",
      "Burn time: 45 hours",
    ],
    inStock: true,
    sku: "LC-011",
    customerReviews: [
      { author: "Olivia K.", rating: 5, date: "1 week ago", title: "Amazing scent!", comment: "The aroma fills the whole room!" },
    ],
  },
  "12": {
    id: 12,
    name: "Silk Eye Mask",
    price: 45,
    originalPrice: 45,
    images: ["/silk-eye.jpg"],
    category: "Accessories",
    rating: 4.5,
    reviews: 56,
    description: "Gentle silk eye mask for better sleep quality.",
    details: [
      "100% Mulberry Silk",
      "One size fits all",
      "Soft elastic strap",
      "Blocks out light effectively",
    ],
    inStock: true,
    sku: "EM-012",
    customerReviews: [
      { author: "Zara T.", rating: 4, date: "3 weeks ago", title: "Comfortable!", comment: "Nice quality, helps me sleep well." },
    ],
  },
};


  const product = products[id]

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-cyan-700 mb-4">Product Not Found</h1>
          <Link href="/shop">
            <button className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-semibold transition-colors">Back to Shop</button>
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = [
    { id: 2, name: "Silk Scarf Collection", price: 89, image: "/elegant-silk-scarf.png", rating: 4.6 },
  ]

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, quantity, image: product.images[0] })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Navbar */}

      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-cyan-600 to-cyan-400 px-4 sm:px-6 lg:px-8 py-4 rounded-b-xl shadow-md">
  <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-white">
    <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
    <span>/</span>
    <Link href="/shop" className="hover:text-white/80 transition-colors">Shop</Link>
    <span>/</span>
    <span className="font-medium">{product.name}</span>
  </div>
</div>


      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative h-96 md:h-[500px] bg-cyan-50 rounded-xl overflow-hidden border border-cyan-200 shadow-sm hover:shadow-lg transition-shadow">
            <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            {product.originalPrice && <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-600 to-cyan-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse">Sale</div>}
          </div>
          <div className="flex gap-3">
            {product.images.map((image: string, index: number) => (
              <button key={index} onClick={() => setSelectedImage(index)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? "border-cyan-600 shadow-md" : "border-cyan-100 hover:border-cyan-400"}`}>
                <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <p className="text-sm font-semibold text-cyan-600 mb-2 uppercase tracking-wide">{product.category}</p>
          <h1 className="text-4xl font-bold text-cyan-900 mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className={i < Math.floor(product.rating) ? "fill-cyan-600 text-cyan-600" : "text-cyan-200"} />
              ))}
            </div>
            <span className="text-sm text-cyan-600">{product.rating} ({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-bold text-cyan-600">${product.price}</span>
            {product.originalPrice && <span className="text-lg text-cyan-400 line-through">${product.originalPrice}</span>}
          </div>

          <p className="text-cyan-900 text-lg leading-relaxed">{product.description}</p>

          {/* Product Details */}
        <div className="bg-gradient-to-br from-cyan-600 to-cyan-400 text-white rounded-xl p-6 border border-cyan-500 shadow-lg hover:shadow-xl transition-shadow">
  <h3 className="font-bold text-white mb-4 text-lg">Product Details</h3>
  <ul className="space-y-2">
    {product.details.map((detail: string, i: number) => (
      <li key={i} className="flex items-start gap-3">
        <span className="font-bold mt-1 text-white">✓</span>
        <span>{detail}</span>
      </li>
    ))}
  </ul>
</div>


          {/* Stock */}
          <div className="flex items-center gap-3 p-4 bg-cyan-100 rounded-lg border border-cyan-200">
            <div className="w-3 h-3 rounded-full bg-cyan-600"></div>
            <span className="text-cyan-900 font-semibold">{product.inStock ? "In Stock" : "Out of Stock"}</span>
            <span className="text-sm text-cyan-600 ml-auto">SKU: {product.sku}</span>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center border-2 border-cyan-100 rounded-lg overflow-hidden">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-cyan-900 hover:bg-cyan-50 font-semibold">−</button>
              <span className="px-6 py-3 text-cyan-900 font-bold border-l border-r border-cyan-100">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-cyan-900 hover:bg-cyan-50 font-semibold">+</button>
            </div>
            <button onClick={handleAddToCart} className={`flex-1 py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${addedToCart ? "bg-green-500 hover:bg-green-600" : "bg-cyan-600 hover:bg-cyan-700 shadow-lg"}`}>
              <ShoppingCart size={20} />
              {addedToCart ? "Added to Cart!" : "Add to Cart"}
            </button>
          </div>

          {/* Wishlist + Share */}
          <div className="flex gap-3">
            <button onClick={() => setIsWishlisted(!isWishlisted)} className={`flex-1 py-3 rounded-lg border-2 transition-all font-bold flex items-center justify-center gap-2 ${isWishlisted ? "border-cyan-600 bg-cyan-50 text-cyan-600" : "border-cyan-100 text-cyan-900 hover:border-cyan-600 hover:bg-cyan-50"}`}>
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
            </button>
            <button className="flex-1 py-3 rounded-lg border-2 border-cyan-100 text-cyan-900 hover:border-cyan-600 hover:bg-cyan-50 transition-all font-bold flex items-center justify-center gap-2">
              <Share2 size={20} />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 border-t border-cyan-100 pt-12 space-y-6">
        <h2 className="text-3xl font-bold text-cyan-900">Customer Reviews</h2>
        <div className="space-y-6">
          {product.customerReviews.map((review: any, i: number) => (
            <div key={i} className="bg-cyan-50 rounded-xl p-6 border border-cyan-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold text-cyan-900">{review.author}</p>
                  <p className="text-sm text-cyan-600">{review.date}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} className={idx < review.rating ? "fill-cyan-600 text-cyan-600" : "text-cyan-200"} />
                  ))}
                </div>
              </div>
              <h4 className="font-bold text-cyan-900 mb-2">{review.title}</h4>
              <p className="text-cyan-900 text-sm leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-6">
        <h2 className="text-3xl font-bold text-cyan-900">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map((prod) => (
            <Link key={prod.id} href={`/shop/${prod.id}`} className="bg-cyan-50 rounded-xl p-4 border border-cyan-100 hover:border-cyan-600 shadow-sm hover:shadow-lg transition-all flex flex-col items-center gap-4">
              <img src={prod.image} alt={prod.name} className="w-full h-40 object-cover rounded-lg transition-transform hover:scale-105" />
              <h3 className="font-bold text-cyan-900 text-lg">{prod.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-cyan-600 font-bold">${prod.price}</span>
                {prod.rating && (
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(prod.rating) ? "fill-cyan-600 text-cyan-600" : "text-cyan-200"} />
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
