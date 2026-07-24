"use client";

import { Flower, Heart, Home, Info, Gift, Menu, X, Target, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", icon: Home, href: "/" },
  { label: "About Us", icon: Info, href: "/about" },
  { label: "Our Work", icon: Heart, href: "/work" },
  { label: "Campaigns", icon: Target, href: "/campaigns" },
  { label: "Media Center", icon: Camera, href: "/media-center" },
  { label: "Donate", icon: Gift, href: "/donate" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky z-50 backdrop-blur-sm bg-[#FAF7F2]/95 border-[#E8DFD3] border-b border-solid top-0 w-full"
    >
      <div className="flex px-6 md:px-12 py-4 md:py-6 justify-between items-center max-w-[1400px] mx-auto w-full">
        <Link href="/" className="flex items-center gap-2 md:gap-3 cursor-pointer">
          <img src="/logo.png" alt="Chitrakoot Sewa Samiti Logo" className="h-[60px] md:h-[80px] -my-2 md:-my-4 w-auto object-contain drop-shadow-sm md:scale-110 origin-left" />
          <div className="leading-tight flex flex-col">
            <span className="font-serif font-semibold text-[#2E5339] text-base md:text-lg leading-6 md:leading-7">
              Chitrakoot Sewa Samiti
            </span>
            <span className="uppercase text-[#D4A054] text-[8px] md:text-[10px] tracking-[2px] md:tracking-[3.2px]">
              Seva Since 1998
            </span>
          </div>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <motion.div 
                whileHover={{ scale: 1.05, color: "#E8792B" }}
                key={index}
                className="flex"
              >
                <Link 
                  href={item.href}
                  className={`font-medium text-sm leading-5 border-b-2 flex pb-0.5 items-center gap-1.5 cursor-pointer transition-colors ${
                    isActive 
                      ? "text-[#2B2B2B] border-[#E8792B]" 
                      : "text-[#2B2B2B]/70 border-transparent hover:border-[#E8792B]/50"
                  }`}
                >
                  <item.icon className={`size-4 ${isActive ? "text-[#E8792B]" : ""}`} />
                  {item.label}
                </Link>
              </motion.div>
            );
          })}
        </nav>
        
        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block cursor-pointer">
            <Button asChild className="shadow-sm rounded-full bg-[#E8792B] text-white px-6 transition-colors hover:bg-[#D4A054]">
              <Link href="/donate">
                <Heart className="size-4 mr-2" />
                Donate Now
              </Link>
            </Button>
          </motion.div>
          
          <button 
            className="lg:hidden p-2 text-[#2E5339]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-[#FAF7F2] border-b border-[#E8DFD3] border-solid overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    href={item.href}
                    key={index}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-medium text-base flex items-center gap-3 p-2 rounded-lg ${
                      isActive ? "bg-[#E8792B]/10 text-[#E8792B]" : "text-[#2B2B2B]"
                    }`}
                  >
                    <item.icon className={`size-5 ${isActive ? "text-[#E8792B]" : "text-[#2B2B2B]/70"}`} />
                    {item.label}
                  </Link>
                );
              })}
              <Button asChild className="w-full mt-2 sm:hidden shadow-sm rounded-full bg-[#E8792B] text-white py-6 transition-colors hover:bg-[#D4A054]">
                <Link href="/donate" onClick={() => setIsMobileMenuOpen(false)}>
                  <Heart className="size-5 mr-2" />
                  Donate Now
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
