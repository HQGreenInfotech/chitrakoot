"use client";

import { Heart, GraduationCap, Stethoscope, Package, Users } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Heart, value: "5,000+", label: "Lives Touched" },
  { icon: GraduationCap, value: "1,200+", label: "Children Educated" },
  { icon: Stethoscope, value: "3,500+", label: "Patients Treated" },
  { icon: Package, value: "18,000", label: "Ration Kits Given" },
  { icon: Users, value: "250+", label: "Active Volunteers" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.9 },
  visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export function ImpactStats() {
  return (
    <section className="bg-[#2E5339] py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#FAF7F2] font-serif font-semibold text-center text-3xl md:text-4xl leading-9 md:leading-10 mb-10 md:mb-12"
        >
          Our Impact in Numbers
        </motion.h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 md:divide-x md:divide-white/10"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="text-center flex px-2 flex-col items-center gap-3">
              <stat.icon className={`size-8 md:size-10 ${i % 2 === 0 ? "text-[#D4A054]" : "text-[#E8792B]"}`} />
              <div className="flex flex-col gap-1">
                <span className={`font-serif font-bold text-3xl md:text-4xl leading-9 ${i % 2 === 0 ? "text-[#D4A054]" : "text-[#E8792B]"}`}>
                  {stat.value}
                </span>
                <span className="text-[#FAF7F2]/80 text-sm md:text-base leading-5">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
