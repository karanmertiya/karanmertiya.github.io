export default function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
    return <header className="page-heading">
        <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
        <h1>{title}<span className="accent">.</span></h1>
        <p>{description}</p>
    </header>;
}
