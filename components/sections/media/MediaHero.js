"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function MediaHero() {
  return (
    <section className="relative bg-[#FAF7F2] flex py-16 md:py-20 flex-col justify-center items-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 1 }}
        className="bg-[radial-gradient(circle_at_20%_20%,#E8792B_2px,transparent_40%),radial-gradient(circle_at_80%_60%,#2E5339_2px,transparent_45%)] absolute inset-0" 
      />
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex flex-col items-center gap-4 px-6 text-center max-w-[1400px] mx-auto w-full"
      >
        <div className="text-[#2B2B2B]/60 text-xs md:text-sm leading-4 flex items-center gap-2">
          <Link href="/" className="transition-colors hover:text-[#E8792B]">Home</Link>
          <ChevronRight className="size-3 md:size-4" />
          <span className="font-medium text-[#E8792B]">Media Center</span>
        </div>
        
        <h1 className="font-serif font-semibold text-[#2E5339] text-4xl md:text-5xl lg:text-6xl leading-tight">
          Media Center
        </h1>
        
        <motion.span 
          initial={{ width: 0 }}
          animate={{ width: "4rem" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-full bg-[#D4A054] h-0.5 mt-1" 
        />
        
        <p className="max-w-xl text-[#2B2B2B]/70 text-base md:text-lg leading-6 md:leading-7 mt-2">
          Glimpses of hope and impact. Explore our photo gallery capturing the essence of our seva across communities.
        </p>
      </motion.div>
    </section>
  );
}
