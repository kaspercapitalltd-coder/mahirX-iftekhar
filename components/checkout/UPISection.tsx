'use client';

import Image from 'next/image';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function UPISection({ amount }: { amount: string }) {
  const [copied, setCopied] = useState(false);
  const upiId = "capitalguru@ybl";

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    toast.success("UPI ID copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-bg-card border border-border rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center">
      <div className="bg-gradient-to-tr from-[#A07828] via-[#E8C96D] to-[#A07828] p-1.5 rounded-2xl shrink-0 w-48 h-48 relative shadow-[0_0_15px_rgba(201,168,76,0.3)]">
        <div className="bg-white w-full h-full rounded-xl relative overflow-hidden flex items-center justify-center">
          <Image 
            src="https://i.ibb.co/vCybdc36/UPI-QR.png" 
            alt="Payment QR Code" 
            fill
            className="object-contain p-2"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      
      <div className="flex-grow text-center md:text-left">
        <h4 className="text-sm font-medium text-text-muted mb-2 uppercase tracking-widest">Pay via UPI QR</h4>
        <p className="text-text-dim text-sm mb-6 max-w-sm">
          Scan the QR code using any UPI app (Google Pay, PhonePe, Paytm, BHIM) to make the payment.
        </p>

        <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
          <div className="bg-bg-primary border border-border px-4 py-2 rounded-lg flex items-center gap-4">
            <span className="font-mono text-gold font-bold">{upiId}</span>
            <button onClick={handleCopy} className="text-text-muted hover:text-white transition-colors">
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex gap-4 justify-center md:justify-start items-center">
          <Image src="https://i.ibb.co/bwC2r5n/icons8-google-pay-48.png" alt="Google Pay" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
          <Image src="https://i.ibb.co/Z67Zs9BC/icons8-phone-pe-48.png" alt="PhonePe" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
          <Image src="https://i.ibb.co/gbwHRwfm/icons8-paytm-48.png" alt="Paytm" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
        </div>
      </div>
    </div>
  );
}
