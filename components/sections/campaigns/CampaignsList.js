"use client";

import { ArrowRight, BookOpen, HeartPulse, Droplets, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const campaigns = [
  {
    title: "Winter Blanket Drive",
    description: "Winter in rural Bengal can be unforgiving for those without shelter. We are actively distributing high-quality, thermal blankets to the elderly and homeless, ensuring they survive the bitter cold with warmth and dignity.",
    progress: 75,
    goal: "₹5,00,000",
    raised: "₹3,75,000",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1682352689072-7b2c0b8580c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwaW5kaWFuJTIwd29tYW4lMjBjYXJlJTIwY29tcGFzc2lvbnxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: false,
  },
  {
    title: "Clean Drinking Water Project",
    description: "Waterborne diseases remain a critical threat in many remote villages. We are drilling deep borewells and installing advanced purification systems to provide hundreds of families with uninterrupted access to safe, clean drinking water.",
    progress: 40,
    goal: "₹10,00,000",
    raised: "₹4,00,000",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1623593869856-391df37c1cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhJTIwZGFpbHklMjBsaWZlJTIwZG9jdW1lbnRhcnl8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=800",
    reverse: true,
  },
  {
    title: "Girl Child Education Fund",
    description: "Empowering the next generation of female leaders by sponsoring comprehensive education for 500 young girls. This fund covers tuition, study materials, and uniforms, breaking the barriers of gender inequality in rural education.",
    progress: 90,
    goal: "₹8,00,000",
    raised: "₹7,20,000",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjaGlsZHJlbiUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbiUyMHJ1cmFsJTIwY2hhcml0eXxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: false,
  },
  {
    title: "Community Kitchen Setup",
    description: "Hunger should never be a daily reality. We are building a sustainable, fully-operational community kitchen designed to serve hot, nutritionally balanced meals to destitute families and daily wage laborers every single day.",
    progress: 25,
    goal: "₹15,00,000",
    raised: "₹3,75,000",
    icon: Utensils,
    image: "https://images.unsplash.com/flagged/photo-1577604981316-298e453a19dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVsaWVmJTIwZGlzdHJpYnV0aW9uJTIwaW5kaWElMjB2b2x1bnRlZXJzfGVufDF8MHx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: true,
  }
];

export function CampaignsList() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-20 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col gap-16 md:gap-24">
        {campaigns.map((item, index) => (
          <div 
            key={index} 
            className={`flex flex-col ${item.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 md:gap-12 lg:gap-16`}
          >
            <motion.div 
              initial={{ opacity: 0, x: item.reverse ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-full lg:w-1/2 shadow-lg rounded-3xl overflow-hidden"
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={item.image}
                alt={item.title}
                className="object-cover w-full h-[250px] sm:h-[300px] md:h-[400px]"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: item.reverse ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut", staggerChildren: 0.2 }}
              className="w-full lg:w-1/2 flex flex-col gap-4"
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="size-12 md:size-14 rounded-2xl bg-[#E8792B]/10 text-[#E8792B] flex justify-center items-center"
              >
                <item.icon className="size-6 md:size-7" />
              </motion.div>
              
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[#2E5339] font-serif font-semibold text-2xl md:text-3xl leading-8 md:leading-9 mt-2"
              >
                {item.title}
              </motion.h3>
              
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[#2B2B2B]/80 text-base md:text-lg leading-relaxed"
              >
                {item.description}
              </motion.p>
              
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-[#2B2B2B]">Raised: {item.raised}</span>
                  <span className="text-[#2B2B2B]/70">Goal: {item.goal}</span>
                </div>
                <div className="w-full bg-[#E8DFD3] rounded-full h-2.5">
                  <div 
                    className="bg-[#E8792B] h-2.5 rounded-full" 
                    style={{ width: item.progress + "%" }}
                  ></div>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-4"
              >
                <Button asChild className="shadow-sm rounded-full bg-[#E8792B] text-white px-8 transition-colors hover:bg-[#D4A054]">
                  <Link href="/donate">
                    Support Campaign
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
