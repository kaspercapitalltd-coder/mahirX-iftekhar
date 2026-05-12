import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const customer_name = formData.get('customer_name') as string;
    const emailInput = formData.get('email') as string;
    const whatsapp_number = formData.get('whatsapp_number') as string;
    const telegram_id = formData.get('telegram_id') as string;
    const plan = formData.get('plan') as string;
    const utr = formData.get('utr') as string;
    const amount = formData.get('amount') as string;
    const file = formData.get('file') as File | null;

    if (!customer_name || !emailInput || !telegram_id || !plan || !utr || !amount || !file) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Upload to Supabase Storage
    const timestamp = Date.now();
    const safeFilename = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const storagePath = `${user.id}/${timestamp}-${safeFilename}`;

    const { error: uploadError } = await supabase.storage
      .from('payment-screenshots')
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      throw new Error(`Failed to upload screenshot: ${uploadError.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from('payment-screenshots')
      .getPublicUrl(storagePath);

    // Insert into Supabase DB
    const { data: subData, error } = await supabase.from('subscriptions').insert({
      user_id: user.id,
      customer_name,
      email: emailInput,
      whatsapp_number,
      telegram_id,
      plan,
      amount: parseInt(amount, 10),
      utr_number: utr,
      payment_proof_url: publicUrlData.publicUrl,
      status: 'pending'
    }).select('id').single();
    
    if (error) throw error;

    return NextResponse.json({ success: true, id: subData.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
