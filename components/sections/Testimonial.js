"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export function Testimonial() {
  return (
    <section className="bg-[#2E5339] px-6 md:px-12 py-12 md:py-20 w-full relative overflow-hidden">
      <div className="bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 absolute inset-0 mix-blend-overlay" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center flex flex-col items-center gap-6 relative z-10 max-w-[1400px] mx-auto w-full"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        >
          <Quote className="size-12 text-[#D4A054]" />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-serif italic font-medium text-[#FAF7F2] text-2xl sm:text-3xl md:text-4xl leading-snug md:leading-10 max-w-4xl"
        >
          &quot;Before the Samiti arrived, affording basic medicine was an impossible dream for my family. Now, not only do we have a reliable health clinic, but my daughter also receives the school books she needs. They didn't just give us charity; they restored our dignity and gave us hope for tomorrow.&quot;
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col items-center gap-1 mt-4"
        >
          <span className="font-semibold text-[#D4A054] text-base leading-6">
            Meera Halder
          </span>
          <span className="text-[#FAF7F2]/70 text-sm leading-5">
            Beneficiary, Sundarbans
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
