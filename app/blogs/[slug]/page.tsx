import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { ChevronLeft } from 'lucide-react';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // Mock content
  const post = {
    title: params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    content: `
      <p>Trading in the Indian Futures and Options (F&O) market requires a combination of technical analytical skills, psychological resilience, and a deep understanding of market mechanics. In this article, we delve into the core principles that separate institutional traders from the retail crowd.</p>
      
      <h2>Understanding the Landscape</h2>
      <p>The NSE and BSE offer a variety of derivative instruments. Nifty and Bank Nifty remain the most liquid indices for option buyers and sellers alike. However, liquidity is a double-edged sword that requires careful navigation.</p>
      
      <blockquote>"Risk comes from not knowing what you're doing." - Warren Buffett</blockquote>
      
      <h2>Strategic Execution</h2>
      <p>Most successful traders don't just 'guess' directions. They use quantitative models and institutional flow data to identify high-probability zones. At The Capital Guru, we focus on providing these insights with clinical precision.</p>
    `,
    date: "May 10, 2024",
    author: "TCG Editorial Team"
  };

  return (
    <div className="min-h-screen bg-bg-primary py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/blogs" 
          className="inline-flex items-center gap-2 text-gold hover:text-gold-hover transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Insights
        </Link>

        {/* Hero Section with Monogram */}
        <div className="w-full aspect-[21/9] bg-bg-card rounded-3xl border border-border flex items-center justify-center relative overflow-hidden mb-12 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.1),_transparent_70%)]" />
          <BrandLogo type="monogram" size={120} className="opacity-80" />
        </div>

        <article className="prose prose-invert max-w-none">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-sm text-text-muted">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
                  <span className="text-gold text-[10px] font-bold">TCG</span>
                </div>
                <span>{post.author}</span>
              </div>
              <div className="w-1.5 h-1.5 bg-border rounded-full" />
              <span>{post.date}</span>
            </div>
          </header>

          <div 
            className="text-text-muted leading-relaxed text-lg space-y-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        <div className="mt-20 pt-12 border-t border-border flex flex-col items-center text-center">
          <BrandLogo size={60} className="mb-6" />
          <p className="text-text-muted italic mb-6">"Elite institutional-grade trading intelligence."</p>
          <div className="text-[10px] text-text-dim max-w-lg">
            MANDATORY DISCLAIMER: The Capital Guru is not SEBI-registered. All signals are for educational and informational purposes only.
          </div>
        </div>
      </div>
    </div>
  );
}
