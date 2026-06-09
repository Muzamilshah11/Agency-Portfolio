"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Link2Icon, Share2, Mail } from "lucide-react";

const FOOTER_LINKS = {
  shop: [
    { href: "/shop", label: "All Products" },
    { href: "/shop/handbags", label: "Handbags" },
    { href: "/shop/wallets", label: "Wallets" },
    { href: "/shop/featured", label: "Featured" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/careers", label: "Careers" },
  ],
  support: [
    { href: "/faq", label: "FAQ" },
    { href: "/shipping", label: "Shipping" },
    { href: "/returns", label: "Returns" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
};

const SOCIAL_LINKS = [
  { href: "https://instagram.com", icon: Share2, label: "Instagram" },
  { href: "https://twitter.com", icon: Link2Icon, label: "Twitter" },
  { href: "https://facebook.com", icon: Mail, label: "Facebook" },
];

export function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <footer className="bg-navy text-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-2xl font-bold text-white tracking-tight">
                LUXE
                <span className="text-gold">CARRY</span>
              </span>
            </Link>
            <p className="text-taupe text-sm leading-relaxed mb-6 max-w-sm">
              Curating the finest luxury handcrafted handbags and wallets for the
              discerning individual. Quality that speaks for itself.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-taupe hover:text-gold transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-white">
              Shop
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-taupe text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-white">
              Company
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-taupe text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-white">
              Support
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-taupe text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-taupe/30 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-taupe text-sm">
            © {new Date().getFullYear()} LuxeCarry. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/terms" className="text-taupe text-sm hover:text-gold transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-taupe text-sm hover:text-gold transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}