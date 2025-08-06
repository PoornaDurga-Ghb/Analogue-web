"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [hoveredMenu, setHoveredMenu] = useState(null);

  return (
    <header className="w-full bg-white shadow-gray-300 fixed top-0 left-0 z-50">
       {/* Top Strip */}
      <div className="w-full bg-gray-100 text-xs text-gray-700 flex justify-between items-center px-8 py-3 border-b">
        <span>Mon - Sun : 24/7</span>
        <span>📧 info@analogueitsolutions.com</span>
      </div>
      <div className="max-w-7xl shadow-md m-3 mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold text-blue-900">ANALOGUE</div>

        {/* Nav Items */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>

          {/* Services with Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setHoveredMenu("services")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <span className="cursor-pointer">Service ▾</span>
            {hoveredMenu === "services" && (
              <div className="absolute left-0 top-full mt-2 bg-white shadow-lg border rounded w-40 p-2 z-10">
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">Web Dev</Link>
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">Mobile Dev</Link>
              </div>
            )}
          </div>

          {/* Other Menus */}
          <div
            className="relative"
            onMouseEnter={() => setHoveredMenu("tech")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <span className="cursor-pointer">Technologies ▾</span>
            {hoveredMenu === "tech" && (
              <div className="absolute left-0 top-full mt-2 bg-white shadow-lg border rounded w-40 p-2 z-10">
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">React</Link>
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">Node.js</Link>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setHoveredMenu("products")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <span className="cursor-pointer">Our Products ▾</span>
            {hoveredMenu === "products" && (
              <div className="absolute left-0 top-full mt-2 bg-white shadow-lg border rounded w-40 p-2 z-10">
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">Product 1</Link>
                <Link href="#" className="block px-2 py-1 hover:bg-gray-100">Product 2</Link>
              </div>
            )}
          </div>

          <Link href="/blogs">Blogs</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
