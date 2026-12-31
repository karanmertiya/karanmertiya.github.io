import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { BlogPost } from '@/data/blog';

export default function NoteCard({ post }: { post: BlogPost }) {
    return <article className="note-card">
        <Link href={`/blog/${post.slug}`} className="note-image-link" aria-label={`Read ${post.title}`}>
            <Image src={post.image.src} alt={post.image.alt} width={700} height={440} sizes="(max-width: 700px) 100vw, 33vw" />
        </Link>
        <div className="note-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
        <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <Link className="text-link" href={`/blog/${post.slug}`}>Read note <ArrowUpRight size={15} /></Link>
    </article>;
}
