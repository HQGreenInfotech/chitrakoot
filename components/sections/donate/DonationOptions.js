"use client";

import { useState } from "react";
import { BadgeCheck, BookOpen, HandHeart, Lock, Settings, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export function DonationOptions() {
  const [donationType, setDonationType] = useState("one-time");
  const [amount, setAmount] = useState(1000);

  return (
    <section className="px-6 md:px-12 py-12 md:py-16 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Side: Donation Form */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full lg:w-3/5"
        >
          <Card className="shadow-lg rounded-2xl bg-white border-[#E8DFD3] border-1 border-solid p-6 md:p-8">
            <CardContent className="flex p-0 flex-col gap-6 md:gap-8">
              
              {/* Type Selection */}
              <div className="rounded-full bg-[#FAF7F2] border border-[#E8DFD3] flex p-1 w-full">
                <button 
                  onClick={() => setDonationType("one-time")}
                  className={`transition-colors font-semibold rounded-full text-sm md:text-base leading-5 py-2.5 flex-1 ${
                    donationType === "one-time" ? "bg-[#E8792B] text-white shadow-sm" : "text-[#2B2B2B] hover:bg-black/5"
                  }`}
                >
                  One-Time
                </button>
                <button 
                  onClick={() => setDonationType("monthly")}
                  className={`transition-colors font-semibold rounded-full text-sm md:text-base leading-5 py-2.5 flex-1 ${
                    donationType === "monthly" ? "bg-[#E8792B] text-white shadow-sm" : "text-[#2B2B2B] hover:bg-black/5"
                  }`}
                >
                  Monthly
                </button>
              </div>
              
              {/* Amount Selection */}
              <div className="flex flex-col gap-3">
                <span className="font-medium text-[#2B2B2B] text-sm md:text-base leading-5">
                  Choose an amount
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[500, 1000, 2500, 5000].map((preset) => (
                    <button 
                      key={preset}
                      onClick={() => setAmount(preset)}
                      className={`transition-all font-semibold rounded-xl text-sm md:text-base leading-5 border-2 border-solid py-3 ${
                        amount === preset 
                          ? "border-[#E8792B] bg-[#E8792B]/10 text-[#E8792B]" 
                          : "border-[#E8DFD3] text-[#2B2B2B] hover:border-[#E8792B]/50"
                      }`}
                    >
                      ₹{preset}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Custom Amount */}
              <div className="flex flex-col gap-2">
                <label className="font-medium text-[#2B2B2B] text-sm md:text-base leading-5">
                  Custom Amount
                </label>
                <div className="relative">
                  <span className="top-1/2 -translate-y-1/2 font-semibold text-[#2B2B2B]/50 text-base md:text-lg leading-6 absolute left-4">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid pl-8 md:pl-10 pr-4 py-3 md:py-4 focus:outline-none focus:ring-2 focus:ring-[#E8792B]/50 font-medium text-[#2B2B2B]"
                  />
                </div>
              </div>
              
              <div className="bg-[#E8DFD3] w-full h-px" />
              
              {/* Details Form */}
              <div className="flex flex-col gap-4 md:gap-6">
                <span className="font-serif font-semibold text-[#2E5339] text-xl leading-7">
                  Your Details
                </span>
                
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-[#2B2B2B] text-sm leading-5">Full Name</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8792B]/50"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-[#2B2B2B] text-sm leading-5">Email</label>
                    <input
                      type="email"
                      placeholder="you@email.com"
                      className="w-full rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8792B]/50"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-[#2B2B2B] text-sm leading-5">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="w-full rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8792B]/50"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-[#2B2B2B] text-sm leading-5 flex items-center gap-2">
                    PAN
                    <span className="font-normal text-[#2B2B2B]/50 text-xs leading-4">
                      (optional, for 80G receipt)
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="ABCDE1234F"
                    className="w-full rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8792B]/50 uppercase"
                  />
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-3 pt-2">
                <Button className="font-semibold shadow-md hover:shadow-lg rounded-xl bg-[#E8792B] hover:bg-[#D4A054] transition-all text-white text-base md:text-lg leading-6 w-full h-14">
                  <Lock className="size-4 md:size-5 mr-2" />
                  Proceed to Pay ₹{amount}
                </Button>
                <p className="text-[#2B2B2B]/60 text-xs md:text-sm leading-4 flex items-center gap-1.5">
                  <ShieldCheck className="size-4" />
                  Secured by Razorpay
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Right Side: Information */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-2/5 flex flex-col gap-6 md:gap-8"
        >
          <div className="shadow-md rounded-2xl overflow-hidden">
            <div className="relative w-full h-48 md:h-64">
              <img
                src="https://images.unsplash.com/photo-1603185030522-05d4497bb180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhJTIwY29tbXVuaXR5JTIwY2hpbGRyZW4lMjBjaGFyaXR5JTIwZGlzdHJpYnV0aW9ufGVufDF8MHx8fDE3ODQ0ODgyNTJ8MA&ixlib=rb-4.1.0&q=80&w=600"
                alt="Community children served by the trust"
                className="object-cover w-full h-full"
              />
              <div className="bg-gradient-to-t from-[#2E5339]/90 to-transparent absolute inset-0" />
              <p className="font-serif font-medium text-[#FAF7F2] text-sm md:text-base leading-5 md:leading-6 absolute left-4 bottom-4 pr-4">
                Your kindness reaches those who need it most.
              </p>
            </div>
          </div>
          
          <Card className="rounded-2xl bg-white border-[#E8DFD3] border border-solid p-6 gap-4 shadow-sm">
            <CardHeader className="p-0 gap-1 mb-4">
              <CardTitle className="font-serif font-semibold text-[#2E5339] text-xl leading-7">
                Where your money goes
              </CardTitle>
            </CardHeader>
            <CardContent className="flex p-0 flex-col gap-5">
              <div className="rounded-full flex w-full h-3 overflow-hidden bg-[#FAF7F2]">
                <div className="w-[60%] bg-[#E8792B] h-full" />
                <div className="w-[25%] bg-[#2E5339] h-full" />
                <div className="w-[15%] bg-[#D4A054] h-full" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#E8792B]/10 text-[#E8792B] flex justify-center items-center">
                    <HandHeart className="size-4" />
                  </div>
                  <span className="text-[#2B2B2B] text-sm md:text-base leading-5 flex-1">
                    Direct Aid
                  </span>
                  <span className="font-semibold text-[#E8792B] text-sm md:text-base leading-5">
                    60%
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#2E5339]/10 text-[#2E5339] flex justify-center items-center">
                    <BookOpen className="size-4" />
                  </div>
                  <span className="text-[#2B2B2B] text-sm md:text-base leading-5 flex-1">
                    Program Costs
                  </span>
                  <span className="font-semibold text-[#2E5339] text-sm md:text-base leading-5">
                    25%
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#D4A054]/15 text-[#D4A054] flex justify-center items-center">
                    <Settings className="size-4" />
                  </div>
                  <span className="text-[#2B2B2B] text-sm md:text-base leading-5 flex-1">
                    Operations
                  </span>
                  <span className="font-semibold text-[#D4A054] text-sm md:text-base leading-5">
                    15%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="rounded-2xl bg-[#2E5339]/5 border-[#2E5339]/20 border border-solid p-6 gap-3">
            <CardContent className="flex p-0 flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[#2E5339] text-[#FAF7F2] flex justify-center items-center">
                  <ShieldCheck className="size-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-[#2E5339] text-base leading-5">
                    Registered Trust
                  </span>
                  <span className="text-[#2B2B2B]/60 text-xs leading-4 mt-1">
                    Reg. No. IV-01829 / 1998
                  </span>
                </div>
              </div>
              <div className="rounded-lg bg-[#D4A054]/10 border-[#D4A054]/60 border-1 border-dashed flex px-3 py-2.5 items-center gap-2">
                <BadgeCheck className="size-5 text-[#D4A054]" />
                <span className="text-[#2B2B2B]/70 text-sm leading-4 font-medium">
                  80G Tax Exemption Confirmed
                </span>
              </div>
              <p className="text-[#2B2B2B]/60 text-xs md:text-sm leading-4 flex items-center gap-2 mt-1">
                <Lock className="size-4 text-[#2E5339]" />
                100% secure payments · Instant email receipt
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Trust Badges Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="rounded-xl bg-[#FAF7F2] border-[#E8DFD3] border border-solid flex mt-12 flex-col sm:flex-row px-6 md:px-8 py-4 sm:py-6 justify-center items-center gap-4 sm:gap-10 shadow-sm"
      >
        <div className="font-medium text-[#2B2B2B]/70 text-sm md:text-base leading-5 flex items-center gap-2">
          <ShieldCheck className="size-5 text-[#2E5339]" />
          Razorpay Secured
        </div>
        <div className="hidden sm:block bg-[#E8DFD3] w-px h-6" />
        <div className="font-medium text-[#2B2B2B]/70 text-sm md:text-base leading-5 flex items-center gap-2">
          <Lock className="size-5 text-[#2E5339]" />
          SSL Encrypted
        </div>
        <div className="hidden sm:block bg-[#E8DFD3] w-px h-6" />
        <div className="font-medium text-[#2B2B2B]/70 text-sm md:text-base leading-5 flex items-center gap-2">
          <BadgeCheck className="size-5 text-[#2E5339]" />
          Registered NGO
        </div>
      </motion.div>
    </section>
  );
}
