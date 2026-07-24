"use client";

import { BookOpen, Camera } from "lucide-react";
import { motion } from "framer-motion";

export function OurStory() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 px-6 md:px-12 py-12 md:py-16 items-center gap-12 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative shadow-[0_10px_40px_-12px_rgba(232,121,43,0.35)] rounded-2xl h-[350px] sm:h-[450px] lg:h-[500px] overflow-hidden"
      >
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
          src="https://images.unsplash.com/photo-1738992696295-ce6b85532ca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjaGFyaXR5JTIwZm91bmRlcnMlMjBjb21tdW5pdHklMjBzZXJ2aWNlJTIwZWxkZXJseSUyMHZvbHVudGVlcnMlMjBzZXBpYXxlbnwxfDF8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=600"
          alt="Founders of the trust"
          className="object-cover sepia-[0.35] saturate-[0.9] w-full h-full"
        />
        <div className="bg-gradient-to-t from-[#2E5339]/90 to-transparent absolute inset-x-0 bottom-0 h-32 pointer-events-none" />
        <div className="text-white text-xs md:text-sm leading-4 flex absolute left-6 bottom-6 items-center gap-2">
          <Camera className="size-4" />
          Founding volunteers, 1998
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }}
        className="flex flex-col gap-4"
      >
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex font-medium uppercase text-[#E8792B] text-xs md:text-sm tracking-[2px] items-center gap-2"
        >
          <BookOpen className="size-4" />
          Since 1998
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-tight"
        >
          Our Story
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="leading-relaxed text-[#2B2B2B]/80 text-sm md:text-[15px]"
        >
          Chitrakoot Sewa Samiti was born out of a profound realization: that progress is hollow if it leaves the most vulnerable behind. In 1998, a dedicated group of ordinary citizens in rural Bengal witnessed the harsh realities of poverty and decided they could no longer remain bystanders. What began as a modest effort to distribute warm blankets during a biting winter soon evolved into an unyielding commitment to humanitarian service.
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="leading-relaxed text-[#2B2B2B]/80 text-sm md:text-[15px]"
        >
          For over two and a half decades, we have walked hand-in-hand with marginalized farmers, struggling students, and neglected elders. Rather than imposing top-down solutions, every clinic we build and every scholarship we fund is born from active listening. We embed ourselves in the communities we serve, ensuring our aid is not just effective, but deeply respectful of the people's dignity.
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="leading-relaxed text-[#2B2B2B]/80 text-sm md:text-[15px]"
        >
          Today, our grassroots movement has blossomed into a robust trust, championed by a vast network of selfless volunteers and generous patrons. Though our scale has changed, our foundational ethos remains identical: to serve the divine by serving humanity, quietly and honestly.
        </motion.p>
      </motion.div>
    </section>
  );
}
