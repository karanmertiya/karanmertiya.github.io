import Link from 'next/link';
import PageHeading from '@/components/PageHeading';
import NoteCard from '@/components/NoteCard';
import { blogPosts } from '@/data/blog';

export const metadata = { title: 'Notes' };
export default function BlogPage() {
    return <div className="shell inner-page">
        <Link className="back-link" href="/#notes">← Portfolio</Link>
        <PageHeading eyebrow="Portfolio / 03" title="Notes" description="Readable technical stories from the projects." />
        <div className="notes-grid">{blogPosts.map(post => <NoteCard key={post.id} post={post} />)}</div>
    </div>;
}
