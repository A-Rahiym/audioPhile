import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#101010] text-white pt-16 pb-12 mt-18 border-t-4 border-[#D87D4A]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:items-center lg:items-start">

        {/* Top Row */}
        <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-extrabold tracking-wide mb-6 lg:mb-0">
            audiophile
          </Link>

          {/* Nav */}
          <nav className="flex flex-col md:flex-row text-sm tracking-widest font-semibold space-y-4 md:space-y-0 md:space-x-8 mb-12 lg:mb-0 text-center lg:text-right">
            <Link href="/" className="hover:text-[#D87D4A]">HOME</Link>
            <Link href="/headphones" className="hover:text-[#D87D4A]">HEADPHONES</Link>
            <Link href="/speakers" className="hover:text-[#D87D4A]">SPEAKERS</Link>
            <Link href="/earphones" className="hover:text-[#D87D4A]">EARPHONES</Link>
          </nav>
        </div>

        {/* Info Text */}
        <p className="max-w-xl text-gray-400 leading-relaxed mb-12 md:text-center lg:text-left">
          audiophile is an all in one stop to fulfill your audio needs. We’re a small team of
          music lovers and sound specialists who are devoted to helping you get the most out of
          personal audio. Come and visit our demo facility — we’re open 7 days a week.
        </p>

        {/* Bottom Row */}
        <div className="w-full flex flex-col-reverse md:flex-col lg:flex-row lg:justify-between lg:items-center">
          
          {/* Copyright */}
          <p className="text-gray-400 font-semibold mt-12 md:mt-8 lg:mt-0 text-center lg:text-left">
            Copyright 2025. All Rights Reserved
          </p>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-end space-x-6 mb-6 lg:mb-0">
            <Link href="#" aria-label="Facebook">
              <svg className="w-6 h-6 hover:text-[#D87D4A]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l..."/>
              </svg>
            </Link>
            <Link href="#" aria-label="Twitter">
              <svg className="w-6 h-6 hover:text-[#D87D4A]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832..."/>
              </svg>
            </Link>
            <Link href="#" aria-label="Instagram">
              <svg className="w-6 h-6 hover:text-[#D87D4A]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584..."/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
