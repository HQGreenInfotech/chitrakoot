"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1723005315946-4ba11c55de39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB2aWxsYWdlJTIwY29tbXVuaXR5JTIwZ2F0aGVyaW5nfGVufDF8MXx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Village community gathering",
  },
  {
    src: "https://images.unsplash.com/photo-1755534316951-8a2c8ad3b56f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZHJlbiUyMHNtaWxpbmclMjBzY2hvb2x8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Children smiling at school",
  },
  {
    src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Gaushala and animal care",
  },
  {
    src: "https://images.unsplash.com/photo-1623593869856-391df37c1cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhJTIwZGFpbHklMjBsaWZlJTIwZG9jdW1lbnRhcnl8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Rural daily life",
  },
  {
    src: "https://images.unsplash.com/photo-1677128912094-36d988ce198b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjaGFyaXR5JTIwZm9vZCUyMGRvbmF0aW9uJTIwaGFuZHMlMjBpbmRpYXxlbnwxfDF8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Charity food donation",
  },
  {
    src: "https://images.unsplash.com/flagged/photo-1564308501991-072c27259ba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0JTIwdmlsbGFnZSUyMHdhcm18ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=600",
    alt: "Village woman portrait",
  },
];

export function Gallery() {
  return (
    <section className="bg-[#FAF7F2] py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row mb-8 sm:mb-10 justify-between items-start sm:items-end gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[#2E5339] font-serif font-semibold text-3xl md:text-4xl leading-9 md:leading-10">
              From the Field
            </h2>
            <p className="text-[#2B2B2B]/70 mt-2 text-sm md:text-base">
              Moments of seva captured on the ground.
            </p>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ x: 5 }}
            className="font-medium text-[#E8792B] text-sm md:text-base leading-5 flex items-center gap-1 cursor-pointer"
          >
            View all
            <ArrowRight className="size-4 md:size-5" />
          </motion.a>
        </div>
        
        <div className="overflow-x-auto flex pb-6 gap-4 md:gap-6 hide-scrollbar">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="shrink-0 rounded-2xl w-64 md:w-80 h-48 md:h-60 overflow-hidden shadow-sm"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="object-cover w-full h-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Hide scrollbar CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
