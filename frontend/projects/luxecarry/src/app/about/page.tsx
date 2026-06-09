import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | LuxeCarry",
  description: "Learn about our craft and the story behind LuxeCarry.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-16">
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1920"
          alt="Craftsman at work"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <h1 className="font-display text-5xl font-bold text-white">Our Story</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-6">
            Artistry in Every Stitch
          </h2>
          <p className="text-slate text-lg leading-relaxed mb-6">
            LuxeCarry was born from a simple belief: that exceptional quality
            should never compromise on style. Founded in 2010, our journey began
            in a small workshop where master artisans dedicated their lives to the
            ancient craft of leather working.
          </p>
          <p className="text-slate text-lg leading-relaxed mb-6">
            Today, we continue that tradition by sourcing only the finest
            full-grain leathers from sustainable tanneries across Italy and
            Spain. Every piece that bears the LuxeCarry name is a testament to this
            dedication - handcrafted with precision, finished with care, and
            designed to last a lifetime.
          </p>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="font-display text-5xl font-bold text-maroon mb-2">15+</p>
              <p className="text-slate">Years of Excellence</p>
            </div>
            <div className="text-center">
              <p className="font-display text-5xl font-bold text-maroon mb-2">50K+</p>
              <p className="text-slate">Pieces Crafted</p>
            </div>
            <div className="text-center">
              <p className="font-display text-5xl font-bold text-maroon mb-2">12</p>
              <p className="text-slate">Master Artisans</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}