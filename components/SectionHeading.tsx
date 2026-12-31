export default function SectionHeading({ number, title, description }: { number: string; title: string; description?: string }) {
    return <header className="section-heading">
        <div className="section-label"><span>{number}</span><i /> Portfolio</div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
    </header>;
}
