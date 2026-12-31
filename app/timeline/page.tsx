import Link from 'next/link';
import PageHeading from '@/components/PageHeading';
import TimelineList from '@/components/TimelineList';

export const metadata = { title: 'Timeline' };
export default function TimelinePage() {
    return <div className="shell inner-page">
        <Link className="back-link" href="/#timeline">← Portfolio</Link>
        <PageHeading eyebrow="Portfolio / 02" title="Timeline" description="Project milestones and the work behind them." />
        <TimelineList />
    </div>;
}
