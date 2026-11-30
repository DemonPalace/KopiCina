"use client";

import Link from "next/link";
import { motion } from "motion/react";
import React, { useState } from "react";
import {ArrowRight} from "lucide-react";

export default function Button4() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href="/pricing"
      className="group relative inline-flex h-14 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-white/20 bg-[#633b25] px-7 text-[15px] font-bold text-white shadow-[0_12px_30px_rgba(99,59,37,.22)] transition-[transform,box-shadow,background-color] duration-300 hover:bg-[#432719] hover:shadow-[0_16px_36px_rgba(67,39,25,.28)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#633b25]/20 focus-visible:ring-offset-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-0 -left-12 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        animate={{ x: isHovered ? 280 : 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      />
      <span className="relative">Lihat Menu</span>
      <motion.span
        aria-hidden="true"
        className="relative flex px-2 size-8 items-center justify-center text-center rounded-full bg-white/15 text-lg leading-none"
        animate={{ x: isHovered ? 3 : 0, rotate: isHovered ? -8 : 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 20 }}
      >
        <ArrowRight className="size-4" />
      </motion.span>
    </Link>
  );
}
 
