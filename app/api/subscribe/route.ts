import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { sendPaymentReceivedEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: userDetails } = await supabase.from('users').select('email').eq('id', user.id).single();
    const userEmail = userDetails?.email || user.email;

    const body = await req.json();
    const { plan, utr, amount, fullName, whatsapp, telegram } = body;

    if (!plan || !utr || !amount) {
      return NextResponse.json({ error: 'Missing required payment details' }, { status: 400 });
    }

    const { error } = await supabase.from('subscriptions').insert({
      user_id: user.id,
      plan_name: plan,
      amount: parseFloat(amount),
      utr_number: utr,
      full_name: fullName,
      email: userEmail,
      whatsapp_number: whatsapp,
      telegram_id: telegram,
      status: 'pending'
    });
    
    if (error) {
      console.error('Subscription error:', error);
      throw error;
    }

    // Send confirmation email
    if (userEmail) {
      await sendPaymentReceivedEmail(userEmail, plan, utr);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
