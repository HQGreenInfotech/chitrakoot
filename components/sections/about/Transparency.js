"use client";

import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export function Transparency() {
  return (
    <section className="px-6 md:px-12 py-8 md:py-12 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } }
        }}
      >
        <Card className="shadow-lg rounded-2xl bg-[#2E5339] border-[#2E5339]/20 border-0 border-solid p-6 md:p-8 lg:p-10 gap-6 md:gap-8 flex flex-col">
          <CardHeader className="p-0 gap-2">
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <div className="size-10 md:size-11 rounded-xl bg-[#FAF7F2]/10 flex justify-center items-center">
                <ShieldCheck className="size-5 md:size-6 text-[#D4A054]" />
              </div>
              <h3 className="font-serif font-semibold text-[#FAF7F2] text-2xl md:text-3xl leading-8">
                Registered & Transparent
              </h3>
            </motion.div>
            <motion.p variants={itemVariants} className="text-[#FAF7F2]/70 text-sm md:text-base leading-5 md:leading-6 mt-2">
              Integrity is the cornerstone of our work. We maintain complete financial transparency to ensure every contribution translates into tangible grassroots impact.
            </motion.p>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 p-0 gap-6 md:gap-8 mt-2">
            <motion.div variants={itemVariants} className="flex items-start gap-3">
              <CheckCircle2 className="size-5 text-[#E8792B] mt-0.5" />
              <div className="flex flex-col">
                <span className="uppercase text-[#FAF7F2]/50 text-xs md:text-sm leading-4 tracking-wide">
                  Trust Registration No.
                </span>
                <span className="font-semibold text-[#FAF7F2] text-base md:text-lg leading-6 mt-1">
                  IV-01829 / 1998
                </span>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex items-start gap-3">
              <CheckCircle2 className="size-5 text-[#E8792B] mt-0.5" />
              <div className="flex flex-col">
                <span className="uppercase text-[#FAF7F2]/50 text-xs md:text-sm leading-4 tracking-wide">
                  Year Established
                </span>
                <span className="font-semibold text-[#FAF7F2] text-base md:text-lg leading-6 mt-1">
                  1998
                </span>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex items-start gap-3">
              <CheckCircle2 className="size-5 text-[#E8792B] mt-0.5" />
              <div className="flex flex-col">
                <span className="uppercase text-[#FAF7F2]/50 text-xs md:text-sm leading-4 tracking-wide">
                  Tax Exemption (80G / 12A)
                </span>
                <span className="font-semibold text-[#FAF7F2] text-base md:text-lg leading-6 mt-1">
                  Status Confirmed
                </span>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
