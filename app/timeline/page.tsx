import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PageHeading from '@/components/PageHeading';
import TimelineList from '@/components/TimelineList';

export const metadata = { title: 'Timeline' };

export default function TimelinePage() {
    return <div className="shell page-shell">
        <Link href="/projects" className="back-link"><ArrowLeft size={16} /> Project library</Link>
        <PageHeading eyebrow="PORTFOLIO / TIMELINE" title="Project timeline" description="Milestones and project history across systems research and developer tools." />
        <TimelineList />
    </div>;
}
