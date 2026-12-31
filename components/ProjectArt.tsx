export default function ProjectArt({ id }: { id: string }) {
    const colors: Record<string, string> = {
        'indra-bit': '#c9ef61', 'indra-npu': '#9bbbf1', gitchat: '#c2a1ed',
        finpilot: '#79d7bd', extractify: '#e9b780',
    };
    const accent = colors[id] || '#c9ef61';
    let drawing: React.ReactNode;
    if (id === 'indra-bit') {
        drawing = <g>
            {Array.from({ length: 28 }, (_, i) => {
                const h = 34 + ((i * 19 + 13) % 61);
                const x = 58 + i * 13;
                return <g key={i}>
                    <rect x={x} y={132 - h} width="8" height={h} rx="1.5" fill={i % 6 === 0 ? accent : '#526536'} />
                    <rect x={x} y={132 - h} width="8" height="3" fill={accent} opacity={i % 6 === 0 ? 1 : .45} />
                </g>;
            })}
            <path d="M46 133h386" stroke={accent} opacity=".45" />
            <path d="M46 48v90M431 48v90" stroke={accent} strokeDasharray="3 5" opacity=".25" />
        </g>;
    } else if (id === 'indra-npu') {
        drawing = <g transform="translate(240 87) rotate(-10) skewX(18) translate(-240 -87)">
            {Array.from({ length: 8 }, (_, row) => Array.from({ length: 16 }, (_, col) =>
                <rect key={`${row}:${col}`} x={92 + col * 18.5} y={35 + row * 13} width="15" height="9.5" rx="1"
                    fill={accent} opacity={.18 + ((row * 7 + col * 3) % 8) * .105} />
            ))}
            <rect x="87" y="30" width="288" height="106" rx="3" fill="none" stroke={accent} opacity=".55" />
        </g>;
    } else if (id === 'gitchat') {
        drawing = <g fill="none" stroke={accent} strokeWidth="2">
            <path d="M72 87h118c35 0 37-45 72-45h130M190 87c35 0 37 44 72 44h130M190 87h202" opacity=".7" />
            {[ [72, 87], [190, 87], [292, 42], [292, 87], [292, 131], [392, 42], [392, 87], [392, 131] ].map(([x, y], i) =>
                <g key={i}><circle cx={x} cy={y} r={i === 1 ? 8 : 5} fill="#1c1823" /><circle cx={x} cy={y} r="2" fill={accent} stroke="none" /></g>
            )}
        </g>;
    } else if (id === 'finpilot') {
        drawing = <g>
            {[48, 76, 104, 132].map(y => <path key={y} d={`M55 ${y}h370`} stroke={accent} opacity=".15" />)}
            <path d="M55 126 105 112 143 116 185 91 221 96 262 72 300 79 341 53 380 58 425 34" fill="none" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
            {[ [105,112], [185,91], [262,72], [341,53], [425,34] ].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" fill={accent} />)}
        </g>;
    } else {
        drawing = <g>
            {Array.from({ length: 6 }, (_, i) => <g key={i}>
                <rect x="65" y={37 + i * 17} width={i % 2 ? 77 : 55} height="5" rx="2" fill={accent} opacity=".75" />
                <rect x="165" y={37 + i * 17} width={105 + (i % 3) * 22} height="5" rx="2" fill={accent} opacity=".4" />
                <rect x="342" y={37 + i * 17} width="55" height="5" rx="2" fill={accent} opacity=".65" />
            </g>)}
            <path d="M150 29v109M324 29v109" stroke={accent} strokeDasharray="3 4" opacity=".45" />
        </g>;
    }
    return <div className={`project-art art-${id}`} aria-hidden="true">
        <svg viewBox="0 0 480 170" preserveAspectRatio="xMidYMid meet">{drawing}</svg>
    </div>;
}
