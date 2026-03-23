"use client";

import { motion } from "framer-motion";
import { Rocket, Target, Zap } from "lucide-react";

export default function TestWeekBlock() {
  const features = [
    "Мощная настройка таргета под ключ",
    "Создание до 60 🔥 агрессивных креативов",
    "Разработка E-бота (убойная автоворонка)",
    "Глубокая интеграция CRM-системы",
    "Разбор конкурентов на молекулы",
  ];

  return (
    <section className="px-6 py-12 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-700 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-[60px] -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px] -z-10" />
        
        <div className="absolute top-0 right-0 bg-gradient-to-bl from-blue-500 to-purple-600 text-white text-[10px] font-black uppercase tracking-widest py-2 px-6 rounded-bl-2xl">
          Быстрый старт
        </div>

        <div className="flex items-center gap-4 mb-8 mt-4">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3.5 rounded-2xl text-white shadow-lg shadow-blue-500/30">
            <Rocket className="w-7 h-7" />
          </div>
          <h3 className="text-[1.75rem] font-black text-white uppercase tracking-tighter leading-none">
            Тестовая <br/> <span className="text-blue-400">Неделя</span>
          </h3>
        </div>

        <div className="space-y-4 mb-4">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50"
            >
              <div className="bg-slate-700 p-1.5 rounded-lg">
                <Target className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-slate-200 font-semibold text-sm leading-tight">{feature}</span>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-2 text-blue-400 font-bold uppercase tracking-wider text-sm bg-blue-500/10 py-3 rounded-xl border border-blue-500/20">
          <Zap className="w-5 h-5 fill-current" /> Первые лиды за 7 дней
        </div>
      </motion.div>
    </section>
  );
}
