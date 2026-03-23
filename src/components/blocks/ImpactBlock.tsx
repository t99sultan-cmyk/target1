"use client";

import { motion } from "framer-motion";
import { MessageSquarePlus, DollarSign, Headset, BarChart4, Zap, Activity } from "lucide-react";

const benefits = [
  {
    icon: <MessageSquarePlus className="w-6 h-6" />,
    title: "Взрывные Заявки",
    description: "Разрываем аукцион. Настраиваем стабильный поток лидов, которые реально хотят купить.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "Жесткое Увеличение Продаж",
    description: "Работаем над конверсией из лида в кэш. Мы не просто гоним трафик, мы делаем деньги.",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: <Headset className="w-6 h-6" />,
    title: "Прокачка Отдела Продаж",
    description: "Разбираем скрипты и работу твоих менеджеров. Хватит сливать горячие лиды.",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: <BarChart4 className="w-6 h-6" />,
    title: "Прозрачная Аналитика",
    description: "Каждый тенге под контролем. Ты точно знаешь, сколько стоит клиент и откуда он пришел.",
    color: "from-purple-500 to-violet-600",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Агрессивные Креативы",
    description: "Создаем сочный визуал, который бьет точно в боль клиента и заставляет кликать.",
    color: "from-orange-500 to-red-600",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Оптимизация Бюджета",
    description: "Отключаем мусорные площадки. Масштабируем связки, которые приносят реальную прибыль.",
    color: "from-cyan-500 to-blue-600",
  }
];

export default function ImpactBlock() {
  return (
    <section className="px-6 py-16 relative bg-slate-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="mb-12 text-center"
      >
        <div className="inline-block bg-red-100 text-red-600 font-black tracking-widest text-xs uppercase px-3 py-1 mb-3 rounded-full">
          Твое преимущество
        </div>
        <h2 className="text-[2rem] leading-tight font-black text-slate-900 uppercase">
          Что ты получаешь <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">на самом деле?</span>
        </h2>
      </motion.div>

      <div className="grid gap-6 relative">
        <div className="absolute left-8 top-10 bottom-10 w-1 bg-gradient-to-b from-blue-500 via-pink-500 to-orange-500 hidden sm:block z-0 opacity-20 rounded-full" />
        
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex items-start gap-5 relative z-10 bg-white p-5 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-shadow"
          >
            <div className={`shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${benefit.color} shadow-lg`}>
              {benefit.icon}
            </div>
            <div className="pt-1">
              <h3 className="font-extrabold text-lg text-slate-900 mb-1 uppercase tracking-tight">{benefit.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{benefit.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
