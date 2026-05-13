export default function RefundPolicyPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-bg-card border-t-2 border-gold p-8 md:p-12 rounded-xl border border-border">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-8 border-b border-border pb-6">Refund & Cancellation Policy</h1>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">Strict No-Refund Policy</h3>
            <p>
              Due to the digital, instantaneous, and proprietary nature of the intelligence, algorithms, and market signals provided by The Capital Guru, we enforce a strict <strong className="text-gold">No-Refund Policy</strong> under all circumstances.
            </p>
            <p>
              Once a subscription is purchased and access to our premium systems, dashboards, or private channels is granted, the transaction is considered final and non-reversible.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">Cancellations</h3>
            <p>
              You may cancel your subscription at any time to prevent future billing. Upon cancellation, your access will remain active until the end of your current paid billing cycle. We do not provide prorated refunds for mid-cycle cancellations.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">Service Interruptions</h3>
            <p>
              In the extremely rare event of a prolonged technical outage on our end that prevents signal delivery for 24+ consecutive hours, we will compensate via extension of subscription length. However, monetary refunds are not issued for technical downtime.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">Purchase Acknowledgment</h3>
            <p>
              By proceeding with payment for any tier at The Capital Guru, you explicitly acknowledge that you have read, understood, and agreed to forfeit any right to refund or chargebacks. Any fraudulent chargeback attempts will be aggressively countered using the digital footprint and usage logs gathered on our platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
