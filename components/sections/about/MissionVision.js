"use client";

import { Eye, Target } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export function MissionVision() {
  return (
    <section className="px-6 md:px-12 py-8 md:py-12 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } }
        }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
      >
        <motion.div variants={cardVariants} className="h-full">
          <Card className="shadow-[0_8px_30px_-16px_rgba(46,83,57,0.4)] rounded-2xl bg-[#FAF7F2] border-[#D4A054]/25 border-0 border-solid p-6 md:p-8 gap-4 h-full flex flex-col hover:shadow-[0_12px_40px_-16px_rgba(46,83,57,0.5)] transition-shadow duration-300">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-full bg-[#2E5339]/12 flex justify-center items-center">
                <Target className="size-6 text-[#2E5339]" />
              </div>
              <h3 className="font-serif font-semibold text-[#2E5339] text-2xl leading-8">
                Our Mission
              </h3>
            </CardHeader>
            <CardContent className="p-0 gap-2 flex-grow">
              <p className="leading-relaxed text-[#2B2B2B]/80 text-sm md:text-[15px]">
                To systematically dismantle the barriers of poverty in rural Bengal by providing high-quality education, accessible healthcare, and immediate crisis relief—fostering an ecosystem where every individual is empowered to achieve economic independence and live with unwavering dignity.
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={cardVariants} className="h-full">
          <Card className="shadow-[0_8px_30px_-16px_rgba(232,121,43,0.4)] rounded-2xl bg-[#FAF7F2] border-[#D4A054]/25 border-0 border-solid p-6 md:p-8 gap-4 h-full flex flex-col hover:shadow-[0_12px_40px_-16px_rgba(232,121,43,0.5)] transition-shadow duration-300">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-full bg-[#E8792B]/12 flex justify-center items-center">
                <Eye className="size-6 text-[#E8792B]" />
              </div>
              <h3 className="font-serif font-semibold text-[#2E5339] text-2xl leading-8">
                Our Vision
              </h3>
            </CardHeader>
            <CardContent className="p-0 gap-2 flex-grow">
              <p className="leading-relaxed text-[#2B2B2B]/80 text-sm md:text-[15px]">
                We envision a just and equitable society where geographical isolation no longer dictates human potential. A world where every child enjoys the right to learn, every elder receives compassionate care, and vibrant, self-reliant communities thrive in harmony.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
