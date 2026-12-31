import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { groups, projects } from '@/data/projects';
import PDFDownloadButton from '@/components/PDFDownloadButton';

export function generateStaticParams() { return projects.map(p => ({ group: p.group, project: p.id })); }
export async function generateMetadata({ params }: { params: Promise<{ project: string }> }) {
    const { project } = await params;
    return { title: projects.find(p => p.id === project)?.title || 'Project' };
}
export default async function ProjectPage({ params }: { params: Promise<{ group: string; project: string }> }) {
    const { group, project: id } = await params;
    const project = projects.find(p => p.id === id && p.group === group);
    if (!project) notFound();
    return <article className="shell inner-page">
        <Link className="back-link" href="/#projects">← All projects</Link>
        <header className="article-heading"><div className="eyebrow">{groups[project.group].title}</div>
            <h1>{project.title}</h1><p>{project.description}</p></header>
        <div className="article-layout">
            <div className="prose">
                <h2>The problem</h2><p>{project.problem}</p>
                <h2>The approach</h2><p>{project.solution}</p>
                {project.architecture && <><h2>Architecture</h2><p>{project.architecture.description}</p></>}
                <h2>Milestones</h2><ul>{project.timeline.milestones.map(m => <li key={m}>{m}</li>)}</ul>
            </div>
            <aside className="article-aside"><span className="eyebrow">Project details</span>
                <p>{project.techStack.join(' · ')}</p>
                <a className="text-link" href={project.repoUrl}>Repository <ArrowUpRight size={15} /></a>
                {project.additionalRepos?.map(repo => <a key={repo.url} className="text-link" href={repo.url}>{repo.label} <ArrowUpRight size={15} /></a>)}
                {project.demoUrl && <a className="text-link" href={project.demoUrl}>Live demo <ArrowUpRight size={15} /></a>}
                <PDFDownloadButton project={project} />
            </aside>
        </div>
    </article>;
}
