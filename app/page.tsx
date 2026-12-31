import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import ChipStudy from '@/components/ChipStudy';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export default function Home() {
    const selected = projects.filter(p => ['indra-bit', 'indra-npu', 'gitchat', 'finpilot'].includes(p.id));
    return <>
        <section className="shell hero">
            <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-line" /> KARAN SINGH MERTIYA</div>
                <h1>Engineering<br />intelligence<span className="accent">.</span></h1>
                <p>Independent AI engineer and systems researcher building efficient inference, RTL hardware and full-stack developer tools.</p>
                <div className="hero-actions">
                    <Link href="#selected-work" className="button button-accent">Explore work <ArrowRight size={18} /></Link>
                    <a href="https://github.com/karanmertiya" className="button button-outline"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
                </div>
            </div>
            <ChipStudy />
        </section>
        <div className="shell">
            <div className="focus-rail">
                <div><span>01 / DISCIPLINE</span><strong>AI & systems engineering</strong></div>
                <div><span>02 / FOCUS</span><strong>Efficient inference · RTL</strong></div>
                <div><span>03 / TOOLKIT</span><strong>Python · C++ · Verilog</strong></div>
            </div>
            <section className="work-section" id="selected-work">
                <div className="section-heading">
                    <div><div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 01</div>
                        <h2>Selected work</h2></div>
                    <Link href="/projects" className="text-link">All projects <ArrowUpRight size={17} /></Link>
                </div>
                <div className="project-grid">
                    {selected.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
                </div>
            </section>
            <section className="notes-callout">
                <div><div className="eyebrow"><span className="eyebrow-line" /> FIELD NOTES</div>
                    <h2>Ideas behind the work</h2><p>Technical notes on quantization, RTL and document extraction.</p></div>
                <Link href="/blog" className="button button-outline">Read notes <ArrowRight size={17} /></Link>
            </section>
        </div>
    </>;
}
