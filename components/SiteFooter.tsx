import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import BrandMark from './BrandMark';

export default function SiteFooter() {
    return <footer className="site-footer" id="contact">
        <div className="shell">
            <div className="contact-panel">
                <div>
                    <div className="eyebrow"><span className="eyebrow-line" /> CONTACT</div>
                    <h2>Have a project in mind?</h2>
                    <p>Let’s talk systems, AI engineering or developer tools.</p>
                </div>
                <a className="button button-accent" href="mailto:karanmertiya92@gmail.com">
                    Email me <ArrowUpRight size={17} />
                </a>
            </div>
            <div className="footer-bottom">
                <Link href="/" className="footer-brand"><BrandMark /> Karan Mertiya</Link>
                <span>Independent engineering portfolio</span>
                <div className="footer-links">
                    <a href="https://github.com/karanmertiya" aria-label="GitHub"><Github size={17} /></a>
                    <a href="https://www.linkedin.com/in/karan-singh-mertiya/" aria-label="LinkedIn"><Linkedin size={17} /></a>
                </div>
            </div>
        </div>
    </footer>;
}
