export default function DisclaimerPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-bg-card border-t-2 border-gold p-8 md:p-12 rounded-xl border border-border">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-8 border-b border-border pb-6">Financial Disclaimer</h1>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <p>
              <strong className="text-text-primary">Important Notice:</strong> The Capital Guru is <strong className="text-gold">NOT SEBI registered</strong>. 
            </p>
            <p>
              The information, analysis, and signals provided on this platform (including our website, Telegram channel, and all communications) are for educational and informational purposes only. Do not construe any information as investment, financial, or trading advice.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">Risk Warning</h3>
            <p>
              Trading in derivatives (Futures and Options) involves substantial risk of loss and is not suitable for every investor. The valuation of futures and options may fluctuate, and as a result, clients may lose more than their original investment. 
            </p>
            <p>
              Past performance is not necessarily indicative of future results. The simulated or hypothetical performance results have certain inherent limitations. Unlike the results shown in an actual performance record, these results do not represent actual trading.
            </p>
            <h3 className="text-xl font-bold text-text-primary mt-8 mb-4">No Liability</h3>
            <p>
              The Capital Guru, its authors, affiliates, and representatives accept no liability whatsoever for any direct or consequential loss arising from any use of the information contained herein. You are solely responsible for your own investment decisions. We highly recommend consulting with a certified financial advisor or SEBI registered analyst before executing any trades.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
