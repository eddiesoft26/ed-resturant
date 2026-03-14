"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface MenuExtraProps {
  name: string;
  price: number;
  isSelected: boolean;
  onToggle: () => void;
}

export default function MenuExtrasCard({ name, price, isSelected, onToggle }: MenuExtraProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={(e) => {
        e.stopPropagation(); // Prevents clicking the extra from triggering the main card click
        onToggle();
      }}
      className={`relative flex flex-col items-center p-2 rounded-xl border transition-all min-w-[80px] ${
        isSelected 
        ? "border-restaurant-primary bg-restaurant-primary/10" 
        : "border-white/10 bg-white/5 hover:border-white/30"
      }`}
    >
      {/* Small Checkmark Indicator */}
      {isSelected && (
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="absolute -top-1 -right-1 bg-restaurant-primary rounded-full p-0.5"
        >
          <Check size={10} className="text-white" />
        </motion.div>
      )}

      {/* Placeholder for small extra image or icon */}
      <div className="w-8 h-8 rounded-full bg-white/10 mb-1 flex items-center justify-center text-[10px]">
        {name.substring(0, 2).toUpperCase()}
      </div>

      <span className="text-[10px] font-medium text-gray-300 whitespace-nowrap">{name}</span>
      <span className="text-[9px] text-restaurant-primary">+₦{price.toLocaleString()}</span>
    </motion.button>
  );
}