import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

const BLOG_POSTS = [
  {
    title: "Mastering F&O Trading in India: A Comprehensive Guide",
    slug: "mastering-fo-trading-india",
    excerpt: "Learn the fundamentals of futures and options trading specifically for the Indian market dynamics.",
    date: "May 10, 2024",
    readTime: "8 min read"
  },
  {
    title: "Understanding Option Chain Analysis for Nifty 50",
    slug: "understanding-option-chain-nifty",
    excerpt: "How to interpret open interest and volume data to predict market movements.",
    date: "May 05, 2024",
    readTime: "12 min read"
  },
  {
    title: "The Psychology of Risk Management in Trading",
    slug: "trading-psychology-risk-management",
    excerpt: "Why strategy is only 20% of trading and mindset is the remaining 80%.",
    date: "April 28, 2024",
    readTime: "10 min read"
  }
];

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-bg-primary py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
            Market <span className="text-gold">Insights</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">
            Institutional-grade analysis and educational resources for the modern Indian trader.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link 
              key={post.slug} 
              href={`/blogs/${post.slug}`}
              className="premium-card rounded-2xl overflow-hidden flex flex-col group"
            >
              <div className="aspect-video bg-bg-elevated relative flex items-center justify-center border-b border-border/50 overflow-hidden">
                {/* Monogram placeholder instead of images */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.1),_transparent)]" />
                <BrandLogo type="monogram" size={80} className="transform group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gold/60 mb-4 uppercase tracking-widest font-bold">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-gold/40 rounded-full" />
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-text-muted text-sm line-clamp-3 mb-6 flex-grow">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-gold text-sm font-bold group-hover:gap-2 transition-all">
                  Read Article <span className="ml-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
