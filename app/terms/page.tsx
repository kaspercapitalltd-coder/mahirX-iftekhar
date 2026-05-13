export default function TermsPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-bg-card border-t-2 border-gold p-8 md:p-12 rounded-xl border border-border">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-8 border-b border-border pb-6">Terms of Service</h1>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">1. Acceptance of Terms</h3>
            <p>
              By accessing and registering with The Capital Guru, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our platform or subscribe to our services.
            </p>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">2. Subscription and Payments</h3>
            <p>
              All payments are processed manually via UPI verification. Providing a false UTR number or submitting counterfeit payment proofs will result in an immediate and permanent ban without notice.
            </p>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">3. Refund Policy</h3>
            <p>
              Due to the digital nature of our services and instant access to our proprietary Telegram channel, <strong>we maintain a strict no-refund policy</strong> once Telegram access has been granted.
            </p>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">4. Intellectual Property & Non-Disclosure</h3>
            <p>
              All signals, charts, and content shared within the private Telegram channel are intellectual property of The Capital Guru. Forwarding, taking screenshots, or sharing this information with non-members is strictly prohibited and constitutes a violation of our Non-Disclosure Agreement (NDA).
            </p>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">5. Account Termination</h3>
            <p>
              We reserve the right to terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
