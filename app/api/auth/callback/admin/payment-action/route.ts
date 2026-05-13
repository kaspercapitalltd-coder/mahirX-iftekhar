import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { sendPaymentApprovedEmail, sendPaymentRejectedEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // check if user is admin
    const { data: adminData } = await supabase.from('users').select('is_admin').eq('id', user.id).single();
    if (!adminData?.is_admin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json();
    const { action, id, email, plan, telegramLink, reason } = body;

    if (!id || !email || !action || !plan) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (action === 'approve') {
      if (!telegramLink) return NextResponse.json({ error: 'Missing telegram link' }, { status: 400 });
      
      const { error: dbError } = await supabase
        .from('subscriptions')
        .update({
          status: 'active',
          telegram_invite_link: telegramLink,
          starts_at: new Date().toISOString(),
          ends_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        })
        .eq('id', id);

      if (dbError) throw dbError;
      
      await sendPaymentApprovedEmail(email, plan, telegramLink);
    } else if (action === 'reject') {
      if (!reason) return NextResponse.json({ error: 'Missing rejection reason' }, { status: 400 });
      
      const { error: dbError } = await supabase
        .from('subscriptions')
        .update({
          status: 'rejected',
          rejection_reason: reason,
        })
        .eq('id', id);

      if (dbError) throw dbError;
      
      await sendPaymentRejectedEmail(email, plan, reason);
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
