"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  Clock,
  ShoppingBasket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"; // Added CheckCircle
import { useState } from "react";

import { useCartStore } from "@/store/useCartStore";
import { supabase } from "@/lib/supabase";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, getTotal, clearCart } = useCartStore(); // Added clearCart
  const [pickupTime, setPickupTime] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

  // 1. Define sendToKitchen first so it's available
  // const sendToKitchen = (ref: string) => {
  //   const itemsList: string = items
  //     .map((item) => {
  //       const extras =
  //         item.extras.length > 0
  //           ? ` (Extras: ${item.extras.map((e) => e.name).join(", ")})`
  //           : "";
  //       return `• ${item.quantity}x ${item.name}${extras}`;
  //     })
  //     .join("%0A");

  //   const message =
  //     `*PAID PRE-ORDER*%0A` +
  //     `*Ref:* ${ref}%0A%0A` +
  //     `*Scheduled Arrival:* ${pickupTime}%0A` +
  //     `*Status:* 5-min Alert Requested%0A%0A` +
  //     `*Items:*%0A${itemsList}%0A%0A` +
  //     `*Total:* ₦${getTotal().toLocaleString()}%0A%0A` +
  //     `_Payment verified. Please begin preparation._`;

  //   const restaurantNumber = "2347016650414";
  //   window.open(`https://wa.me/${restaurantNumber}?text=${message}`, "_blank");

  //   setShowSuccess(true);
  // };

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

  // 3. Define the main payment handler
  // Inside your CartDrawer component...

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
    // Unique reference for every click

    const handler = paystack.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      email: `${whatsappNumber}@ed-restaurant.com`,
      amount: amount * 100,
      ref: orderRef,
      channels: ["bank_transfer", "mobile_money", "bank", "card"],
      // USE A STANDARD ANONYMOUS FUNCTION FOR THE CALLBACK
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />

          {/* Drawer Content */}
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
                <h2 className="text-lg font-bold text-restaurant-text">
                  My Basket
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-restaurant-primary hover:bg-gray-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  Your basket is empty
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.cartId}
                    className="flex gap-4 border-b border-gray-50 pb-4"
                  >
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-sm text-restaurant-text">
                          {item.quantity}x {item.name}
                        </h4>
                        <span className="font-bold text-sm">
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.cartId)}
                        className="text-[10px] text-red-500 font-bold mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <div className="mb-6">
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
                </div>
                <label className="block text-[10px] font-black text-restaurant-primary uppercase mb-3">
                  Arrival Time
                </label>
                <div className="relative">
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full p-4 bg-white rounded-xl border-2 border-gray-200 outline-none font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 text-sm">Total</span>
                <span className="text-xl font-black text-restaurant-text">
                  ₦{getTotal().toLocaleString()}
                </span>
              </div>

              <button
                onClick={handlePayment} // Fixed from handleCheckout
                disabled={items.length === 0 || !pickupTime}
                className="w-full bg-restaurant-primary disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                Confirm & Pay <ArrowRight size={16} />
              </button>
            </div>

            {/* Success Overlay - High-End Style */}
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
                  <h2 className="text-2xl font-bold text-restaurant-text mb-2">
                    Processing Order!
                  </h2>
                  <p className="text-gray-500 text-sm mb-8">
                    Payment comfirmation on going. Your meal is scheduled for{" "}
                    <span className="font-bold text-restaurant-primary">
                      {pickupTime}
                    </span>
                    . See you then!
                  </p>
                  <button
                    onClick={() => {
                      clearCart();
                      setShowSuccess(false);
                      onClose();
                    }}
                    className="bg-restaurant-primary text-white px-8 py-3 rounded-xl font-bold text-sm"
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
