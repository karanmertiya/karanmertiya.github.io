import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import PageHeading from '@/components/PageHeading';

export const metadata = { title: 'Field notes' };

export default function BlogPage() {
    return <div className="shell page-shell">
        <PageHeading eyebrow="PORTFOLIO / NOTES" title="Field notes" description="Short technical notes on the ideas, methods and implementation details behind the work." />
        <div className="notes-grid">{blogPosts.map((post, index) => <Link key={post.id} className="note-card" href={`/blog/${post.slug}`}>
            <div className="meta-label">NOTE / {String(index + 1).padStart(2, '0')}</div>
            <div className="card-category"><span className="category-dot" />{post.category}</div>
            <h2>{post.title}</h2><p>{post.excerpt}</p>
            <span className="text-link">Read note <ArrowUpRight size={16} /></span>
        </Link>)}</div>
    </div>;
}
