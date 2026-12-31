import Link from 'next/link';
import { notFound } from 'next/navigation';
import { groups, projects, GroupId } from '@/data/projects';
import PageHeading from '@/components/PageHeading';
import ProjectCard from '@/components/ProjectCard';

export function generateStaticParams() { return Object.keys(groups).map(group => ({ group })); }
export default async function GroupPage({ params }: { params: Promise<{ group: string }> }) {
    const { group } = await params;
    if (!Object.keys(groups).includes(group)) notFound();
    const data = groups[group as GroupId];
    return <div className="shell inner-page">
        <Link className="back-link" href="/projects">← All projects</Link>
        <PageHeading eyebrow="Projects / Category" title={data.title} description={data.description} />
        <div className="project-list">{projects.filter(p => p.group === group).map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</div>
    </div>;
}
