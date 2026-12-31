import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Project, groups } from '@/data/projects';
import ProjectArt from './ProjectArt';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
    return <Link href={`/projects/${project.group}/${project.id}`} className="project-card">
        <div className="card-art-wrap">
            <ProjectArt id={project.id} />
            <span className="art-index">FIG. {String(index + 1).padStart(2, '0')}</span>
            <span className="card-arrow"><ArrowUpRight size={19} /></span>
        </div>
        <div className="card-content">
            <div className="card-category"><span className="category-dot" />{groups[project.group].title}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
        </div>
    </Link>;
}
