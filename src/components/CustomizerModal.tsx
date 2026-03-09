'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBasket } from 'lucide-react';
import { MenuItem } from '@/lib/data';
import { useCartStore } from '@/store/useCartStore';

interface CustomizerModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomizerModal({ item, isOpen, onClose }: CustomizerModalProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<{ name: string; price: number }[]>([]);

  if (!item) return null;

  const toggleExtra = (extra: { name: string; price: number }) => {
    setSelectedExtras((prev) =>
      prev.find((e) => e.name === extra.name)
        ? prev.filter((e) => e.name !== extra.name)
        : [...prev, extra]
    );
  };

  const handleAddToOrder = () => {
    addItem({
      cartId: `${item.id}-${Date.now()}`,
      id: item.id,
      name: item.name,
      price: item.price,
      quantity,
      extras: selectedExtras,
    });
    onClose();
    setQuantity(1);
    setSelectedExtras([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - Lighter for the fresh theme */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
          />
          
          {/* Modal Content - White, Rounded, and Mobile-Optimized */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full max-w-lg bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] p-6 md:p-8 z-[70] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Mobile "Pull" Indicator */}
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 md:hidden" />

            <button 
              onClick={onClose} 
              className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
            >
              <X size={18} />
            </button>

            <header className="mb-6 pr-8">
              <h2 className="text-2xl font-bold text-restaurant-text mb-1">{item.name}</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </header>

            {/* Extras Section */}
            <div className="mb-8">
              <h3 className="text-restaurant-primary text-xs font-black uppercase tracking-widest mb-4">
                Enhance your meal
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {item.extras.map((extra) => (
                  <label 
                    key={extra.name} 
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      selectedExtras.find(e => e.name === extra.name)
                        ? 'border-restaurant-primary bg-restaurant-primary/5'
                        : 'border-gray-100 bg-gray-50'
                    }`}
                  >
                    <span className="text-sm font-bold text-restaurant-text">
                      {extra.name} <span className="text-gray-400 font-medium ml-1">+₦{extra.price}</span>
                    </span>
                    <input 
                      type="checkbox" 
                      className="accent-restaurant-primary h-5 w-5"
                      onChange={() => toggleExtra(extra)}
                      checked={!!selectedExtras.find(e => e.name === extra.name)}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Footer: Quantity and Button */}
            <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-tight">Quantity</span>
                <div className="flex items-center gap-6 bg-gray-100 px-4 py-2 rounded-xl">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="text-restaurant-primary hover:scale-110 transition-transform"
                  >
                    <Minus size={18} strokeWidth={3} />
                  </button>
                  <span className="w-4 text-center font-black text-restaurant-text text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="text-restaurant-primary hover:scale-110 transition-transform"
                  >
                    <Plus size={18} strokeWidth={3} />
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToOrder}
                className="w-full bg-restaurant-primary text-white py-5 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center gap-3 shadow-lg shadow-restaurant-primary/20 active:scale-95 transition-all"
              >
                <ShoppingBasket size={20} />
                Add to Order — ₦{((item.price + selectedExtras.reduce((a, b) => a + b.price, 0)) * quantity).toLocaleString()}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}