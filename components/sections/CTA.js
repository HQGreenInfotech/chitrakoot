"use client";

import { Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-16 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="rounded-3xl bg-[#FAF7F2] border-[#E8DFD3] border-2 border-solid px-6 md:px-16 py-12 md:py-20 relative overflow-hidden"
      >
        <motion.div 
          animate={{ 
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity }}
          className="absolute inset-0 opacity-50 bg-[length:200%_200%] bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none"
        />
        
        <div className="relative z-10 flex flex-col items-center gap-6 text-center max-w-2xl mx-auto">
          <h2 className="font-serif font-semibold text-[#2E5339] text-3xl md:text-5xl leading-tight md:leading-12">
            Ignite Change With Every Action
          </h2>
          <p className="leading-relaxed text-[#2B2B2B]/70 text-base md:text-lg leading-6 md:leading-7 mb-4">
            A single act of generosity can alter the trajectory of a child's life forever. Stand with us—donate, volunteer, or advocate—and become the catalyst for lasting transformation.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto shadow-md rounded-full bg-[#E8792B] text-white text-base leading-6 px-10 py-6 transition-colors hover:bg-[#D4A054]">
                <Heart className="size-5 mr-2" />
                Donate Now
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-white rounded-full text-[#2E5339] text-base leading-6 border-[#E8DFD3] border-2 border-solid px-10 py-6 transition-colors hover:bg-[#2E5339]/5">
                Become a Volunteer
                <Users className="size-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
