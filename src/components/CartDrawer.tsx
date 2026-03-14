"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingBasket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";

import { useCartStore } from "@/store/useCartStore";
import { supabase } from "@/lib/supabase";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  // Destructure removeFromCart instead of removeItem to match your refactored store
  const { items, removeFromCart, getTotal, clearCart } = useCartStore(); 
  const [pickupTime, setPickupTime] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

  const saveOrderToDb = async (paymentRef: string) => {
    const formattedNumber = whatsappNumber.startsWith("0")
      ? `234${whatsappNumber.slice(1)}`
      : whatsappNumber;
      
    const { error } = await supabase.from("orders").insert([
      {
        customer_name: customerName,
        whatsapp_number: formattedNumber,
        items: items,
        total_price: getTotal(),
        payment_reference: paymentRef,
        pickup_time: pickupTime,
        status: "pending",
      },
    ]);

    if (error) {
      console.error("DB Error:", error.message);
      return;
    }
  };

  const handlePayment = () => {
    if (items.length === 0 || !pickupTime) return;
    if (!customerName || !whatsappNumber) {
      return alert("Please provide a name and WhatsApp number.");
    }
    const orderRef = `ED-${Math.random().toString(36).toUpperCase().substring(7)}`;
    saveOrderToDb(orderRef);

    const paystack = (window as any).PaystackPop;
    if (!paystack) {
      return alert("Paystack is still loading. Please wait a moment.");
    }

    const amount = getTotal();

    const handler = paystack.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      email: `${whatsappNumber}@ed-restaurant.com`,
      amount: amount * 100,
      ref: orderRef,
      channels: ["bank_transfer", "mobile_money", "bank", "card"],
      callback: function (response: any) {
        setShowSuccess(true);
      },
      onClose: function () {
        console.log("Payment window closed");
      },
      metadata: {
        custom_fields: [
          {
            display_name: "Customer Name",
            variable_name: "customer_name",
            value: customerName,
          },
        ],
      },
    });

    handler.openIframe();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-[85%] md:w-full md:max-w-md bg-white z-[90] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBasket className="text-restaurant-primary" size={24} />
                <h2 className="text-lg font-bold text-restaurant-text">My Basket</h2>
              </div>
              <button onClick={onClose} className="p-2 text-restaurant-primary hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">Your basket is empty</div>
              ) : (
                items.map((item) => (
                  <div key={item.cartId} className="flex flex-col gap-2 border-b border-gray-50 pb-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-restaurant-text">
                          {item.quantity}x {item.name}
                        </h4>
                        
                        {/* --- LISTING SELECTED EXTRAS --- */}
                        {item.selectedExtras && item.selectedExtras.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.selectedExtras.map((extra, idx) => (
                              <span key={idx} className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-md font-medium">
                                + {extra.name}
                              </span>
                            ))}
                          </div>
                        )}

                        <button
                          onClick={() => removeFromCart(item.cartId)} // Fixed: uses removeFromCart and cartId
                          className="text-[10px] text-red-500 font-bold mt-2 hover:underline"
                        >
                          Remove Item
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <span className="font-bold text-sm block">
                          ₦{(
                            (item.price + item.selectedExtras.reduce((acc, e) => acc + e.price, 0)) * item.quantity
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-4 bg-white rounded-xl border-2 border-gray-100 outline-none focus:border-restaurant-primary"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp Number (e.g., 0913...)"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full p-4 bg-white rounded-xl border-2 border-gray-100 outline-none focus:border-restaurant-primary"
                />
                <div>
                  <label className="block text-[10px] font-black text-restaurant-primary uppercase mb-2 ml-1">Arrival Time</label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full p-4 bg-white rounded-xl border-2 border-gray-200 outline-none font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mb-6 px-1">
                <span className="text-gray-500 text-sm">Grand Total</span>
                <span className="text-xl font-black text-restaurant-text">
                  ₦{getTotal().toLocaleString()}
                </span>
              </div>

              <button
                onClick={handlePayment}
                disabled={items.length === 0 || !pickupTime}
                className="w-full bg-restaurant-primary disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                Confirm & Pay <ArrowRight size={16} />
              </button>
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-[100] bg-white flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="w-20 h-20 bg-restaurant-primary/10 rounded-full flex items-center justify-center mb-6 text-restaurant-primary">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-restaurant-text mb-2">Order Confirmed!</h2>
                  <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                    We've received your pre-order. Your meal will be ready for pickup at{" "}
                    <span className="font-bold text-restaurant-primary">{pickupTime}</span>.
                  </p>
                  <button
                    onClick={() => {
                      clearCart();
                      setShowSuccess(false);
                      onClose();
                    }}
                    className="bg-restaurant-primary text-white px-10 py-3 rounded-xl font-bold text-sm shadow-lg"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}