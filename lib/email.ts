import { Resend } from 'resend';
import { 
  getWelcomeEmailTemplate, 
  getPaymentReceivedTemplate, 
  getPaymentApprovedTemplate, 
  getPaymentRejectedTemplate,
  getPasswordChangedTemplate,
  getLoginAlertTemplate
} from './email-templates';

// Ensure you have RESEND_API_KEY in your .env
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'The Capital Guru <onboarding@resend.dev>'; 

export async function sendWelcomeEmail(to: string) {
  if (!resend) return console.warn('Resend API key missing');

  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Welcome to The Capital Guru',
    html: getWelcomeEmailTemplate(),
  });
}

export async function sendPasswordChangedEmail(to: string) {
  if (!resend) return console.warn('Resend API key missing');

  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Security Update: Password Changed',
    html: getPasswordChangedTemplate(),
  });
}

export async function sendLoginAlertEmail(to: string, ip: string, userAgent: string) {
  if (!resend) return console.warn('Resend API key missing');

  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  
  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'New Login to Your Account',
    html: getLoginAlertTemplate(timestamp, userAgent, ip),
  });
}

export async function sendPaymentReceivedEmail(to: string, plan: string, utr: string) {
  if (!resend) return console.warn('Resend API key missing');

  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Payment Received - Verification Pending',
    html: getPaymentReceivedTemplate(plan, utr),
  });
}

export async function sendPaymentApprovedEmail(to: string, plan: string, telegramLink: string) {
  if (!resend) return console.warn('Resend API key missing');

  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Payment Approved - Your Access Link Inside',
    html: getPaymentApprovedTemplate(plan, telegramLink),
  });
}

export async function sendPaymentRejectedEmail(to: string, plan: string, reason: string) {
  if (!resend) return console.warn('Resend API key missing');

  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Payment Verification Failed',
    html: getPaymentRejectedTemplate(plan, reason),
  });
}
