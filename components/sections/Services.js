"use client";

import { GraduationCap, Stethoscope, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    title: "Educational Empowerment",
    description: "Equipping young minds in rural areas with comprehensive learning materials, academic scholarships, and dedicated tutoring to break the cycle of poverty.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/flagged/photo-1574097656146-0b43b7660cb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGVkdWNhdGlvbiUyMGNsYXNzcm9vbSUyMEluZGlhJTIwcnVyYWx8ZW58MXwwfHx8MTc4NDQ4ODI1NHww&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    title: "Rural Healthcare Access",
    description: "Deploying fully-equipped mobile medical units and specialist diagnostic camps to ensure isolated families receive timely, life-saving healthcare and medications without cost.",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1727179284783-d8b9e5749dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMGhhbmRzJTIwaGVscGluZyUyMEluZGlhfGVufDF8MHx8fDE3ODQ0ODgyNTR8MA&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    title: "Crisis & Livelihood Relief",
    description: "Rapidly mobilizing nutritional provisions, winter clothing, and everyday survival essentials to support vulnerable populations during severe emergencies and seasonal hardships.",
    icon: Package,
    image: "https://images.unsplash.com/photo-1772727942489-5b3725e65f01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjb21tdW5pdHklMjBncm91cCUyMHBlb3BsZSUyMHRvZ2V0aGVyJTIwb3V0ZG9vcnN8ZW58MXwwfHx8MTc4NDQ4ODI2MHww&ixlib=rb-4.1.0&q=80&w=600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Services() {
  return (
    <section className="flex px-6 md:px-12 py-12 md:py-16 flex-col items-center gap-3 max-w-[1400px] mx-auto w-full">
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-medium uppercase text-[#D4A054] text-sm leading-5 tracking-[3.2px]"
      >
        What We Do
      </motion.span>
      
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-tight md:leading-10 text-center"
      >
        Our Core Pillars of Service
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="max-w-xl text-center text-[#2B2B2B]/70 mb-6"
      >
        Strategic, impact-driven programs designed to create sustainable transformations in the lives of Bengal's most neglected demographics.
      </motion.p>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
      >
        {services.map((service, index) => (
          <motion.div key={index} variants={cardVariants}>
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="h-full"
            >
              <Card className="h-full border-transparent shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl bg-[#FAF7F2] border-black/1 border-2 border-solid p-0 gap-0 overflow-hidden group">
                <div className="overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={service.image}
                    alt={service.title}
                    className="object-cover w-full h-48"
                  />
                </div>
                <CardContent className="flex p-6 flex-col gap-2">
                  <div className="size-9 rounded-full bg-[#E8792B]/10 flex justify-center items-center transition-colors group-hover:bg-[#E8792B]">
                    <service.icon className="size-5 text-[#E8792B] transition-colors group-hover:text-white" />
                  </div>
                  <h3 className="font-serif font-semibold text-[#2E5339] text-xl leading-7">
                    {service.title}
                  </h3>
                  <p className="leading-relaxed text-[#2B2B2B]/70 text-sm leading-5">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
