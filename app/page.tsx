"use client"

import Link from "next/link"
import { ShoppingCart, Search, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const featuredProducts = [
    { id: 1, name: "Premium Leather Bag", price: "$299", image: "/luxury-leather-bag.png", category: "Accessories" },
    { id: 2, name: "Silk Scarf Collection", price: "$89", image: "/elegant-silk-scarf.png", category: "Fashion" },
    { id: 3, name: "Designer Sunglasses", price: "$199", image: "/luxury-sunglasses.png", category: "Eyewear" },
    { id: 4, name: "Premium Watch", price: "$599", image: "/luxury-watch.jpg", category: "Watches" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
     
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary via-background to-secondary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance animate-fade-in-up">
            Curated Luxury for the Modern You
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance animate-fade-in-up">
            Discover our exclusive collection of premium products handpicked for discerning tastes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link href="/shop">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg shadow-lg transition-all duration-300 animate-bounce-once">
                Explore Collection
              </button>
            </Link>
            <button className="border-primary text-primary hover:bg-primary/10 bg-transparent px-8 py-3 rounded-lg transition-colors duration-300 animate-bounce-once">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Collection</h2>
          <p className="text-muted-foreground text-lg">Handpicked items for this season</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
                <div className="relative h-64 overflow-hidden bg-secondary">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xl font-bold text-primary">{product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-8 text-primary-foreground/90">
            Subscribe to our newsletter for exclusive offers and new arrivals
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">LUXE</h3>
              <p className="text-muted-foreground">Premium curated collection for modern living</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Shop</h4>
              <ul className="space-y-2 text-muted-foreground">
                {["All Products","Accessories","Fashion"].map((item)=>(
                  <li key={item}><Link href={`/shop?category=${item.toLowerCase()}`} className="hover:text-primary transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                {["About","Contact","FAQ"].map((item)=>(
                  <li key={item}><Link href={`/${item.toLowerCase()}`} className="hover:text-primary transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                {["Privacy","Terms","Shipping"].map((item)=>(
                  <li key={item}><Link href={`/${item.toLowerCase()}`} className="hover:text-primary transition-colors">{item} Info</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
