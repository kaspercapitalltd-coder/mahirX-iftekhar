export default function NDAPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-bg-card border-t-2 border-gold p-8 md:p-12 rounded-xl border border-border">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-8 border-b border-border pb-6">Non-Disclosure & Confidentiality</h1>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <p>
              By accessing the premium services and proprietary systems provided by The Capital Guru, you agree to this Non-Disclosure Agreement (NDA).
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">1. Proprietary Information</h3>
            <p>
              &quot;Proprietary Information&quot; includes, but is not limited to, our quantitative algorithms, trading signals, institutional strategies, risk management frameworks, API endpoints, internal alerts, and exclusive research reports shared within the premium channels.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">2. Non-Distribution Clause</h3>
            <p>
              You agree that all Proprietary Information provided by The Capital Guru is for your absolute personal use only. <strong className="text-red-400">Strictly no redistribution, sharing, or reselling</strong> of our signals, strategies, or research is permitted through any medium (including Telegram groups, WhatsApp, Twitter, Discord, or generic websites).
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">3. Breach of Agreement</h3>
            <p>
              Any violation of this confidentiality clause will result in an immediate lifetime ban from all services with no refund. Furthermore, The Capital Guru reserves the right to pursue strict legal action for damages, intellectual property theft, and corporate espionage.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">4. Intellectual Property</h3>
            <p>
              All software, algorithms, branding, and written content remain the exclusive intellectual property of The Capital Guru. Subscription access grants purely a non-exclusive license to utilize the information for individual trading purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
