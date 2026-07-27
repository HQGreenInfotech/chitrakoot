"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Will I receive a tax receipt for my donation?",
    answer: "Yes. An instant email receipt is issued for every donation. With our 80G certification confirmed, eligible donors will receive a tax-exemption receipt as well."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept UPI, all major debit and credit cards, net banking, and popular wallets — all processed securely through Razorpay."
  },
  {
    question: "Can I cancel a recurring monthly donation?",
    answer: "Absolutely. Monthly donations can be paused or cancelled anytime — just reply to your receipt email or contact us and we'll stop future charges immediately."
  },
  {
    question: "How do I make a large or CSR donation?",
    answer: "For large individual gifts or CSR partnerships, please write to us at chitrakutsewasamiti@gmail.com and our team will assist with documentation and impact reporting."
  },
  {
    question: "Is my personal and payment information safe?",
    answer: "Yes. All transactions are SSL-encrypted and handled by Razorpay. We never store your card details on our servers."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="flex px-6 md:px-12 py-12 md:py-16 flex-col items-center gap-8 max-w-[1400px] mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-2"
      >
        <h2 className="font-serif font-semibold text-[#2E5339] text-3xl md:text-4xl leading-9 md:leading-10">
          Common Questions
        </h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "4rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-full bg-[#D4A054] h-0.5 mt-1" 
        />
      </motion.div>
      
      <div className="max-w-3xl flex flex-col gap-4 w-full">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl bg-white border border-solid transition-colors overflow-hidden ${
                isOpen ? "border-[#E8792B]/30 shadow-sm" : "border-[#E8DFD3]"
              }`}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="text-left flex justify-between items-center gap-4 w-full px-5 py-4 md:py-5"
              >
                <span className={`font-medium text-sm md:text-base leading-5 ${isOpen ? "text-[#E8792B]" : "text-[#2B2B2B]"}`}>
                  {faq.question}
                </span>
                <ChevronDown className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#E8792B]" : "text-[#2B2B2B]/50"}`} />
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 pt-1">
                      <p className="leading-relaxed text-[#2B2B2B]/70 text-sm md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
