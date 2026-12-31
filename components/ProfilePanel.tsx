import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import ResumeDownload from './ResumeDownload';

export default function ProfilePanel() {
    return <div className="profile-panel">
        <div>
            <h3>Karan Singh Mertiya</h3>
            <p>I’m an undergraduate and independent AI engineer exploring efficient LLM inference, hardware-aware machine learning and RTL design. I also build full-stack tools that bring these ideas into usable products.</p>
            <div className="profile-links">
                <a href="mailto:karanmertiya92@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
                <a href="https://www.linkedin.com/in/karan-singh-mertiya/"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
                <a href="https://github.com/karanmertiya"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            </div>
        </div>
        <div className="resume-box"><span className="eyebrow">Résumé</span><p>A downloadable overview of my engineering projects.</p><ResumeDownload /></div>
    </div>;
}
