"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { AnimatePresence } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjaGFyaXR5JTIwa2l0Y2hlbiUyMGZvb2R8ZW58MXwwfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Food distribution",
    category: "Relief Work"
  },
  {
    src: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjaGlsZHJlbiUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbiUyMHJ1cmFsJTIwY2hhcml0eXxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Rural education",
    category: "Education"
  },
  {
    src: "https://images.unsplash.com/photo-1609252509229-364936a1d1a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhJTIwZGFpbHklMjBsaWZlJTIwZG9jdW1lbnRhcnl8ZW58MXwyfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Healthcare camp",
    category: "Health"
  },
  {
    src: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx3aW50ZXIlMjBibGFua2V0JTIwY2hhcml0eXxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Winter blanket distribution",
    category: "Relief Work"
  },
  {
    src: "https://images.unsplash.com/photo-1682352689072-7b2c0b8580c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwaW5kaWFuJTIwd29tYW4lMjBjYXJlJTIwY29tcGFzc2lvbnxlbnwxfDB8fHwxNzg0NDg4MjU3fDA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Elderly care support",
    category: "Social Welfare"
  },
  {
    src: "https://images.unsplash.com/photo-1538356111053-748a48e1acb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHB1bXAlMjB2aWxsYWdlJTIwaW5kaWF8ZW58MXwwfHx8MTc4NDQ4ODI1N3ww&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Safe drinking water setup",
    category: "Community"
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwc2Nob29sfGVufDF8MHx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Girl child education support",
    category: "Education"
  },
  {
    src: "https://images.unsplash.com/flagged/photo-1577604981316-298e453a19dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVsaWVmJTIwZGlzdHJpYnV0aW9uJTIwaW5kaWElMjB2b2x1bnRlZXJzfGVufDF8MHx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Volunteers distributing meals",
    category: "Relief Work"
  },
  {
    src: "https://images.unsplash.com/photo-1723005315946-4ba11c55de39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB2aWxsYWdlJTIwY29tbXVuaXR5JTIwZ2F0aGVyaW5nfGVufDF8MXx8fDE3ODQ0ODgyNTd8MA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Village community gathering",
    category: "Community"
  },
];

export function MediaGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="px-6 md:px-12 py-12 md:py-20 max-w-[1400px] mx-auto w-full">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            className="break-inside-avoid"
          >
            <div 
              className="relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm"
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <ZoomIn className="text-white size-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100" />
                <span className="text-white/80 text-xs font-medium tracking-wider uppercase mb-1">{img.category}</span>
                <span className="text-white font-medium text-lg leading-tight">{img.alt}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-8 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="size-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="mt-4 text-center">
                <span className="text-white/60 text-sm font-medium tracking-wider uppercase block mb-1">{selectedImage.category}</span>
                <span className="text-white font-medium text-xl">{selectedImage.alt}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
