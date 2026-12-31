import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHeading from '@/components/PageHeading';
import ResumeDownload from '@/components/ResumeDownload';

export const metadata = { title: 'About' };

export default function AboutPage() {
    return <div className="shell page-shell">
        <PageHeading eyebrow="PORTFOLIO / ABOUT" title="Karan Singh Mertiya" description="Independent AI engineer and systems researcher." />
        <div className="about-grid">
            <section className="prose-panel">
                <h2>About me</h2>
                <p>I’m an undergraduate exploring efficient LLM inference, quantization and hardware-aware machine learning. My work spans Python and C++ implementations, RTL prototypes and full-stack tools.</p>
                <p style={{ marginTop: 14 }}>I’m interested in AI and ML engineering opportunities focused on efficient foundation models and systems optimization.</p>
                <div className="detail-actions"><ResumeDownload /><a className="btn-secondary" href="mailto:karanmertiya92@gmail.com">Email me <ArrowUpRight size={16} /></a></div>
            </section>
            <aside className="info-panel">
                <div className="meta-label">TOOLKIT</div><h2 style={{ marginTop: 8 }}>Technologies</h2>
                <div className="tag-list">{['Python', 'C++', 'CUDA', 'PyTorch', 'Verilog', 'TypeScript', 'React', 'Node.js'].map(tech => <span key={tech}>{tech}</span>)}</div>
                <Link href="/timeline" className="btn-secondary">Project timeline <ArrowUpRight size={16} /></Link>
            </aside>
        </div>
    </div>;
}
