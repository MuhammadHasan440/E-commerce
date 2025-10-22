"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ShoppingCart, Search, Menu, X } from "lucide-react"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const [cartCount, setCartCount] = useState<number>(0)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Load initial cart count from localStorage
    try {
      const storedCart = JSON.parse(localStorage.getItem("cart") || "[]")
      setCartCount(Array.isArray(storedCart) ? storedCart.length : 0)
    } catch {
      setCartCount(0)
    }

    // Listen for updates from other components
    const handleCartUpdate = () => {
      try {
        const updatedCart = JSON.parse(localStorage.getItem("cart") || "[]")
        setCartCount(Array.isArray(updatedCart) ? updatedCart.length : 0)
      } catch {
        setCartCount(0)
      }
    }

    window.addEventListener("cartUpdated", handleCartUpdate)
    return () => window.removeEventListener("cartUpdated", handleCartUpdate)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-cyan-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-400 bg-clip-text text-transparent"
          >
            LUXE
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center text-cyan-700 font-medium">
            <Link href="/shop" className="hover:text-cyan-600 transition-colors">
              Shop
            </Link>
            <Link href="/about" className="hover:text-cyan-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-cyan-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* Icons Section */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-cyan-50 rounded-lg transition-colors">
              <Search size={20} className="text-cyan-700" />
            </button>

            <Link
              href="/cart"
              className="p-2 hover:bg-cyan-50 rounded-lg transition-colors relative"
            >
              <ShoppingCart size={20} className="text-cyan-700" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-cyan-600 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={20} className="text-cyan-700" />
              ) : (
                <Menu size={20} className="text-cyan-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/shop"
              className="block px-4 py-2 hover:bg-cyan-50 rounded-lg font-medium text-cyan-700"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 hover:bg-cyan-50 rounded-lg text-cyan-700"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 hover:bg-cyan-50 rounded-lg text-cyan-700"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
