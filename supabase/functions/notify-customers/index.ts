import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7'

Deno.serve(async (req) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    
    const now = new Date();
    const targetDate = new Date(now.getTime() + 5 * 60000); 
    
    // Format to HH:MM (matching your SQL TIME type)
    const targetTime = targetDate.toTimeString().split(' ')[0].substring(0, 5);
    
    console.log(`Checking for orders scheduled at: ${targetTime}`);

    // 2. Query for orders exactly at that time
    const { data: orders, error } = await supabase
      .from('orders')
      .select('status, notification_sent, pickup_time')
      .eq('status', 'paid')
      .eq('notification_sent', false)
      .eq('pickup_time', targetTime);

    if (error) throw error

    // 3. Process Notifications
    const results = [];
    for (const order of orders) {
      // LOGIC: Send to WhatsApp Gateway here
      console.log(`Alerting ${order.customer_name}: Food ready in 5 mins!`);
      
      const { error: updateError } = await supabase
        .from('orders')
        .update({ notification_sent: true, status: 'notified' })
        .eq('id', order.id);
      if (!updateError) results.push(order.id);
    }

    return new Response(JSON.stringify({ sent: results }), { 
      headers: { "Content-Type": "application/json" },
      status: 200 
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
})