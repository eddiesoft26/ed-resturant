'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS, MenuItem } from '@/lib/data';
import MenuCard from './MenuCard';
import CustomizerModal from './CustomizerModal';

const CATEGORIES = ['All', 'Soup', 'Rice', 'Yam', 'Drinks'];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* --- Section Header --- */}
      <header className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-restaurant-text">
          Delicious Food Menu
        </h2>
        <div className="w-20 h-1.5 bg-restaurant-primary mx-auto mt-4 rounded-full" />
      </header>

      {/* --- Category Filter (Pill Button Design) --- */}
      <nav className="flex flex-wrap justify-center gap-3 md:gap-6 mb-16">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`py-3 px-8 rounded-xl text-sm font-bold transition-all duration-300 shadow-sm ${
              activeCategory === cat 
                ? 'bg-restaurant-primary text-white scale-105 shadow-restaurant-primary/20' 
                : 'bg-restaurant-secondary text-white hover:opacity-90'
            }`}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* --- Responsive Grid Gallery --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <MenuCard 
                item={item} 
                onAddClick={() => {
                  setSelectedItem(item);
                  setIsModalOpen(true);
                }} 
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* --- Empty State --- */}
      {filteredItems.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-32 text-gray-400 font-medium"
        >
          Working on new recipes for this category!
        </motion.div>
      )}

      {/* Customizer Modal */}
      <CustomizerModal 
        item={selectedItem} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
}