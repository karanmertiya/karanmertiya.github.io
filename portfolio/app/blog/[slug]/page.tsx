import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog';

export function generateStaticParams() { return blogPosts.map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return { title: blogPosts.find(p => p.slug === slug)?.title || 'Note' };
}
export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = blogPosts.find(p => p.slug === slug);
    if (!post) notFound();
    return <article className="shell inner-page">
        <Link className="back-link" href="/#notes">← All notes</Link>
        <header className="article-heading"><div className="eyebrow">{post.category} · {post.readTime}</div>
            <h1>{post.title}</h1><p>{post.excerpt}</p></header>
        <figure className="article-image">
            <Image src={post.image.src} alt={post.image.alt} width={1400} height={850} sizes="(max-width: 800px) 100vw, 900px" />
            <figcaption>Illustrative photograph · <a href={post.image.source}>{post.image.credit}</a></figcaption>
        </figure>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
        <Link className="back-link" href="/#notes">← All notes</Link>
    </article>;
}
