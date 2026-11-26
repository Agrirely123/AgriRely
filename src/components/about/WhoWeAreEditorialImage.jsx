"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhoWeAreEditorialImage() {
  return (
    <motion.div
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
    >
      <Image
        src="/images/about-global-agri.jpg"
        alt="Global agricultural trade connecting farms, logistics, and markets"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </motion.div>
  );
}
