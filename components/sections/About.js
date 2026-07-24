"use client";

import { Flower, Flower2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 px-6 md:px-12 py-12 md:py-16 items-center gap-12 overflow-hidden max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative"
      >
        <motion.img
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          src="https://images.unsplash.com/photo-1609252509229-364936a1d1a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB2b2x1bnRlZXJzJTIwaGVscGluZyUyMGNoaWxkcmVuJTIwcnVyYWx8ZW58MXwwfHx8MTc4NDQ4ODI1NHww&ixlib=rb-4.1.0&q=80&w=800"
          alt="Volunteers with the community"
          className="object-cover shadow-lg rounded-2xl w-full h-[350px] sm:h-[400px] lg:h-[500px]"
        />
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", delay: 0.5, stiffness: 200 }}
          className="text-cream shadow-lg rounded-xl bg-[#2E5339] flex absolute -right-5 -bottom-5 px-5 py-3 items-center gap-2"
        >
          <Flower2 className="size-5 text-[#D4A054]" />
          <span className="font-serif text-[#FAF7F2] text-sm leading-5">
            Rooted in community
          </span>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }}
        className="flex flex-col gap-4"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-medium uppercase text-[#D4A054] text-sm leading-5 tracking-[3.2px] flex items-center gap-2"
        >
          <Flower className="size-4" />
          Who We Are
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-tight md:leading-10"
        >
          Empowering Communities Through Dedicated Seva
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="leading-relaxed text-[#2B2B2B]/75 text-base leading-6"
        >
          Founded on the core philosophy that true fulfillment lies in elevating others, Chitrakoot Sewa Samiti has grown from a modest grassroots initiative into a dynamic force for social good across Bengal. We recognize that poverty and lack of opportunity are complex challenges requiring holistic solutions.
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="leading-relaxed text-[#2B2B2B]/75 text-base leading-6"
        >
          Whether we are establishing free medical clinics in remote villages, distributing winter garments to vulnerable families, or providing scholarships to brilliant but marginalized students, our mission is driven by absolute transparency and an unwavering network of passionate volunteers. Every initiative we launch is a step toward building a society where dignity and basic human rights are accessible to all.
        </motion.p>
        
        <motion.a 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ x: 5 }}
          className="font-medium text-[#E8792B] flex mt-2 items-center gap-2 w-fit cursor-pointer"
        >
          Read Our Story
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </motion.a>
      </motion.div>
    </section>
  );
}
