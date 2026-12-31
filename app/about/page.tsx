import Link from 'next/link';
import PageHeading from '@/components/PageHeading';
import ProfilePanel from '@/components/ProfilePanel';

export const metadata = { title: 'Profile' };
export default function AboutPage() {
    return <div className="shell inner-page">
        <Link className="back-link" href="/#profile">← Portfolio</Link>
        <PageHeading eyebrow="Portfolio / 04" title="Profile" description="A brief introduction and contact information." />
        <ProfilePanel />
    </div>;
}
