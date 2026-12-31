type Point = [number, number];

function project(i: number, j: number, z: number): Point {
    return [280 + (i - j) * 18, 216 + (i + j) * 8.5 - z * 38];
}

function points(vertices: Point[]) {
    return vertices.map(p => p.join(',')).join(' ');
}

function tileColor(i: number, j: number, z: number) {
    const variation = ((i + 6) * 17 + (j + 6) * 11) % 7;
    const core = i >= -3 && i <= 2 && j >= -3 && j <= 2;
    if (z === 3 && core) {
        return ['#9cb83d', '#bdd84c', '#d5f45c', '#b5d447', '#e0ff72', '#a5c443', '#c8e652'][variation];
    }
    const palettes = [
        ['#30382b', '#35402d', '#3a442f', '#3e4934', '#35402e', '#414d36', '#333d2c'],
        ['#36412e', '#404c33', '#465536', '#4a5739', '#3c482f', '#4d5b3b', '#39452e'],
        ['#414d33', '#4c5937', '#53643b', '#596a3d', '#455336', '#60713f', '#495837'],
        ['#485637', '#53633c', '#5d703f', '#647944', '#4d5e39', '#697d46', '#51613b'],
    ];
    return palettes[z][variation];
}

export default function ChipStudy() {
    const layers = [0, 1, 2, 3].map(z => {
        const cells: { i: number; j: number }[] = [];
        for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) cells.push({ i, j });
        cells.sort((a, b) => a.i + a.j - b.i - b.j);
        const left = project(-5, 5, z), front = project(5, 5, z), right = project(5, -5, z);
        const down = ([x, y]: Point): Point => [x, y + 8];
        return <g key={z}>
            <polygon points={points([left, front, down(front), down(left)])} fill="#303824" stroke="#64744b" strokeWidth=".8" />
            <polygon points={points([front, right, down(right), down(front)])} fill="#222a1e" stroke="#53633d" strokeWidth=".8" />
            {cells.map(({ i, j }) => {
                const gap = .045;
                return <polygon key={`${i}:${j}`} points={points([
                    project(i + gap, j + gap, z), project(i + 1 - gap, j + gap, z),
                    project(i + 1 - gap, j + 1 - gap, z), project(i + gap, j + 1 - gap, z),
                ])} fill={tileColor(i, j, z)} />;
            })}
        </g>;
    });
    return <div className="study-panel" aria-label="Illustrative stacked compute array diagram">
        <div className="study-top"><span><span className="tiny-cross">✳</span> COMPUTE STUDY</span><span>FIG. 01</span></div>
        <div className="study-visual">
            <svg viewBox="0 0 560 340" role="img" aria-label="Isometric layered compute array with highlighted central cells">
                <defs>
                    <radialGradient id="chipGlow"><stop stopColor="#a6c74a" stopOpacity=".16" /><stop offset="1" stopColor="#a6c74a" stopOpacity="0" /></radialGradient>
                </defs>
                <ellipse cx="280" cy="174" rx="245" ry="150" fill="url(#chipGlow)" />
                <g stroke="#73805b" strokeWidth="1" opacity=".55" fill="none">
                    <path d="M38 53h32M54 37v32M490 53h32M506 37v32M38 290h32M54 274v32M490 290h32M506 274v32" />
                    <path d="M73 208 112 227M448 227l39-19M110 242l-21 10M450 242l21 10" strokeDasharray="3 4" />
                </g>
                <ellipse cx="280" cy="303" rx="155" ry="20" fill="#080a07" opacity=".6" />
                {layers}
            </svg>
        </div>
        <div className="study-bottom"><span>ARRAY TOPOLOGY</span><span>ILLUSTRATIVE MODEL</span></div>
    </div>;
}
