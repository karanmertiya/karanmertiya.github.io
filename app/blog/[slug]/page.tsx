import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog';
import PageHeading from '@/components/PageHeading';

export function generateStaticParams() { return blogPosts.map(post => ({ slug: post.slug })); }

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = blogPosts.find(p => p.slug === slug);
    if (!post) notFound();
    return <div className="shell page-shell">
        <Link href="/blog" className="back-link"><ArrowLeft size={16} /> All notes</Link>
        <PageHeading eyebrow={`FIELD NOTES / ${post.category.toUpperCase()}`} title={post.title} description={post.excerpt} />
        <article className="prose-panel" dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>;
}
