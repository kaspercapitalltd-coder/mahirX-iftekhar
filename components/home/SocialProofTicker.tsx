export default function SocialProofTicker() {
  const items = [
    "Rahul S. just joined the Platinum Channel",
    "Priya M. renewed her Elite membership",
    "Aditya K. secured a +170 pts gain on BANKNIFTY",
    "New institutional trade alert posted in NIFTY",
    "Vikram M. reached 15% monthly ROI milestone",
    "5 spots remaining for the bi-annual discount",
    "Sameer K. just joined from Mumbai",
    "Deepak R. verified 3 successful target hits"
  ];

  return (
    <div className="w-full relative overflow-hidden bg-bg-card border-b border-border py-3 flex">
      {/* Fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-bg-card to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-bg-card to-transparent" />
      
      {/* Scrolling container */}
      <div className="flex animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-3 whitespace-nowrap mx-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green"></span>
            </span>
            <span className="text-sm text-text-muted font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
