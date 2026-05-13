export default function PrivacyPolicyPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-bg-card border-t-2 border-gold p-8 md:p-12 rounded-xl border border-border">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-8 border-b border-border pb-6">Privacy Policy</h1>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <p>
              Last Updated: May 2026
            </p>
            <p>
              The Capital Guru (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy and is committed to protecting the personal data of our users and clients. This Privacy Policy details the information we collect, how it is used, and the security measures we employ relative to your data.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">1. Information We Collect</h3>
            <p>
              We may collect minimal personal information essential for service delivery:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4 text-text-muted">
              <li>Contact Details (Email address, Phone number for WhatsApp/Telegram integration)</li>
              <li>Authentication Information (Google OAuth credentials)</li>
              <li>Usage Data (Login timestamps, page views, and API interactions)</li>
            </ul>
            
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">2. How We Use Your Data</h3>
            <p>
              The data collected is utilized strictly for providing and improving our services:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4 text-text-muted">
              <li>Account creation, authentication, and security</li>
              <li>Delivery of proprietary trading signals to via your preferred medium</li>
              <li>Processing payments correctly (handled explicitly by our third-party payment gateways like Stripe; we do not store credit card data natively)</li>
              <li>Monitoring platform stability and blocking unauthorized access/piracy</li>
            </ul>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">3. Data Sharing & Disclosure</h3>
            <p>
              We maintain absolute client confidentiality. Your data is <strong className="text-gold">never sold or leased</strong> to third parties, brokerages, or marketing agencies. Data is only shared with trusted infrastructure providers (e.g., Supabase, Vercel) necessary to run the platform, or if mandated by law enforcement.
            </p>

            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">4. Security Measures</h3>
            <p>
              Our infrastructure employs standard institutional security practices, including SSL/TLS encryption for data in transit and secured databases for data at rest. However, no digital transmission is impervious; user discretion is advised.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
