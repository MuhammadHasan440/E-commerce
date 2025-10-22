"use client"

import Link from "next/link"
import { ShoppingCart, Search, Menu, X, Award, Users, Zap } from "lucide-react"
import { useState } from "react"

import { Footer } from "@/components/footer"

export default function About() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const values = [
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "We curate only the finest products that meet our rigorous standards for excellence and craftsmanship.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our priority. We're committed to providing exceptional service and support.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We continuously evolve to bring you the latest trends and technologies in luxury retail.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/professional-woman-diverse.png",
    },
    {
      name: "Michael Chen",
      role: "Head of Curation",
      image: "/professional-man.jpg",
    },
    {
      name: "Emma Williams",
      role: "Customer Experience",
      image: "/professional-woman-diverse.png",
    },
    {
      name: "David Martinez",
      role: "Operations Manager",
      image: "/professional-man.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
     
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary via-background to-secondary">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">About LUXE</h1>
          <p className="text-xl text-muted-foreground">
            Redefining luxury retail through curated excellence and exceptional customer experiences
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded in 2020, LUXE emerged from a simple vision: to make premium, curated products accessible to
              discerning customers who appreciate quality and craftsmanship.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              What started as a passion project has grown into a trusted destination for luxury goods. We believe that
              true luxury isn't just about price—it's about the story, the craftsmanship, and the experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we're proud to serve thousands of customers worldwide, each one part of our growing community of
              luxury enthusiasts.
            </p>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <img src="/luxury-store-interior.png" alt="LUXE Store" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">What drives us every day</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-background rounded-lg p-8 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground text-lg">Passionate professionals dedicated to excellence</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <img
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                className="w-full h-64 object-cover rounded-lg mb-4 shadow-lg"
              />
              <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
              <p className="text-primary">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Explore?</h2>
          <p className="mb-8 text-primary-foreground/90">Discover our curated collection of premium products</p>
          <Link href="/shop">
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground">Shop Now</button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
