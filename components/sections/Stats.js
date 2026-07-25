"use client";

import { Users, CalendarDays, HeartHandshake, HandHeart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView, animate } from "framer-motion";
import { useRef, useEffect } from "react";

function AnimatedCounter({ value }) {
  const numValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, numValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          ref.current.textContent = Math.floor(value).toLocaleString() + suffix;
        }
      });
      return () => controls.stop();
    }
  }, [isInView, numValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { icon: Users, value: "50,000+", label: "Lives Empowered" },
  { icon: CalendarDays, value: "27", label: "Years of Dedicated Seva" },
  { icon: HeartHandshake, value: "500+", label: "Active Volunteers" },
  { icon: HandHeart, value: "120+", label: "Villages Transformed" },
];

export function Stats() {
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative z-10 -mt-10 md:-mt-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full"
    >
      <Card className="shadow-[0_20px_50px_-20px_rgba(232,121,43,0.35)] rounded-2xl bg-[#FAF7F2] border-[#E8DFD3] border-0 border-solid p-6 md:p-8">
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-0 items-center gap-6 sm:gap-8 lg:gap-0 lg:divide-x border-[#E8DFD3]">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex px-4 flex-col items-center gap-2"
            >
              <stat.icon className="size-7 text-[#2E5339] transition-colors hover:text-[#E8792B]" />
              <span className="font-serif font-bold text-[#E8792B] text-4xl leading-10">
                <AnimatedCounter value={stat.value} />
              </span>
              <span className="text-[#2B2B2B]/70 text-sm leading-5">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
