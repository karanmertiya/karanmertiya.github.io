import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dateKey(project: typeof projects[number]) {
    const year = Number(project.timeline.semester.match(/\b\d{4}\b/)?.[0] || 0);
    return year ? year * 12 + Math.max(0, months.indexOf(project.timeline.month)) : 0;
}

export default function TimelineList() {
    const sorted = [...projects].sort((a, b) => dateKey(b) - dateKey(a));
    return <div className="timeline-list">
        {sorted.map(project => <article key={project.id} className="timeline-row">
            <div className="timeline-date">{dateKey(project) ? `${project.timeline.month} ${project.timeline.semester.match(/\d{4}/)?.[0] || ''}`.trim() : project.timeline.semester}</div>
            <div><Link href={`/projects/${project.group}/${project.id}`}><h3>{project.title} <ArrowUpRight size={16} /></h3></Link>
                <p>{project.timeline.milestones.join(' · ')}</p></div>
        </article>)}
    </div>;
}
