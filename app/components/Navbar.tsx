"use client";
import { useState } from "react";
import { Search, User, Bell, ShoppingCart, Menu } from "lucide-react";
import Link from "next/link";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 dark:bg-black/90 backdrop-blur-lg px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          
          {/* Left: Hamburger and Logo */}
          <div className="flex items-center gap-[15px] shrink-0">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors focus:outline-none"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>

            <Link href="/" className="text-xl md:text-2xl font-black tracking-tight text-blue-600">
              Sri Sai <span className="text-zinc-900 dark:text-white hidden xs:inline">Electronics</span>
            </Link>
          </div>

          {/* Center: Search Bar (Desktop) */}
          <div className="relative flex-1 max-w-lg hidden md:block">
            <span className="absolute inset-y-0 left-4 flex items-center text-zinc-400">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search for mobiles, laptops..."
              className="w-full h-11 rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-12 pr-4 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-1 sm:gap-4 text-zinc-600 dark:text-zinc-300">
            {/* Mobile Search Button */}
            <button className="md:hidden p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full">
              <Search size={20} />
            </button>

            {/* Notification */}
            <button className="relative p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 flex h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-black"></span>
            </button>

            {/* Profile (Hidden on small mobile) */}
            <button className="hidden sm:block p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <User size={20} />
            </button>

            {/* Cart */}
            <button className="flex items-center gap-2 p-2 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl px-4 hover:opacity-90 transition-all ml-1">
              <ShoppingCart size={18} />
              <span className="text-sm font-bold">0</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Component */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
    </>
  );
}