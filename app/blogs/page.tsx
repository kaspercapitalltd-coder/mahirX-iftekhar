import Link from 'next/link';
import { Metadata } from 'next';
import BrandMonogram from '@/components/blog/BrandMonogram';

export const metadata: Metadata = {
  title: 'Trading Insights & Research',
  description: 'Pro-level trading strategies, option setups, and market psychology insights from The Capital Guru analysts.',
};

const BLOG_POSTS = [
  {
    id: 1,
    slug: 'mastering-banknifty-expiry-day-strategies',
    title: 'Mastering BankNifty Expiry Day Strategies',
    excerpt: 'Discover the institutional flow approach to trading zero-to-hero setups on BankNifty weekly expiry.',
    date: 'Oct 12, 2026',
    category: 'Options Strategy',
  },
  {
    id: 2,
    slug: 'risk-management-rules-for-fo-traders',
    title: 'The 1% Rule: Risk Management for F&O Traders',
    excerpt: 'Trading is 20% strategy and 80% psychology. Learn the exact position sizing formula to survive drawdowns.',
    date: 'Oct 05, 2026',
    category: 'Psychology',
  },
  {
    id: 3,
    slug: 'detecting-smart-money-in-options-chain',
    title: 'Detecting Smart Money in the Options Chain',
    excerpt: 'How to decode Open Interest changes and put-call ratios to follow the institutional footprint in the Indian indices.',
    date: 'Sep 28, 2026',
    category: 'Data Analysis',
  },
];

export default function BlogsPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary mb-6">
            Institutional <span className="text-gold">Insights</span>
          </h1>
          <p className="text-xl text-text-muted">
            Advanced F&O strategies, quantitative research, and market psychology for the 1% traders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link href={`/blogs/${post.slug}`} key={post.id} className="group flex flex-col h-full bg-bg-secondary rounded-2xl border border-border overflow-hidden hover:border-gold/50 transition-all duration-300">
              <div className="relative h-64 w-full overflow-hidden flex items-center justify-center bg-black/40">
                <BrandMonogram size="md" className="group-hover:scale-110 transition-transform duration-500 ease-out" />
                <div className="absolute top-4 left-4 bg-bg-primary/90 backdrop-blur-sm border border-border px-3 py-1 rounded-full text-xs font-bold text-gold uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow text-left">
                <p className="text-text-muted text-sm mb-3">{post.date}</p>
                <h3 className="text-2xl font-serif font-bold text-text-primary mb-4 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-muted mb-6 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-gold font-medium mt-auto">
                  Read Article
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
