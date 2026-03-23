"use client";

import { motion } from "framer-motion";
import WhatsAppButton from "../WhatsAppButton";
import CountdownTimer from "../ui/CountdownTimer";

export default function HeroBlock() {
  return (
    <section className="relative px-6 pt-12 pb-6 overflow-hidden flex flex-col justify-center">
      {/* Aggressive Background glow effects */}
      <div className="absolute top-5 left-5 w-56 h-56 bg-pink-500/30 rounded-full blur-[70px] -z-10" />
      <div className="absolute bottom-5 right-5 w-56 h-56 bg-green-500/30 rounded-full blur-[70px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 py-1.5 px-4 mb-4 rounded-full bg-slate-900 border border-slate-700 shadow-xl">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-black text-white uppercase tracking-widest">
            Хватит сливать бюджет вникуда
          </span>
        </div>

        <h1 className="text-[2.5rem] sm:text-[3rem] font-black text-slate-900 leading-[1.05] tracking-tighter mb-4 uppercase">
          Разберем твой маркетинг и пробьем <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-500 to-rose-600 drop-shadow-sm">
            10+ МЛН ТЕНГЕ
          </span>
        </h1>

        <p className="text-lg text-slate-700 mb-2 leading-tight font-semibold">
          Жесткий аудит. Конкретные цифры. 
          <br/>Без воды и пустых кликов.
        </p>

        <CountdownTimer />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-2"
        >
          <WhatsAppButton text="РАЗНЕСТИ КОНКУРЕНТОВ" className="py-5 text-lg uppercase tracking-wider" />
        </motion.div>
      </motion.div>
    </section>
  );
}
