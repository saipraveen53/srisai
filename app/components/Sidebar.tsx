"use client";
import { X, ChevronRight, Smartphone, Laptop, Speaker, Heart, History, Headphones, Tablet, Watch, Tv, Camera, MousePointer2, Cpu } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Mobiles", icon: <Smartphone size={18} /> },
  { name: "Laptops", icon: <Laptop size={18} /> },
  { name: "Tablets", icon: <Tablet size={18} /> },
  { name: "Smart Watches", icon: <Watch size={18} /> },
  { name: "Televisions", icon: <Tv size={18} /> },
  { name: "Audio", icon: <Speaker size={18} /> },
  { name: "Cameras", icon: <Camera size={18} /> },
  { name: "Accessories", icon: <MousePointer2 size={18} /> },
  { name: "Components", icon: <Cpu size={18} /> },
];

export default function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (val: boolean) => void }) {
  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`fixed top-0 left-0 z-[70] h-full w-[280px] sm:w-80 bg-white dark:bg-zinc-950 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-100 dark:border-zinc-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">Menu</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-7 custom-scrollbar">
          
          {/* Categories Section */}
          <div>
            <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-[2px] mb-4 px-2">Main Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button 
                  key={cat.name} 
                  className="flex items-center justify-between w-full p-3.5 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 text-zinc-700 dark:text-zinc-200 group transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-zinc-400 group-hover:text-blue-600 transition-colors">{cat.icon}</span>
                    <span className="font-medium text-sm">{cat.name}</span>
                  </div>
                  <ChevronRight size={14} className="text-zinc-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Account Section */}
          <div>
            <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-[2px] mb-4 px-2">Personal</h3>
            <div className="space-y-1">
              <Link href="/orders" className="flex items-center gap-3.5 p-3.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                <History size={18} className="text-zinc-400" />
                <span className="text-sm font-medium">My Orders</span>
              </Link>
              <Link href="/wishlist" className="flex items-center gap-3.5 p-3.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                <Heart size={18} className="text-zinc-400" />
                <span className="text-sm font-medium">Wishlist</span>
              </Link>
            </div>
          </div>

          {/* Support Section */}
          <div className="pb-6">
            <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-[2px] mb-4 px-2">Support</h3>
            <div className="space-y-1">
              <Link href="/support" className="flex items-center gap-3.5 p-3.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                <Headphones size={18} className="text-zinc-400" />
                <span className="text-sm font-medium">Customer Care</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}