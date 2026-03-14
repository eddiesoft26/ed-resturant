"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Clock,
  Utensils,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ReservationForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    occasion: "Dinner",
  });

  const guestOptions = [1, 2, 3, 4, 5, 6, "7+"];
  const timeSlots = ["12:00", "14:00", "16:00", "18:00", "19:30", "21:00"];

  const handleNext = () => setStep((p) => p + 1);
  const handleBack = () => setStep((p) => p - 1);

  console.log(formData);

  //WILL UPDATE FORM HANDLIG WITH REACT-HOOK -FORM LATER.
  const submitReservation = async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc("check_and_book_reservation", {
      customer_name: formData.name,
      whatsapp_number: formData.phone,
      reservation_date: formData.date,
      reservation_time: formData.time,
      guest_count: typeof formData.guests === "number" ? formData.guests : 8,
      occasion: formData.occasion,
      max_capacity: 20,
    });

    if (error) {
      alert("Error: " + error.message);
    } else {
      const result = data[0];
      if (result.success) {
        setSuccess(true);
      } else {
        alert(result.message);
      }
    }
    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-white py-20 px-6">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-12">
          <span className="text-restaurant-primary uppercase tracking-[0.3em] text-xs font-bold">
            Reservations
          </span>
          <h2 className="text-4xl font-serif mt-2">Book a Table</h2>
          <p className="text-gray-500 mt-4">
            Join us for an unforgettable culinary journey.
          </p>
        </header>

        <div className="bg-[#141414] border border-white/5 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {/* STEP 1: GUESTS & DATE */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Users size={16} className="text-restaurant-primary" />{" "}
                        How many guests?
                      </label>
                      <div className="grid grid-cols-4 gap-3">
                        {guestOptions.map((num) => (
                          <button
                            key={num}
                            onClick={() =>
                              setFormData({ ...formData, guests: num as any })
                            }
                            className={`py-3 rounded-xl transition-all ${
                              formData.guests === num
                                ? "bg-restaurant-primary text-white"
                                : "bg-white/5 hover:bg-white/10 text-gray-400"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Calendar
                          size={16}
                          className="text-restaurant-primary"
                        />{" "}
                        Select Date
                      </label>
                      <input
                        type="date"
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-restaurant-primary transition-colors"
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                      />
                    </div>

                    <button
                      onClick={handleNext}
                      disabled={!formData.date}
                      className="w-full bg-restaurant-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 group disabled:opacity-50"
                    >
                      Continue{" "}
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                )}

                {/* STEP 2: TIME & OCCASION */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Clock size={16} className="text-restaurant-primary" />{" "}
                        Preferred Time
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setFormData({ ...formData, time })}
                            className={`py-3 rounded-xl transition-all ${
                              formData.time === time
                                ? "bg-restaurant-primary text-white"
                                : "bg-white/5 hover:bg-white/10 text-gray-400"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div>
                        <label className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                          <Utensils
                            size={16}
                            className="text-restaurant-primary"
                          />{" "}
                          Occasion
                        </label>
                        <div className="flex flex-wrap gap-3">
                          {[
                            "Dinner",
                            "Birthday",
                            "Anniversary",
                            "Business",
                          ].map((occ) => (
                            <button
                              key={occ}
                              type="button" // Important so it doesn't trigger form submit
                              onClick={() =>
                                setFormData({ ...formData, occasion: occ })
                              }
                              className={`px-6 py-3 rounded-full text-sm font-medium transition-all border ${
                                formData.occasion === occ
                                  ? "bg-restaurant-primary border-restaurant-primary text-white"
                                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                              }`}
                            >
                              {occ}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={handleBack}
                        className="flex-1 bg-white/5 py-4 rounded-xl font-bold"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleNext}
                        disabled={!formData.time}
                        className="flex-[2] bg-restaurant-primary py-4 rounded-xl font-bold disabled:opacity-50"
                      >
                        Last Step
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: PERSONAL DETAILS */}
                {step === 3 && (
                  <div className="space-y-6">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-restaurant-primary"
                      onBlur={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Number (e.g. 080...)"
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-restaurant-primary"
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />

                    <button
                      onClick={submitReservation}
                      disabled={loading || !formData.name || !formData.phone}
                      className="w-full bg-restaurant-primary py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]"
                    >
                      {loading ? "Confirming..." : "Confirm Reservation"}
                    </button>
                    <button
                      onClick={handleBack}
                      className="w-full text-gray-500 text-sm"
                    >
                      Modify details
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold">Reservation Secured</h3>
                <p className="text-gray-400 mt-2">
                  See you on {formData.date} at {formData.time}.
                </p>
                <div className="mt-6 flex items-center justify-center gap-2 text-sm">
                  <button
                    onClick={() => window.location.reload()}
                    className="text-restaurant-primary font-bold underline hover:opacity-80"
                  >
                    Make another booking
                  </button>

                  <span className="text-gray-400 font-medium">or</span>

                  <Link
                    href="/menu"
                    className="text-restaurant-primary font-semibold hover:underline hover:text-restaurant-secondary transition-colors"
                  >
                    order a meal
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
