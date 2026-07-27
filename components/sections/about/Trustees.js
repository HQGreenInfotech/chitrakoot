"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Coins, Target } from "lucide-react";

const trustees = [
  {
    name: "Dr. R.K Yadav",
    role: "President",
    icon: Award,
  },
  {
    name: "Mr. M.S. Rajpoot",
    role: "Secretary",
    icon: BookOpen,
  },
  {
    name: "Mr. Varun Bhardwaj",
    role: "Treasurer",
    icon: Coins,
  },
  {
    name: "Mr. Pallab Chaudhary",
    role: "Program Director",
    icon: Target,
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Trustees() {
  return (
    <section className="flex px-6 md:px-12 py-16 md:py-24 flex-col items-center gap-12 max-w-[1400px] mx-auto w-full relative">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#D4A054]/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <h2 className="font-serif font-semibold text-[#2E5339] text-4xl md:text-5xl tracking-tight">
          Board of Trustees
        </h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "4rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-full bg-[#D4A054] h-1" 
        />
        <p className="text-[#2B2B2B]/70 text-base md:text-lg max-w-xl mt-2 leading-relaxed">
          The dedicated leadership driving our grassroots mission forward with vision and integrity.
        </p>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-6xl"
      >
        {trustees.map((trustee, index) => {
          const Icon = trustee.icon;
          return (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative bg-white/80 backdrop-blur-sm border border-[#2E5339]/10 rounded-2xl p-8 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all overflow-hidden"
            >
              {/* Top border highlight */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#2E5339] to-[#D4A054] opacity-80" />
              
              <div className="w-16 h-16 rounded-full bg-[#2E5339]/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#2E5339]/10 transition-all duration-500">
                <Icon className="w-8 h-8 text-[#D4A054]" strokeWidth={1.5} />
              </div>
              
              <h3 className="font-serif font-semibold text-[#2B2B2B] text-xl md:text-2xl mb-2">
                {trustee.name}
              </h3>
              
              <span className="inline-block px-4 py-1.5 bg-[#2E5339]/5 text-[#2E5339] font-medium text-sm rounded-full">
                {trustee.role}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
