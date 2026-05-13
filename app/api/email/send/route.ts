import { NextResponse } from 'next/server';
import { 
  sendWelcomeEmail, 
  sendPasswordChangedEmail, 
  sendLoginAlertEmail 
} from '@/lib/email';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { type, email, details } = await req.json();

    if (!type || !email) {
      return NextResponse.json({ error: 'Type and email required' }, { status: 400 });
    }

    // Auth logic
    if (type !== 'welcome') {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      // Only allow users to send emails to themselves or if they are admin
      if (user.email !== email) {
        const { data: adminData } = await supabase.from('users').select('is_admin').eq('id', user.id).single();
        if (!adminData?.is_admin) {
          return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }
      }
    }

    switch (type) {
      case 'password_changed':
        await sendPasswordChangedEmail(email);
        break;
      case 'welcome':
        await sendWelcomeEmail(email);
        break;
      case 'login_alert':
        const ip = req.headers.get('x-forwarded-for') || 'Unknown';
        const userAgent = req.headers.get('user-agent') || 'Unknown Device';
        await sendLoginAlertEmail(email, ip, userAgent);
        break;
      default:
        return NextResponse.json({ error: 'Invalid email type' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
