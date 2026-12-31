import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { groups, projects, GroupId } from '@/data/projects';
import PageHeading from '@/components/PageHeading';
import ProjectCard from '@/components/ProjectCard';

export function generateStaticParams() {
    return Object.keys(groups).map(group => ({ group }));
}

export default async function GroupPage({ params }: { params: Promise<{ group: string }> }) {
    const { group } = await params;
    if (!Object.keys(groups).includes(group)) notFound();
    const data = groups[group as GroupId];
    return <div className="shell page-shell">
        <Link className="back-link" href="/projects"><ArrowLeft size={16} /> All projects</Link>
        <PageHeading eyebrow="PORTFOLIO / WORK" title={data.title} description={data.description} />
        <div className="filter-row">
            <Link href="/projects" className="filter-chip">All projects</Link>
            {Object.values(groups).map(item => <Link key={item.id} href={`/projects/${item.id}`} className={item.id === group ? 'filter-chip active' : 'filter-chip'}>{item.title}</Link>)}
        </div>
        <div className="project-grid">{projects.filter(p => p.group === group).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
    </div>;
}
