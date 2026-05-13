export default function AboutPage() {
  const principles = [
    { title: "Quality Over Quantity", text: "No overtrading. Wait for high-probability setups, strike only when market aligns with strict algorithmic and price action models." },
    { title: "Capital Preservation First", text: "Survival is rule one. Every setup has precise invalidation levels and strict stop losses. Portfolio protection is highest priority." },
    { title: "Complete Transparency", text: "No vague calls. All trades are binary: exact Entry, Stop Loss, and multiple staged Targets. Nothing ambiguous." },
    { title: "Relentless Execution", text: "F&O demands split-second decisions. Private Telegram infrastructure ensures instant signal delivery without latency." }
  ];

  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-text-primary mb-6">Our Edge Is Your Edge</h1>
          <p className="text-xl text-text-muted leading-relaxed">
            We are a collective of seasoned market veterans and quantitative analysts dedicated to providing retail traders with institutional-grade edge in the highly competitive Indian derivatives market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {principles.map((p, i) => (
            <div key={i} className="bg-bg-card p-8 rounded-xl border border-border border-t-2 border-t-gold shadow-lg">
              <h3 className="text-xl font-bold font-serif text-text-primary mb-4">{p.title}</h3>
              <p className="text-text-muted leading-relaxed text-sm">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-bg-elevated border border-gold/30 rounded-xl p-10 text-center flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="px-6 py-4 flex-1">
            <div className="text-3xl font-bold text-gold font-serif mb-2">2021</div>
            <div className="text-text-muted text-sm uppercase tracking-widest">Founded</div>
          </div>
          <div className="px-6 py-4 flex-1">
            <div className="text-3xl font-bold text-gold font-serif mb-2">4,800+</div>
            <div className="text-text-muted text-sm uppercase tracking-widest">Members</div>
          </div>
          <div className="px-6 py-4 flex-1">
            <div className="text-3xl font-bold text-gold font-serif mb-2">80%+</div>
            <div className="text-text-muted text-sm uppercase tracking-widest">Accuracy</div>
          </div>
          <div className="px-6 py-4 flex-1">
            <div className="text-3xl font-bold text-gold font-serif mb-2">NSE+BSE</div>
            <div className="text-text-muted text-sm uppercase tracking-widest">Coverage</div>
          </div>
        </div>
      </div>
    </div>
  );
}
