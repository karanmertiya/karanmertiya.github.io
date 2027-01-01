import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { groups, Project } from '@/data/projects';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
    return <Link className="project-row" href={`/projects/${project.group}/${project.id}`}>
        <span className="row-number">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-name"><span className="eyebrow">{groups[project.group].title}</span><h3>{project.title}</h3></div>
        <div className="project-summary"><p>{project.description}</p><div className="tech-line">{project.techStack.join(' · ')}</div></div>
        <ArrowUpRight className="row-arrow" size={20} />
    </Link>;
}
