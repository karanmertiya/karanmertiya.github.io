import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import TimelineList from '@/components/TimelineList';
import NoteCard from '@/components/NoteCard';
import ProfilePanel from '@/components/ProfilePanel';
import { projects } from '@/data/projects';
import { blogPosts } from '@/data/blog';

export default function Home() {
    return <>
        <section className="shell introduction">
            <div className="intro-copy">
                <div className="eyebrow"><span className="short-rule" /> Engineering portfolio</div>
                <h1>Karan Singh Mertiya<span className="period">.</span></h1>
                <p className="intro-role">Systems & AI engineer</p>
                <p className="intro-description">A collection of projects, milestones and notes on efficient computing and developer tools.</p>
                <Link href="#projects" className="text-link intro-link">Explore projects <ArrowDown size={16} /></Link>
            </div>
            <aside className="intro-index" aria-label="Portfolio index">
                <div className="eyebrow">In this portfolio</div>
                {['Projects', 'Timeline', 'Notes', 'Profile'].map((label, i) =>
                    <Link key={label} href={`#${label.toLowerCase()}`}><span>0{i + 1}</span>{label}<ArrowUpRight size={14} /></Link>)}
            </aside>
        </section>
        <div className="shell">
            <section id="projects" className="portfolio-section">
                <SectionHeading number="01" title="Projects" description="Selected research and software projects." />
                <div className="project-list">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
            </section>
            <section id="timeline" className="portfolio-section">
                <SectionHeading number="02" title="Timeline" description="Project milestones and the work behind them." />
                <TimelineList />
            </section>
            <section id="notes" className="portfolio-section">
                <SectionHeading number="03" title="Notes" description="Readable technical stories from the projects." />
                <div className="notes-grid">{blogPosts.map(post => <NoteCard key={post.id} post={post} />)}</div>
            </section>
            <section id="profile" className="portfolio-section">
                <SectionHeading number="04" title="Profile" />
                <ProfilePanel />
            </section>
        </div>
    </>;
}
