"use client";

import { ArrowRight, GraduationCap, HandHeart, Stethoscope, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const initiatives = [
  {
    title: "Shiksha Education Support",
    description: "By distributing high-quality learning materials, organizing mentorship programs, and funding after-school tutoring, we are ensuring that brilliant minds from underprivileged backgrounds are never forced to abandon their education due to financial constraints.",
    stat: "1,200+ children supported",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjaGlsZHJlbiUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbiUyMHJ1cmFsJTIwY2hhcml0eXxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: false,
  },
  {
    title: "Arogya Health Camps",
    description: "We deploy comprehensive mobile health clinics to the most isolated regions of Bengal, offering expert medical diagnoses, specialized eye-care, and free medications to populations that would otherwise remain untreated.",
    stat: "3,500+ patients treated",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1609252509229-364936a1d1a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhJTIwZGFpbHklMjBsaWZlJTIwZG9jdW1lbnRhcnl8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=800",
    reverse: true,
  },
  {
    title: "Anna Relief Distribution",
    description: "From seasonal hardships to sudden natural disasters, our rapid-response teams deliver vital ration kits, robust winter wear, and freshly cooked meals to stabilize families facing catastrophic circumstances.",
    stat: "500+ families supported",
    icon: HandHeart,
    image: "https://images.unsplash.com/flagged/photo-1577604981316-298e453a19dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVsaWVmJTIwZGlzdHJpYnV0aW9uJTIwaW5kaWElMjB2b2x1bnRlZXJzfGVufDF8MHx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: false,
  },
  {
    title: "Sandhya Elderly Care",
    description: "Honoring our seniors by creating a compassionate support network. We provide necessary monthly groceries, vital medical check-ups, and host vibrant community gatherings to combat isolation and bring joy to their twilight years.",
    stat: "300+ elders cared for",
    icon: Users,
    image: "https://images.unsplash.com/photo-1682352689072-7b2c0b8580c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwaW5kaWFuJTIwd29tYW4lMjBjYXJlJTIwY29tcGFzc2lvbnxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    reverse: true,
  }
];

export function Initiatives() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-20 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col gap-16 md:gap-24">
        {initiatives.map((item, index) => (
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
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-semibold text-[#E8792B] text-sm md:text-base leading-5 flex items-center gap-2 mt-2"
              >
                <TrendingUp className="size-4 md:size-5" />
                {item.stat}
              </motion.div>
              

            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
