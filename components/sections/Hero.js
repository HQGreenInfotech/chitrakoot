"use client";

import { Sparkles, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
};

export function Hero() {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[700px] h-[85vh] overflow-hidden pb-24 md:pb-12">
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear" }}
        src="https://images.unsplash.com/flagged/photo-1577604981316-298e453a19dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBmb29kJTIwZGlzdHJpYnV0aW9uJTIwZHJpdmUlMjB2b2x1bnRlZXJzJTIwSW5kaWF8ZW58MXwwfHx8MTc4NDQ4ODI1NHww&ixlib=rb-4.1.0&q=80&w=1400"
        alt="Community food distribution drive"
        className="object-cover absolute inset-0 w-full h-full"
      />
      <div className="bg-gradient-to-r from-[#2B2B2B]/85 via-[#2B2B2B]/50 to-transparent absolute inset-0" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative flex px-6 md:px-12 flex-col justify-center gap-6 h-full max-w-[1400px] mx-auto w-full mt-10 md:mt-0"
      >
        <motion.span variants={itemVariants} className="font-medium uppercase text-[#D4A054] text-xs md:text-sm leading-5 tracking-[4px] flex items-center gap-2">
          <Sparkles className="size-4" />
          Selfless Service
        </motion.span>
        
        <motion.h1 variants={itemVariants} className="max-w-xl leading-tight font-serif font-semibold text-white text-4xl sm:text-5xl md:text-6xl md:leading-15">
          Illuminating Lives Through Compassionate Action
        </motion.h1>
        
        <motion.p variants={itemVariants} className="max-w-md leading-relaxed font-light text-white/85 text-base md:text-lg leading-6 md:leading-7">
          For over two decades, Chitrakoot Sewa Samiti has stood as a beacon of hope in rural Bengal—delivering vital education, essential healthcare, and critical relief to those who need it most. Join our movement of selfless service.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row pt-4 md:pt-2 items-start sm:items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto shadow-lg rounded-full bg-[#E8792B] text-white text-base leading-6 px-8 py-6 transition-colors hover:bg-[#D4A054]">
              <Heart className="size-5 mr-2" />
              Donate Now
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-transparent rounded-full text-white text-base leading-6 border-white border-2 border-solid px-8 py-6 transition-colors hover:bg-white/10">
              Learn About Us
              <ArrowRight className="size-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
