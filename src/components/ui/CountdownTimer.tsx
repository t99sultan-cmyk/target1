"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
    milliseconds: 99
  });

  useEffect(() => {
    // Set target time to 24 hours from now
    const targetTime = new Date().getTime() + 24 * 60 * 60 * 1000;

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance < 0) return;

      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);
      const ms = Math.floor((distance % 1000) / 10); // get 2 digits for ms

      setTimeLeft({ hours: h, minutes: m, seconds: s, milliseconds: ms });
      requestAnimationFrame(updateTimer);
    };

    const animationId = requestAnimationFrame(updateTimer);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const formatUnit = (unit: number) => unit.toString().padStart(2, "0");

  return (
    <div className="w-full flex flex-col items-center justify-center my-6">
      <div className="text-xs font-bold uppercase tracking-widest text-pink-500 mb-2 animate-pulse">
        🔥 Предложение сгорает через:
      </div>
      <div className="flex gap-2">
        <TimeBox value={formatUnit(timeLeft.hours)} label="ЧАС" />
        <span className="text-2xl font-black text-slate-800 self-start mt-2">:</span>
        <TimeBox value={formatUnit(timeLeft.minutes)} label="МИН" />
        <span className="text-2xl font-black text-slate-800 self-start mt-2">:</span>
        <TimeBox value={formatUnit(timeLeft.seconds)} label="СЕК" />
        <span className="text-2xl font-black text-pink-500 self-start mt-2">.</span>
        <TimeBox value={formatUnit(timeLeft.milliseconds)} label="МС" isMs />
      </div>
    </div>
  );
}

function TimeBox({ value, label, isMs = false }: { value: string | number, label: string, isMs?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center w-[60px] h-[65px] rounded-xl border ${isMs ? 'bg-pink-50 border-pink-200' : 'bg-slate-900 border-slate-700'} shadow-lg relative overflow-hidden`}>
      {/* Gloss effect */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/10 rounded-t-xl" />
      <span className={`text-2xl font-black tabular-nums tracking-tighter ${isMs ? 'text-pink-600' : 'text-white'}`}>
        {value}
      </span>
      <span className={`text-[9px] font-bold ${isMs ? 'text-pink-400' : 'text-slate-400'}`}>
        {label}
      </span>
    </div>
  );
}
