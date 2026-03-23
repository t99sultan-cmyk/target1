"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
}

export default function WhatsAppButton({ 
  text = "Оставить заявку на аудит", 
  className = "" 
}: WhatsAppButtonProps) {
  // We'll update this phone number later as requested by the user
  const whatsappLink = "https://wa.me/?text=Здравствуйте! Хочу записаться на маркетинговый аудит.";

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`relative flex items-center justify-center gap-2 w-full py-4 px-6 bg-green-500 text-white font-bold rounded-2xl shadow-[0_8px_30px_rgb(0,255,136,0.3)] hover:shadow-[0_8px_30px_rgb(0,255,136,0.5)] transition-shadow overflow-hidden group ${className}`}
    >
      {/* Shine effect */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
      
      <MessageCircle className="w-6 h-6" />
      <span>{text}</span>
    </motion.a>
  );
}
