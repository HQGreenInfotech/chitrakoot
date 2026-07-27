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
            <motion.p variants={itemVariants} className="text-[#FAF7F2]/70 text-sm md:text-base leading-5 md:leading-6 mt-2 max-w-3xl">
              Integrity is the cornerstone of our work. We maintain complete financial transparency and hold valid registrations to ensure every contribution translates into tangible grassroots impact.
            </motion.p>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-0 gap-6 md:gap-8 mt-4">
            
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  Registration No
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                S- 27794 of 1995
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  Type of NPO
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                Society
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  Date of Registration
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                19-04-1995
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  Registered With
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                Registrar of Societies
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  City & State
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                Shahdara, Delhi
              </span>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  DARPAN ID
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                DL/2022/0308929
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#FAF7F2]/50">
                <CheckCircle2 className="size-4 text-[#E8792B]" />
                <span className="uppercase text-xs md:text-sm tracking-wide">
                  Tax Exemption (80G / 12A)
                </span>
              </div>
              <span className="font-semibold text-[#FAF7F2] text-base md:text-lg pl-6">
                Status Confirmed
              </span>
            </motion.div>

          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
