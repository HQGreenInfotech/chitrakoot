"use client";

import { Flower2, MapPin, Phone, Mail } from "lucide-react";
import { FallbackComponent } from "@/components/CustomComponents";
import { motion } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Footer() {
  return (
    <footer className="bg-[#2E5339] text-[#FAF7F2] px-6 md:px-12 pt-14 pb-6 w-full">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-white/10 border-t-0 border-r-0 border-b-1 border-l-0 border-solid pb-10 gap-10 max-w-[1400px] mx-auto w-full"
      >
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <img src="/logo.png" alt="Chitrakoot Sewa Samiti Logo" className="h-24 w-auto object-contain drop-shadow-md" />
            <span className="font-serif font-semibold text-2xl leading-8">
              Chitrakut Sewa Samiti
            </span>
          </Link>
          <p className="leading-relaxed text-[#FAF7F2]/70 text-sm leading-5">
            Seva is our purpose. Serving communities across Delhi with dignity
            and compassion since 1995.
          </p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <h4 className="font-serif font-semibold text-[#D4A054] text-base leading-6">
            Quick Links
          </h4>
          <Link href="/" className="transition-colors text-[#FAF7F2]/75 hover:text-[#E8792B] text-sm leading-5 cursor-pointer">
            Home
          </Link>
          <Link href="/about" className="transition-colors text-[#FAF7F2]/75 hover:text-[#E8792B] text-sm leading-5 cursor-pointer">
            About Us
          </Link>
          <Link href="/work" className="transition-colors text-[#FAF7F2]/75 hover:text-[#E8792B] text-sm leading-5 cursor-pointer">
            Our Work
          </Link>
          <Link href="/donate" className="transition-colors text-[#FAF7F2]/75 hover:text-[#E8792B] text-sm leading-5 cursor-pointer">
            Donate
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <h4 className="font-serif font-semibold text-[#D4A054] text-base leading-6">
            Contact
          </h4>
          <span className="text-[#FAF7F2]/75 text-sm leading-5 flex items-start gap-2">
            <MapPin className="size-4 shrink-0 mt-0.5" />
            Z-30, NAVEEN SHAHDARA, DELHI, SHAHDARA - 110032
          </span>
          <span className="text-[#FAF7F2]/75 text-sm leading-5 flex items-center gap-2">
            <Phone className="size-4" />
            98**41**91
          </span>
          <span className="text-[#FAF7F2]/75 text-sm leading-5 flex items-center gap-2">
            <Mail className="size-4" />
            chitrakutsewasamiti@gmail.com
          </span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <h4 className="font-serif font-semibold text-[#D4A054] text-base leading-6">
            Registered Trust
          </h4>
          <p className="leading-relaxed text-[#FAF7F2]/60 text-xs leading-4">
            Registered under the Society Registration Act.
            <br />
            Reg. No: S- 27794 of 1995
            <br />
            80G / 12A status confirmed.
          </p>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="flex flex-col md:flex-row pt-6 justify-between items-center gap-4 max-w-[1400px] mx-auto w-full"
      >
        <span className="text-[#FAF7F2]/60 text-xs md:text-sm leading-4 text-center md:text-left">
          © 2026 Chitrakut Sewa Samiti. All rights reserved.
        </span>
        <div className="flex items-center gap-3">
          {[1, 2, 3, 4].map((i) => (
            <motion.a 
              key={i}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(250, 247, 242, 0.2)" }}
              className="size-8 transition-colors rounded-full bg-[#FAF7F2]/10 flex justify-center items-center cursor-pointer"
            >
              <FallbackComponent className="size-4" />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
