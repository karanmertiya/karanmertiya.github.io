'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowUpDown } from 'lucide-react';
import { projects } from '@/data/projects';

export default function TimelineList() {
    const [descending, setDescending] = useState(true);
    function year(label: string) { return Number(label.match(/\b\d{4}\b/)?.[0] || 0); }
    const sorted = [...projects].sort((a, b) => {
        const ya = year(a.timeline.semester), yb = year(b.timeline.semester);
        if (!ya && yb) return 1;
        if (!yb && ya) return -1;
        return descending ? yb - ya : ya - yb;
    });
    return <>
        <button className="filter-chip" style={{ marginBottom: 18, gap: 8 }} onClick={() => setDescending(!descending)}>
            <ArrowUpDown size={15} /> {descending ? 'Newest first' : 'Oldest first'}
        </button>
        <div className="timeline-list">{sorted.map(project => <article className="timeline-item" key={project.id}>
            <div className="meta-label">{project.timeline.month} {project.timeline.semester}</div>
            <div><h2>{project.title}</h2><p>{project.description}</p>
                <div className="tag-list">{project.timeline.milestones.map(item => <span key={item}>{item}</span>)}</div>
            </div>
            <Link className="text-link" href={`/projects/${project.group}/${project.id}`} aria-label={`View ${project.title}`}><ArrowUpRight size={18} /></Link>
        </article>)}</div>
    </>;
}
