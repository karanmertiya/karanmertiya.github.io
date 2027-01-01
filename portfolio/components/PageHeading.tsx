export default function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
    return <header className="page-heading">
        <div className="eyebrow"><span className="short-rule" /> {eyebrow}</div>
        <h1>{title}<span className="period">.</span></h1>
        <p>{description}</p>
    </header>;
}
