import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { notFound } from 'next/navigation';
import { groups, projects } from '@/data/projects';
import ProjectArt from '@/components/ProjectArt';
import PDFDownloadButton from '@/components/PDFDownloadButton';
import DemoEmbed from '@/components/DemoEmbed';

export function generateStaticParams() {
    return projects.map(project => ({ group: project.group, project: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ project: string }> }) {
    const { project } = await params;
    return { title: projects.find(p => p.id === project)?.title || 'Project' };
}

export default async function ProjectPage({ params }: { params: Promise<{ group: string; project: string }> }) {
    const { group, project: id } = await params;
    const project = projects.find(p => p.id === id && p.group === group);
    if (!project) notFound();
    return <div className="shell page-shell">
        <Link href={`/projects/${project.group}`} className="back-link"><ArrowLeft size={16} /> {groups[project.group].title}</Link>
        <div className="detail-layout">
            <article>
                <div className="eyebrow"><span className="eyebrow-line" /> PROJECT / CASE STUDY</div>
                <h1 className="detail-title">{project.title}<span className="accent">.</span></h1>
                <p className="detail-lead">{project.description}</p>
                <div className="detail-hero" style={{ marginTop: 26 }}><ProjectArt id={project.id} /></div>
                <section className="detail-section"><h2>The problem</h2><p>{project.problem}</p></section>
                <section className="detail-section"><h2>The approach</h2><p>{project.solution}</p></section>
                {project.architecture && <section className="detail-section"><h2>Architecture</h2><p>{project.architecture.description}</p></section>}
                {project.database && <section className="detail-section"><h2>API endpoints</h2>
                    {project.database.endpoints.map(endpoint => <p key={endpoint.method + endpoint.path}><code>{endpoint.method} {endpoint.path}</code> — {endpoint.description}</p>)}
                </section>}
                {project.ml && <section className="detail-section"><h2>Model details</h2><p>{project.ml.model} · {project.ml.trainingData}</p>
                    {Object.entries(project.ml.metrics).map(([key, value]) => <p key={key}>{key} · {value}</p>)}
                </section>}
                {project.demoUrl && <section className="detail-section"><h2>Live demo</h2><DemoEmbed url={project.demoUrl} title={project.title} /></section>}
            </article>
            <aside className="info-panel">
                <div className="meta-label">PROJECT DETAILS</div>
                <h2 style={{ marginTop: 8 }}>{groups[project.group].title}</h2>
                <div className="tag-list">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
                <a href={project.repoUrl} className="btn-primary"><Github size={16} /> View repository <ArrowUpRight size={15} /></a>
                {project.additionalRepos?.map(repo => <a key={repo.url} href={repo.url} className="btn-secondary">{repo.label} <ArrowUpRight size={15} /></a>)}
                {project.demoUrl && <a href={project.demoUrl} className="btn-secondary">Open demo <ArrowUpRight size={15} /></a>}
                <div className="detail-actions"><PDFDownloadButton project={project} /></div>
            </aside>
        </div>
    </div>;
}
