import Image from 'next/image';
import { Copy } from 'lucide-react';
import toast from 'react-hot-toast';

export default function UPISection({ amount }: { amount: string }) {
  const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'mahir.7056@waaxis';

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    toast.success('UPI ID copied to clipboard');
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
        <h3 className="text-2xl font-serif font-bold text-text-primary mb-4">Pay via any UPI app</h3>
        
        <div className="bg-bg-primary border border-border rounded-lg p-4 flex items-center justify-between mb-6">
          <span className="font-mono text-gold text-lg tracking-wider">{upiId}</span>
          <button onClick={copyUpi} className="text-text-muted hover:text-gold p-2 transition-colors">
            <Copy className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <span className="text-sm text-text-muted uppercase tracking-widest block mb-1">Amount to Pay</span>
          <span className="text-3xl font-bold text-text-primary">₹{amount}</span>
        </div>

        <div className="bg-red/10 border border-red/20 text-red text-sm p-3 rounded-md mb-6">
          <span className="font-bold">Warning:</span> Do NOT pay any amount other than ₹{amount}. Exact amount required for verification.
        </div>

        <div className="flex gap-4 justify-center md:justify-start items-center">
          <Image src="https://i.ibb.co/bwC2r5n/icons8-google-pay-48.png" alt="Google Pay" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
          <Image src="https://i.ibb.co/Z67Zs9BC/icons8-phone-pe-48.png" alt="PhonePe" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
          <Image src="https://i.ibb.co/gbwHRwfm/icons8-paytm-48.png" alt="Paytm" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
          <Image src="https://i.ibb.co/WpccXWgG/icons8-bhim-upi-50.png" alt="BHIM UPI" width={40} height={40} className="rounded-full bg-white p-1 object-contain" referrerPolicy="no-referrer" />
        </div>
      </div>
    </div>
  );
}
