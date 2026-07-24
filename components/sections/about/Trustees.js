"use client";

import { motion } from "framer-motion";

const trustees = [
  {
    name: "Anil Chatterjee",
    role: "Founder & Chairman",
    image: "https://images.unsplash.com/photo-1778658585674-d29c1569be26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMGVsZGVyJTIwc21pbGluZyUyMHJ1cmFsfGVufDF8Mnx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    name: "Sumita Das",
    role: "Secretary",
    image: "https://images.unsplash.com/photo-1751660769801-43c0b1161c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0JTIwd2FybSUyMHNtaWxlJTIwdHJhZGl0aW9uYWx8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    name: "Ramen Ghosh",
    role: "Treasurer",
    image: "https://images.unsplash.com/photo-1735882982157-76428cc107e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBlbGRlcmx5JTIwbWFuJTIwcG9ydHJhaXQlMjBzcGVjdGFjbGVzfGVufDF8Mnx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    name: "Priya Mukherjee",
    role: "Program Trustee",
    image: "https://images.unsplash.com/photo-1772037848780-f4c456155b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwc2FyaXxlbnwxfDJ8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    name: "Debashis Roy",
    role: "Field Coordinator",
    image: "https://images.unsplash.com/photo-1577976085628-ea1297582be9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMGJlYXJkJTIwY29tbXVuaXR5JTIwbGVhZGVyfGVufDF8Mnx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=400",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.9 },
  visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Trustees() {
  return (
    <section className="flex px-6 md:px-12 py-10 md:py-16 flex-col items-center gap-8 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-2"
      >
        <h2 className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-9 md:leading-10">
          Our Trustees
        </h2>
        <motion.span 
          initial={{ width: 0 }}
          whileInView={{ width: "3.5rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-full bg-[#D4A054] h-0.5" 
        />
        <p className="text-[#2B2B2B]/60 text-sm leading-5 mt-1">
          The visionaries and field experts driving our grassroots mission forward
        </p>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 w-full"
      >
        {trustees.map((trustee, index) => (
          <motion.div key={index} variants={itemVariants} className="flex flex-col items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="size-28 md:size-32 ring-2 ring-[#D4A054]/60 rounded-full p-1 overflow-hidden"
            >
              <img
                src={trustee.image}
                alt={trustee.name}
                className="object-cover rounded-full w-full h-full"
              />
            </motion.div>
            <div className="flex flex-col items-center text-center">
              <span className="font-semibold text-[#2B2B2B] text-sm md:text-base leading-5">
                {trustee.name}
              </span>
              <span className="text-[#2B2B2B]/55 text-xs md:text-sm leading-4 mt-0.5">
                {trustee.role}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
