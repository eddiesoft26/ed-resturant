const { createClient } = require("@supabase/supabase-js");
const axios = require("axios");
// This loads your variables from your existing .env.local
require('dotenv').config({ path: './.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVoanJqdmF3amV4ZXBwdHB4aXN1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjgyODY4MCwiZXhwIjoyMDg4NDA0NjgwfQ.zRYWttWCo9Ce6gCRZxLIUiiXhKmJP4X8irsQvktbcOM";
const TERMII_API_KEY = "TLjYrOvrKldBjsbmsdYihPvBrsOOfTMhMjJDUUYJTqKEPYdyZvxjVzFtxAjBXv";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function sendWhatsApp(phoneNumber, message) {
  try {
    console.log(`[STEP 1] Preparing to call Termii for: ${phoneNumber}`);


    const payload = {
      api_key: TERMII_API_KEY,
      to: phoneNumber,
      from: "TID",
      sms: message,
      type: "unicode",
      channel: "generic",
    };

    console.log(`[STEP 3] Sending Request to Termii v3...`);

    const response = await axios.post(
      "https://v3.api.termii.com/api/sms/send",
      payload,
      {
        timeout: 10000, // 10 second timeout so it doesn't hang forever
      },
    );

    console.log(`[STEP 4] SUCCESS! Message ID: ${response.data.message_id}`);
    console.log("Full Response:", JSON.stringify(response.data));
    return true;
  } catch (err) {
    console.log(`[STEP 4] FAILED!`);
    if (err.response) {
      // The server responded with an error (e.g., 401 Unauthorized)
      console.error("Status:", err.response.status);
      console.error("Data:", JSON.stringify(err.response.data));
    } else if (err.request) {
      // The request was made but no response was received (Internet issue)
      console.error(
        "No response received from Termii. Check your internet/Aba network.",
      );
    } else {
      console.error("Error setting up request:", err.message);
    }
    return false;
  }
}

async function runWatcher() {
  const targetDate = new Date(Date.now() + 5 * 60000);
  const targetTime = targetDate.toTimeString().split(" ")[0].substring(0, 5);

  console.log(
    `[${new Date().toLocaleTimeString()}] 🔎 Scanning for: ${targetTime}`,
  );

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("status", "paid")
    .eq("notification_sent", false);

  if (!orders) return;

  // Filter for exact HH:MM match
  const matchingOrders = orders.filter((o) =>
    o.pickup_time.startsWith(targetTime),
  );

  for (const order of matchingOrders) {
    const itemsList = order.items
      .map((i) => `• ${i.quantity}x ${i.name}`)
      .join("\n");
    const msg = `Hello ${order.customer_name}! Your order is almost ready:\n${itemsList}\nSee you in 5 mins!`;

    const success = await sendWhatsApp(order.whatsapp_number, msg);

    if (success) {
      await supabase
        .from("orders")
        .update({ notification_sent: true })
        .eq("id", order.id);
      console.log(`✅ Notified ${order.customer_name}`);
    }

    await delay(1000); // 1-second polite pause
  }
}

setInterval(runWatcher, 60000);
runWatcher();
