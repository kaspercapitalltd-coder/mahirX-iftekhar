import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import BrandMonogram from '@/components/blog/BrandMonogram';

const BLOG_POSTS: Record<string, any> = {
  'mastering-banknifty-expiry-day-strategies': {
    title: 'Mastering BankNifty Expiry Day Strategies',
    date: 'Oct 12, 2026',
    category: 'Options Strategy',
    content: `
      <p>Trading BankNifty on weekly expiry days (Wednesdays) offers massive potential due to gamma expansion, but it also carries the highest risk of complete capital wipeout for retail traders.</p>
      
      <h3>The Gamma Explosion</h3>
      <p>As options approach expiration, out-of-the-money (OTM) options become highly sensitive to underlying asset movements. A sudden 100-point move in BankNifty can cause an option premium to spike from ₹10 to ₹100 within minutes. Institutional players know this, and they often engineer moves to trap retail option sellers.</p>

      <h3>Real Strategy: The 1:30 PM Setup</h3>
      <p>One of our highest probability setups occurs in the second half of the trading session. We look for the following criteria:</p>
      <ul>
        <li>A tight consolidation range between 11:30 AM and 1:30 PM.</li>
        <li>A significant buildup of Open Interest at a nearby strike.</li>
        <li>A sudden spike in volume coupled with a breakout of the consolidation range.</li>
      </ul>
      <p>When these align, we step in with long straddles or directional ITM buying, riding the wave of stop-loss hunting.</p>

      <h3>Risk Management is Key</h3>
      <p>Never risk more than 2% of your total capital on an expiry day "zero-to-hero" trade. It is called zero-to-hero because it often goes to zero. Accept the risk before placing the trade.</p>
    `
  },
  'risk-management-rules-for-fo-traders': {
    title: 'The 1% Rule: Risk Management for F&O Traders',
    date: 'Oct 05, 2026',
    category: 'Psychology',
    content: `
      <p>The number one reason 90% of retail traders lose money in the F&O segment is not bad strategy, but atrocious risk management.</p>

      <h3>The Law of Ruin</h3>
      <p>If you lose 50% of your capital, you need a 100% gain just to get back to breakeven. Institutional funds operate on strict drawdown limits. Retail traders operate on hope. This is why retail loses.</p>

      <h3>Implementing the 1% Rule</h3>
      <p>The rule is simple but incredibly difficult to execute psychologically: <strong>Never risk more than 1% of your total trading capital on a single trade.</strong></p>
      
      <p>If your trading capital is ₹5,00,000, your maximum allowable loss per trade is ₹5,000. Before entering a trade, determine your stop-loss level. Then, calculate your position size so that hitting your stop-loss results in exactly a ₹5,000 loss. No exceptions.</p>

      <h3>The Emotional Check</h3>
      <p>When you risk 1%, you eliminate fear. You can watch the chart objectively. If you are sweating during a trade, your position size is too large. Scale down until the outcome does not affect your emotional state.</p>
    `
  },
  'detecting-smart-money-in-options-chain': {
    title: 'Detecting Smart Money in the Options Chain',
    date: 'Sep 28, 2026',
    category: 'Data Analysis',
    content: `
      <p>The price chart shows where the market has been. The options chain shows where the smart money is placing its bets for the future.</p>

      <h3>Reading Option Selling Signatures</h3>
      <p>Retail traders buy options. Institutional traders sell them. Therefore, massive Open Interest (OI) buildup at specific strikes acts as resistance or support levels, created by well-capitalized players defending those levels.</p>

      <h3>The OI Trap</h3>
      <p>The most lucrative trades happen when institutional levels break. If BankNifty approaches a huge Call OI level, and breaks it with volume, those call sellers are forced into a short squeeze. They must buy the underlying asset to hedge or close their positions, causing an explosive upward move.</p>

      <h3>How We Use It</h3>
      <p>At The Capital Guru, our algorithmic systems monitor OI shifts per minute. We don't try to predict the move; we wait for the trap to spring and enter alongside the momentum.</p>
    `
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await params;
  const post = BLOG_POSTS[p.slug];
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: post.title,
    description: post.content.substring(0, 150).replace(/<[^>]*>?/gm, '') + '...',
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await params;
  const post = BLOG_POSTS[p.slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <Link href="/blogs" className="inline-flex items-center text-text-muted hover:text-gold mb-8 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to Insights
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-bg-secondary border border-border px-3 py-1 rounded-full text-xs font-bold text-gold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-text-muted text-sm">{post.date}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary leading-tight mb-8">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center bg-bg-secondary py-16 rounded-2xl border border-border">
            <BrandMonogram size="lg" />
          </div>
        </div>

        <div 
          className="prose prose-invert prose-lg max-w-none text-text-muted
            prose-headings:font-serif prose-headings:text-text-primary prose-headings:font-bold
            prose-a:text-gold hover:prose-a:text-gold/80 prose-strong:text-text-primary
            prose-li:marker:text-gold prose-ul:list-disc prose-ol:list-decimal"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 pt-8 border-t border-border text-center">
          <BrandMonogram size="sm" className="inline-flex mb-8" />
          <div className="bg-bg-secondary p-8 rounded-2xl border border-border">
            <h3 className="text-2xl font-serif font-bold text-text-primary mb-4">Ready to trade like institutions?</h3>
            <p className="text-text-muted mb-6">Join 4,800+ elite traders receiving real-time signals.</p>
            <Link href="/pricing" className="inline-block bg-gold text-black font-semibold py-3 px-8 rounded hover:bg-[#b0923d] transition-colors">
              View Premium Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
