import ProjectCard from '@/components/ProjectCard';
import PageHeading from '@/components/PageHeading';
import { projects, groups } from '@/data/projects';
import Link from 'next/link';

export const metadata = { title: 'Projects' };
export default function ProjectsPage() {
    return <div className="shell inner-page">
        <PageHeading eyebrow="Portfolio / 01" title="Projects" description="Research and software projects across systems, AI and developer tools." />
        <div className="filter-row">{Object.values(groups).map(g => <Link key={g.id} href={`/projects/${g.id}`}>{g.title} ↗</Link>)}</div>
        <div className="project-list">{projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</div>
    </div>;
}
