"use client";

import { motion } from "framer-motion";
import { Crown, Check } from "lucide-react";
import WhatsAppButton from "../WhatsAppButton";

export default function MonthlyBlock() {
  const features = [
    "Всё из Тестовой Недели (х4 объем)",
    "Разработка Убойного Продающего Сайта",
    "Техническая поддержка всех систем 24/7",
    "Жесткая еженедельная аналитика",
    "Масштабирование профитных связок",
  ];

  return (
    <section className="px-6 pb-16 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        className="bg-gradient-to-b from-pink-600 to-rose-700 rounded-[2rem] p-1 shadow-[0_20px_50px_rgba(225,29,72,0.4)] relative overflow-hidden"
      >
        <div className="bg-slate-950 rounded-[1.85rem] p-8 h-full relative overflow-hidden">
          {/* Glassmorphism background highlights */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/20 rounded-full blur-[80px] -z-10" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-rose-600/20 rounded-full blur-[60px] -z-10" />
          
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-red-500" />

          <div className="flex flex-col items-center text-center mb-8 mt-2">
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-4 rounded-full text-white shadow-xl shadow-pink-500/40 mb-4 animate-bounce">
              <Crown className="w-8 h-8 fill-current" />
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">
              Месячное <br/> Ведение
            </h3>
            <p className="text-pink-400 font-bold text-sm tracking-widest uppercase">
              Полный маркетинг-арсенал
            </p>
          </div>

          <div className="space-y-4 mb-10">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="shrink-0 mt-0.5 bg-pink-500/20 p-1 rounded-md border border-pink-500/30">
                  <Check className="w-4 h-4 text-pink-500" />
                </div>
                <span className="text-slate-200 font-bold text-[15px] leading-tight pt-0.5">{feature}</span>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 w-full">
            <WhatsAppButton 
              text="ЗАБРАТЬ ВСЕ И СРАЗУ" 
              className="w-full bg-gradient-to-r from-pink-600 to-rose-600 shadow-[0_10px_40px_rgba(225,29,72,0.4)] hover:shadow-[0_10px_40px_rgba(225,29,72,0.6)] py-5 text-lg" 
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
