"use client";

import { motion } from "framer-motion";
import { UserX, Users, TrendingUp, Target } from "lucide-react";

export default function ApproachBlock() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <section className="px-6 py-12 bg-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/50" />
      
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-3 leading-tight">
            Почему я, а не <span className="line-through text-slate-400">обычный</span> таргетолог?
          </h2>
          <p className="text-slate-600 font-medium">
            Обычный таргет — это просто клики. Я предлагаю комплексное решение для кратного роста бизнеса.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-4"
        >
          <motion.div variants={itemVariants} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex gap-4 opacity-50 relative overflow-hidden">
            <div className="bg-slate-200 p-3 rounded-xl h-fit">
              <UserX className="w-6 h-6 text-slate-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-500 mb-1">Обычный подход</h3>
              <p className="text-sm text-slate-400">Настроил рекламу, отправил трафик, слил бюджет — ответственность закончена.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-gradient-to-br from-pink-50 to-white p-5 rounded-2xl border border-pink-100 flex gap-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-400/5 rounded-full blur-[30px]" />
            <div className="bg-white p-3 rounded-xl h-fit shadow-sm text-pink-500 z-10">
              <Target className="w-6 h-6" />
            </div>
            <div className="z-10">
              <h3 className="font-bold text-slate-900 mb-1">Комплексная система</h3>
              <p className="text-sm text-slate-600">Анализ, креативы, воронка, CRM и консультации по продажам. Я отвечаю за финальный результат — рост выручки.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
