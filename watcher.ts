import { createClient } from "@supabase/supabase-js";
import axios from "axios";
import * as dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: "./.env.local" });

// Define Types for your project
interface CartItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customer_name: string;
  whatsapp_number: string;
  items: CartItem[];
  total_price: number;
  payment_reference: string;
  pickup_time: string;
  status: string;
  kitchen_notified: boolean;
  notification_sent: boolean;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!; 
const TERMII_API_KEY = process.env.TERMII_API_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function sendWhatsApp(phoneNumber: string, message: string): Promise<boolean> {
  try {
    console.log(`[TERMINAL] 🚀 Sending alert to: ${phoneNumber}`);

    const payload = {
      api_key: TERMII_API_KEY.trim(),
      to: phoneNumber,
      from: "Termii", 
      sms: message,
      type: "unicode",
      channel: "generic",
    };

    const response = await axios.post("https://v3.api.termii.com/api/sms/send", payload, { timeout: 10000 });
    console.log(`[SUCCESS] Message ID: ${response.data.message_id}`);
    return true;
  } catch (err: any) {
    console.error(`[ERROR] Termii failed for ${phoneNumber}:`, err.response?.data || err.message);
    return false;
  }
}

async function runWatcher() {
  const now = new Date();
  const targetDate = new Date(now.getTime() + 5 * 60000);
  const targetTime = targetDate.toTimeString().split(" ")[0].substring(0, 5);

  console.log(`\n[${now.toLocaleTimeString()}] 🔎 Scanning orders...`);

  // Type-safe query
  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .eq("status", "paid")
    .or("kitchen_notified.eq.false,notification_sent.eq.false");

  if (error || !orders) return;

  const typedOrders = orders as Order[];

  for (const order of typedOrders) {
    const itemsList = order.items.map((i) => `• ${i.quantity}x ${i.name}`).join("\n");

    // 👨‍🍳 KITCHEN ALERT
    if (!order.kitchen_notified) {
      console.log(`👨‍🍳 New Paid Order! Notifying Kitchen for ${order.customer_name}...`);
      const kitchenMsg = `🔥 *NEW PAID ORDER*\nRef: ${order.payment_reference}\nCustomer: ${order.customer_name}\nArrival: ${order.pickup_time}\n\nItems:\n${itemsList}\n\n✅ Price: ${order.total_price}\n\n Payment Verified. Start Cooking!`;
      
      const success = await sendWhatsApp("2347016650414", kitchenMsg);
      if (success) {
        await supabase.from("orders").update({ kitchen_notified: true }).eq("id", order.id);
      }
    }

    // ⏰ CUSTOMER ALERT (5-Min Mark)
    if (order.pickup_time.startsWith(targetTime) && !order.notification_sent) {
      console.log(`⏰ Pickup approaching! Notifying Customer: ${order.customer_name}...`);
      const customerMsg = `Hello ${order.customer_name}! your order is almost ready:\n${itemsList}\nSee you in 5 mins!`;
      
      const success = await sendWhatsApp(order.whatsapp_number, customerMsg);
      if (success) {
        await supabase.from("orders").update({ notification_sent: true }).eq("id", order.id);
      }
    }

    await delay(1000);
  }
}

setInterval(runWatcher, 60000);
runWatcher();