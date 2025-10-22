"use client"

import Link from "next/link"
import { ShoppingCart, Search, Menu, X, Check, Package, Truck, MapPin } from "lucide-react"
import { useState } from "react"


export default function OrderConfirmationPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Mock order data
  const orderNumber = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase()
  const orderDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
     

      {/* Confirmation Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Success Icon */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
            <Check size={40} className="text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground">Thank you for your purchase. Your order has been received.</p>
        </div>

        {/* Order Number */}
        <div className="bg-card rounded-lg border border-border p-8 mb-8 text-center">
          <p className="text-muted-foreground mb-2">Order Number</p>
          <p className="text-3xl font-bold text-primary">{orderNumber}</p>
          <p className="text-sm text-muted-foreground mt-4">Order placed on {orderDate}</p>
        </div>

        {/* Order Status Timeline */}
        <div className="bg-card rounded-lg border border-border p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">Order Status</h2>

          <div className="space-y-6">
            {/* Order Placed */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
                  <Check size={20} className="text-green-600" />
                </div>
                <div className="w-1 h-12 bg-green-200"></div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Order Placed</h3>
                <p className="text-sm text-muted-foreground">{orderDate}</p>
              </div>
            </div>

            {/* Processing */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                  <Package size={20} className="text-primary" />
                </div>
                <div className="w-1 h-12 bg-border"></div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Processing</h3>
                <p className="text-sm text-muted-foreground">Your order is being prepared</p>
              </div>
            </div>

            {/* Shipped */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center mb-2">
                  <Truck size={20} className="text-muted-foreground" />
                </div>
                <div className="w-1 h-12 bg-border"></div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Shipped</h3>
                <p className="text-sm text-muted-foreground">Coming soon</p>
              </div>
            </div>

            {/* Delivered */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center">
                  <MapPin size={20} className="text-muted-foreground" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Delivered</h3>
                <p className="text-sm text-muted-foreground">Estimated {estimatedDelivery}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-card rounded-lg border border-border p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Order Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Shipping Address</h3>
              <p className="text-foreground">John Doe</p>
              <p className="text-foreground">123 Main Street</p>
              <p className="text-foreground">New York, NY 10001</p>
              <p className="text-foreground">(555) 123-4567</p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Billing Address</h3>
              <p className="text-foreground">John Doe</p>
              <p className="text-foreground">123 Main Street</p>
              <p className="text-foreground">New York, NY 10001</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
            <div className="space-y-2 text-foreground">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>$500.00</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>$50.00</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-primary pt-4 border-t border-border">
                <span>Total</span>
                <span>$550.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/shop" className="flex-1">
            <button  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Continue Shopping
            </button>
          </Link>
          <button
            
            className="flex-1 border-primary text-primary hover:bg-primary/10 bg-transparent"
          >
            Download Invoice
          </button>
        </div>

        {/* Support Info */}
        <div className="mt-12 p-6 bg-secondary rounded-lg text-center">
          <p className="text-foreground mb-2">Need help with your order?</p>
          <p className="text-muted-foreground">
            Contact our support team at{" "}
            <a href="mailto:support@luxe.com" className="text-primary hover:underline">
              support@luxe.com
            </a>{" "}
            or call{" "}
            <a href="tel:1-800-LUXE-123" className="text-primary hover:underline">
              1-800-LUXE-123
            </a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-12 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">LUXE</h3>
              <p className="text-muted-foreground">Premium curated collection for modern living</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Shop</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/shop" className="hover:text-primary transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-primary transition-colors">
                    Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-primary transition-colors">
                    Fashion
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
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
              <ul className="space-y-2 text-muted-foreground">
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
        </div>
      </footer>
    </div>
  )
}
