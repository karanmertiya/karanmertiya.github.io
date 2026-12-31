import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { groups, projects } from '@/data/projects';
import PageHeading from '@/components/PageHeading';
import ProjectCard from '@/components/ProjectCard';

export const metadata = { title: 'Work' };

export default function ProjectsPage() {
    return <div className="shell page-shell">
        <PageHeading eyebrow="PORTFOLIO / WORK" title="Project library" description="Systems research, AI applications and developer tools. Explore the engineering behind each project." />
        <div className="filter-row">
            <Link href="/projects" className="filter-chip active">All projects</Link>
            {Object.values(groups).map(group => <Link key={group.id} href={`/projects/${group.id}`} className="filter-chip">{group.title}</Link>)}
            <Link href="/timeline" className="filter-chip">Timeline <ArrowUpRight size={14} /></Link>
        </div>
        <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
    </div>;
}
