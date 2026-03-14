"use client";
import Image from "next/image";
import { useState,useEffect } from "react";
import { ShoppingBasket, Star } from "lucide-react";
import { MenuItem } from "@/lib/data";
import MenuExtrasCard from "./MenuExtras";

import { useCartStore } from "@/store/useCartStore";
import Toast from "./Toast";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const { addToCart } = useCartStore();
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [showToast, setShowToast] = useState(false);

  const toggleExtra = (extraName: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraName)
        ? prev.filter((name) => name !== extraName)
        : [...prev, extraName],
    );
  };

  // 1. Calculate the dynamic total for the button label
  const currentTotal = item.price + item.extras
    .filter(e => selectedExtras.includes(e.name))
    .reduce((sum, e) => sum + e.price, 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // 2. Map the strings back to full objects for the store
    const extrasToSave = item.extras.filter(e => selectedExtras.includes(e.name));
    
    addToCart(item, extrasToSave);
    
    setShowToast(true);
    setSelectedExtras([]);
  };

  // Automatically hide the toast after 3 seconds
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-gray-200/50 group transition-all duration-300 hover:-translate-y-2 border border-gray-100">
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] mb-5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        <div className="absolute top-3 left-3 flex gap-2">
          <div className="bg-black/60 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full flex items-center gap-1">
            🔥 <span className="font-medium">Bestseller</span>
          </div>
        </div>

        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
          <Star size={10} className="fill-restaurant-secondary text-restaurant-secondary" />
          <span className="font-bold">4.8</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="px-1 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-restaurant-text leading-tight w-2/3">
            {item.name}
          </h3>
          <span className="text-restaurant-text font-black text-lg">
            ₦{item.price.toLocaleString()}
          </span>
        </div>

        <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 font-medium">
          {item.description}
        </p>

        {/* --- MENU EXTRAS SECTION --- */}
        <div className="mb-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-green-600 mb-3 block">
            Add Extras
          </span>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {item.extras.map((extra) => (
              <MenuExtrasCard
                key={extra.name}
                name={extra.name}
                price={extra.price}
                isSelected={selectedExtras.includes(extra.name)}
                onToggle={() => toggleExtra(extra.name)}
              />
            ))}
          </div>
        </div>

        {/* Action Button: Now shows the dynamic total */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-restaurant-primary hover:bg-opacity-90 text-white py-4 rounded-2xl flex flex-col items-center justify-center gap-0 transition-all active:scale-95 mt-4 shadow-lg shadow-restaurant-primary/20"
        >
          <div className="flex items-center gap-2">
            <ShoppingBasket size={18} />
            <span className="text-sm font-bold tracking-wide">Add to Basket</span>
          </div>
          <span className="text-[10px] opacity-80">Total: ₦{currentTotal.toLocaleString()}</span>
        </button>
      </div>
      <Toast isVisible={showToast} message={`${item.name} added!`} />
    </div>
  );
}