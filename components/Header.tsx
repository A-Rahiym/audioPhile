"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CartModal } from "./CartModal";
import { useCart } from "@/context/cartContext";


export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cart } = useCart();
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "HOME" },
    { href: "/headphones", label: "HEADPHONES" },
    { href: "/speakers", label: "SPEAKERS" },
    { href: "/earphones", label: "EARPHONES" },
  ];

  // Calculate total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="bg-[#121212] text-white fixed w-full top-0 z-50 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-extrabold tracking-wide uppercase">
            audiophile
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10 text-sm tracking-widest font-semibold mx-auto">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`hover:text-[#D87D4A] ${
                  pathname === href ? "text-[#D87D4A]" : "text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Cart Button */}
          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="relative"
            aria-label="Open cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m2 2a2 2 0 100-4 2 2 0 000 4z"/>
            </svg>
            {/* Cart Badge */}
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

        </div>
      </header>

      {/* Cart Modal */}
      <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      <aside
        className={`fixed top-0 left-0 w-64 h-full bg-[#1A1A1A] text-white z-50 p-6 transform transition-transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="mb-8"
          aria-label="Close menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <nav className="space-y-6 text-lg font-semibold tracking-wide">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block hover:text-[#D87D4A] ${
                pathname === href ? "text-[#D87D4A]" : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
