"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Eleanor C.",
    role: "Verified Buyer",
    content: "The quality of the leather is exceptional. This handbag is not just an accessory; it's a statement piece that gets compliments every time I wear it.",
  },
  {
    name: "Victoria M.",
    role: "Fashion Blogger",
    content: "LuxeCarry has completely elevated my wardrobe. The attention to detail in the stitching and hardware is something you rarely see these days.",
  },
  {
    name: "Sophia L.",
    role: "Verified Buyer",
    content: "I've owned many designer bags, but the craftsmanship here is unparalleled. It feels luxurious yet durable enough for everyday use.",
  },
  {
    name: "Isabella R.",
    role: "Verified Buyer",
    content: "From the packaging to the actual bag, everything screams premium. It's an investment I'm incredibly happy I made.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">
          What Our Clients Say
        </h2>
        <p className="text-slate mt-4 max-w-2xl mx-auto">
          Discover why people love their LuxeCarry experience.
        </p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Transparent gradient masks for smooth edges */}
        <div className="absolute top-0 left-0 bottom-0 w-8 md:w-32 z-10 bg-gradient-to-r from-offwhite to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-8 md:w-32 z-10 bg-gradient-to-l from-offwhite to-transparent pointer-events-none" />

        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 30,
            repeat: Infinity,
          }}
        >
          {/* We duplicate the array to create a seamless looping effect */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-sm shadow-sm border border-taupe/20 w-[300px] md:w-[450px] flex-shrink-0"
            >
              <div className="flex gap-1 mb-4 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-charcoal mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-charcoal">{testimonial.name}</p>
                <p className="text-sm text-slate">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
