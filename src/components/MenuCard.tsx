'use client';
import Image from 'next/image';
import { ShoppingBasket, Star } from 'lucide-react';
import { MenuItem } from '@/lib/data';

interface MenuCardProps {
  item: MenuItem;
  onAddClick: () => void;
}

export default function MenuCard({ item, onAddClick }: MenuCardProps) {
  return (
    <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-gray-200/50 group transition-all duration-300 hover:-translate-y-2 border border-gray-100">
      {/* Image Container (Image A Style: Rounded & Badge) */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] mb-5">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        
        {/* Top Badges (Image A Style) */}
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

        {/* Action Button (Image A Style: Wide Green Button) */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddClick();
          }}
          className="w-full bg-restaurant-primary hover:bg-opacity-90 text-white py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 mt-4 shadow-lg shadow-restaurant-primary/20"
        >
          <ShoppingBasket size={18} />
          <span className="text-sm font-bold tracking-wide">Order Now</span>
        </button>
      </div>
    </div>
  );
}