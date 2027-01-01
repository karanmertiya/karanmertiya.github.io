'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export const sections = [
    { label: 'Projects', id: 'projects' },
    { label: 'Timeline', id: 'timeline' },
    { label: 'Notes', id: 'notes' },
    { label: 'Profile', id: 'profile' },
];

export default function SiteNav() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [hash, setHash] = useState('');
    useEffect(() => {
        const update = () => setHash(window.location.hash.slice(1));
        update();
        window.addEventListener('hashchange', update);
        return () => window.removeEventListener('hashchange', update);
    }, []);
    useEffect(() => {
        if (pathname !== '/') return;
        let frame = 0;
        const update = () => {
            frame = 0;
            let current = 'projects';
            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element && element.getBoundingClientRect().top <= 150) current = section.id;
            }
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'profile';
            setHash(current);
        };
        const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.cancelAnimationFrame(frame);
        };
    }, [pathname]);
    const active = pathname === '/' ? hash || 'projects'
        : pathname.startsWith('/projects') ? 'projects'
        : pathname.startsWith('/timeline') ? 'timeline'
        : pathname.startsWith('/blog') ? 'notes'
        : pathname.startsWith('/about') ? 'profile' : '';
    return <header className="site-header">
        <div className="shell nav-inner">
            <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Karan Mertiya, home">
                <span className="brand-seal">KM</span>
                <span>Karan Mertiya<small>Portfolio</small></span>
            </Link>
            <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
                {open ? <X size={21} /> : <Menu size={21} />}
            </button>
            <nav id="main-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
                {sections.map(section => <Link key={section.id} href={`/#${section.id}`}
                    className={active === section.id ? 'nav-link active' : 'nav-link'}
                    aria-current={active === section.id ? 'location' : undefined}
                    onClick={() => { setOpen(false); setHash(section.id); }}>{section.label}</Link>)}
            </nav>
        </div>
    </header>;
}
