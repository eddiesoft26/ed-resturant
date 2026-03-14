"use client";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ShoppingBag } from "lucide-react";

interface ToastProps {
  isVisible: boolean;
  message: string;
}

export default function Toast({ isVisible, message }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm"
        >
          <div className="bg-black/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4">
            <div className="bg-restaurant-primary/20 p-2 rounded-full text-restaurant-primary">
              <ShoppingBag size={20} />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-bold">{message}</p>
              <p className="text-gray-400 text-[10px]">Item added to your basket</p>
            </div>
            <CheckCircle size={18} className="text-green-500" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}