"use client";
import {
  ShoppingBasket,
  UtensilsCrossed,
  CalendarDays,
  ClipboardList,
  Home,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { useCartStore } from "@/store/useCartStore";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const pathname = usePathname();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const items = useCartStore((state) => state.items);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const getLinkStyles = (path: string) =>
    pathname === path
      ? "text-restaurant-primary"
      : "text-gray-500 hover:text-restaurant-primary";

  return (
    <>
      {/* --- TOP BAR (Fresh White Style) --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo with Fresh Green styling */}
          <Link
            href="/"
            className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-1"
          >
            <span className="text-restaurant-secondary underline decoration-restaurant-primary decoration-4">
              ED
            </span>
            <span className="text-restaurant-primary">-RESTAURANT</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 text-xs uppercase tracking-widest font-bold">
            <Link href="/" className={getLinkStyles("/")}>
              Home
            </Link>
            <Link href="/menu" className={getLinkStyles("/menu")}>
              Menu
            </Link>
            <Link
              href="/reservations"
              className={getLinkStyles("/reservations")}
            >
              Reservations
            </Link>
          </div>

          {/* Cart Icon (Updated to ShoppingBasket for the food theme) */}
          <div
            onClick={() => setIsCartOpen(true)}
            className="relative cursor-pointer group p-2 bg-restaurant-primary/10 rounded-full transition-all hover:bg-restaurant-primary/20"
          >
            <ShoppingBasket className="text-restaurant-primary" size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-restaurant-secondary text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in">
                {totalItems}
              </span>
            )}
          </div>
        </div>
      </nav>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* --- MOBILE BOTTOM NAV (App-style / Light Mode) --- */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-t border-gray-100 px-6 py-3">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className={`flex flex-col items-center gap-1 transition-all ${getLinkStyles("/")}`}
          >
            <Home size={20} className={pathname === "/" ? "scale-110" : ""} />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Home
            </span>
          </Link>

          <Link
            href="/menu"
            className={`flex flex-col items-center gap-1 transition-all ${getLinkStyles("/menu")}`}
          >
            <UtensilsCrossed
              size={20}
              className={pathname === "/menu" ? "scale-110" : ""}
            />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Menu
            </span>
          </Link>

          {/* Featured Center Button for Reservations/Booking */}
          <Link
            href="/reservations"
            className="flex flex-col items-center gap-1 group"
          >
            {/* Wrap the icon in a container to handle the background/padding */}
            <div className="relative -top-4 bg-restaurant-primary w-14 h-14 rounded-full shadow-lg shadow-restaurant-primary/30 flex items-center justify-center transition-transform group-hover:scale-110">
              <CalendarDays size={24} className="text-white" />
            </div>

            <span className="text-[9px] font-bold uppercase tracking-tight -mt-3">
              Book Table
            </span>
          </Link>

          {/* <Link
            href="/orders"
            className={`flex flex-col items-center gap-1 transition-all ${getLinkStyles("/orders")}`}
          >
            <ClipboardList
              size={20}
              className={pathname === "/orders" ? "scale-110" : ""}
            />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Orders
            </span>
          </Link> */}

          <div
            onClick={() => setIsCartOpen(true)}
            className={`flex flex-col items-center gap-1 transition-colors ${getLinkStyles("/cart")}`}
          >
            <div className="relative">
              <ShoppingBasket size={20} />
              {/* Only show badge if count > 0 */}
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-restaurant-secondary text-white text-[8px] h-3.5 w-3.5 flex items-center justify-center rounded-full border border-white">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Cart
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
