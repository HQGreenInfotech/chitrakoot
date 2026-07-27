"use client";

import { CheckCircle2, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export function WorkingSectors() {
  const primarySectors = [
    "Art & Culture", "Children", "Drinking Water", "Education & Literacy", "Aged/Elderly"
  ];
  
  const secondarySectors = [
    "Environment & Forests", "Health & Family Welfare", "Labour & Employment", 
    "Legal Awareness & Aid", "Micro Finance (SHGs)", "New & Renewable Energy", 
    "Nutrition", "Women's Development & Empowerment"
  ];

  return (
    <section className="px-6 md:px-12 py-8 md:py-12 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.15 } }
        }}
        className="flex flex-col gap-6 md:gap-8"
      >
        <div className="flex flex-col items-center text-center gap-2 mb-4">
          <h2 className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-9 md:leading-10">
            Working Sectors
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "3.5rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-full bg-[#D4A054] h-0.5 mt-1" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <motion.div variants={itemVariants}>
            <Card className="h-full shadow-[0_4px_20px_-10px_rgba(46,83,57,0.2)] rounded-2xl bg-[#FAF7F2] border-[#2E5339]/10 p-6 md:p-8 flex flex-col hover:shadow-lg transition-shadow duration-300">
              <h3 className="font-serif font-semibold text-[#2E5339] text-xl mb-4 border-b border-[#2E5339]/10 pb-3">Primary Sectors</h3>
              <div className="flex flex-wrap gap-2.5 mt-2">
                {primarySectors.map((sector, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#2E5339] rounded-full text-sm font-medium border border-[#2E5339]/15 shadow-sm">
                    <CheckCircle2 className="size-3.5 text-[#E8792B]" />
                    {sector}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Card className="h-full shadow-[0_4px_20px_-10px_rgba(46,83,57,0.2)] rounded-2xl bg-[#FAF7F2] border-[#2E5339]/10 p-6 md:p-8 flex flex-col hover:shadow-lg transition-shadow duration-300">
              <h3 className="font-serif font-semibold text-[#2E5339] text-xl mb-4 border-b border-[#2E5339]/10 pb-3">Secondary Sectors</h3>
              <div className="flex flex-wrap gap-2.5 mt-2">
                {secondarySectors.map((sector, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#2B2B2B]/80 rounded-full text-sm font-medium border border-[#2E5339]/10 shadow-sm">
                    <CheckCircle2 className="size-3.5 text-[#2E5339]/60" />
                    {sector}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
        
        <motion.div variants={itemVariants} className="mt-2">
          <Card className="shadow-lg rounded-2xl bg-gradient-to-r from-[#2E5339] to-[#3a6b48] border-0 text-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
              <Globe className="size-48" />
            </div>
            
            <div className="flex flex-col gap-2 relative z-10 w-full">
              <h3 className="font-serif font-semibold text-[#D4A054] text-xl">Operational Area</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12 mt-2">
                <div className="flex flex-col">
                  <span className="text-white/60 text-xs uppercase tracking-wide">States</span>
                  <span className="text-lg font-semibold mt-0.5 text-[#FAF7F2]">Delhi</span>
                </div>
                <div className="hidden sm:block w-px h-10 bg-white/20"></div>
                <div className="flex flex-col">
                  <span className="text-white/60 text-xs uppercase tracking-wide">Districts</span>
                  <span className="text-lg font-semibold mt-0.5 text-[#FAF7F2]">ALL</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
