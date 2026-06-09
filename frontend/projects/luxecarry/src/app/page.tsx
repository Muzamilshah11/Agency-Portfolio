import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { HeroContent, CategoryCard } from "@/components/motion";
import { getFeaturedProducts, getCategories } from "@/lib/products";
import { Testimonials } from "@/components/testimonials";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();
  const categories = await getCategories();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-navy">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920"
            alt="Luxury leather"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/50 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <HeroContent className="max-w-2xl">
            <p className="text-gold font-medium tracking-wider uppercase mb-4">
              Crafted for Excellence
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Timeless
              <br />
              <span className="text-gold">Elegance</span>
            </h1>
            <p className="text-taupe text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
              Discover our curated collection of premium handcrafted handbags and
              wallets, designed for those who appreciate the finer things.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/shop">
                  Shop Collection
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </HeroContent>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-maroon py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <Truck className="h-8 w-8 text-gold flex-shrink-0" />
              <div>
                <h3 className="text-white font-medium">Free Shipping</h3>
                <p className="text-taupe text-sm">On orders over $200</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Shield className="h-8 w-8 text-gold flex-shrink-0" />
              <div>
                <h3 className="text-white font-medium">2 Year Warranty</h3>
                <p className="text-taupe text-sm">Full coverage included</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <RotateCcw className="h-8 w-8 text-gold flex-shrink-0" />
              <div>
                <h3 className="text-white font-medium">30 Day Returns</h3>
                <p className="text-taupe text-sm">Hassle-free policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mb-4">
              Shop by Category
            </h2>
            <p className="text-slate max-w-2xl mx-auto">
              Explore our curated collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} index={index}>
                <Link
                  href={`/shop/${category.slug}`}
                  className="group relative block aspect-[16/9] overflow-hidden rounded-sm"
                >
                  <Image
                    src={category.image || ""}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-2 text-gold mb-2">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-sm font-medium uppercase tracking-wider">
                        Collection
                      </span>
                    </div>
                    <h3 className="font-display text-3xl font-semibold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-taupe">{category.description}</p>
                  </div>
                </Link>
              </CategoryCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold text-sm font-medium uppercase tracking-wider mb-2">
                Handpicked for You
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">
                Featured Pieces
              </h2>
            </div>
            <Button variant="ghost" asChild className="hidden md:inline-flex">
              <Link href="/shop">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button variant="secondary" asChild>
              <Link href="/shop">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Brand Story */}
      <section className="py-20 bg-olive">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
                alt="Craftsman at work"
                fill
                className="object-cover rounded-sm"
              />
            </div>
            <div>
              <p className="text-gold text-sm font-medium uppercase tracking-wider mb-4">
                Our Craft
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">
                Artistry in Every Stitch
              </h2>
              <p className="text-taupe leading-relaxed mb-6">
                Each LuxeCarry piece is a testament to generations of craftsmanship.
                Our artisans combine traditional techniques with contemporary design,
                using only the finest full-grain leathers sourced from sustainable
                tanneries.
              </p>
              <p className="text-taupe leading-relaxed mb-8">
                Every stitch is placed with precision, every edge finished by hand.
                This dedication to quality ensures that your LuxeCarry accessory
                will be a cherished companion for years to come.
              </p>
              <Button variant="gold" asChild>
                <Link href="/about">Discover Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-3xl font-semibold text-white mb-4">
              Stay in the Loop
            </h2>
            <p className="text-taupe mb-8">
              Subscribe to receive exclusive offers, early access to new collections,
              and style inspiration.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 bg-surface border border-taupe text-white placeholder:text-slate focus:outline-none focus:border-gold"
              />
              <Button variant="gold">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}