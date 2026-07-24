"use client";

import { Flower, Sun } from "lucide-react";
import { motion } from "framer-motion";

export function Divider() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 0.4, scale: 1 }}
      viewport={{ once: true }}
      className="flex px-6 md:px-12 py-8 justify-center items-center gap-3 max-w-[1400px] mx-auto w-full"
    >
      <Flower className="size-4 text-[#D4A054]" />
      <div className="bg-gradient-to-r from-transparent via-[#D4A054] to-transparent w-32 md:w-40 h-px" />
      <Sun className="size-4 text-[#D4A054]" />
      <div className="bg-gradient-to-r from-transparent via-[#D4A054] to-transparent w-32 md:w-40 h-px" />
      <Flower className="size-4 text-[#D4A054]" />
    </motion.div>
  );
}
