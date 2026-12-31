'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import BrandMark from './BrandMark';

const links = [
    { href: '/projects', label: 'Work' },
    { href: '/blog', label: 'Notes' },
    { href: '/about', label: 'About' },
];

export default function SiteNav() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    return <header className="site-header">
        <div className="shell nav-inner">
            <Link href="/" className="brand" aria-label="Karan Mertiya, home" onClick={() => setOpen(false)}>
                <span className="brand-icon"><BrandMark /></span>
                <span className="brand-name">Karan Mertiya<span className="brand-sub">Engineering portfolio</span></span>
            </Link>
            <button className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>
                {open ? <X size={22} /> : <Menu size={22} />}
            </button>
            <nav id="site-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
                {links.map(link => <Link key={link.href} href={link.href}
                    className={pathname.startsWith(link.href) ? 'nav-link active' : 'nav-link'}
                    aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}>{link.label}</Link>)}
                <Link href="/#contact" className="nav-contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={15} /></Link>
            </nav>
        </div>
    </header>;
}
