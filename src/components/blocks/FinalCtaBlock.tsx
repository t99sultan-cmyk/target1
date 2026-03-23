"use client";

import { motion } from "framer-motion";
import WhatsAppButton from "../WhatsAppButton";

export default function FinalCtaBlock() {
  return (
    <section className="px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-green-50 to-pink-50 -z-10" />
        
        <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
          Готовы пробить потолок в <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">выручке?</span>
        </h2>
        
        <p className="text-slate-600 mb-8 font-medium">
          Запишитесь на маркетинговый разбор, и мы покажем точки роста вашего проекта.
        </p>

        <WhatsAppButton text="Хочу на разбор" />
      </motion.div>
    </section>
  );
}
