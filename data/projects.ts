export type GroupId = 'research' | 'ai-tools' | 'web-dev';

export interface Project {
    id: string;
    title: string;
    group: GroupId;
    description: string;
    problem: string;
    solution: string;
    techStack: string[];
    architecture?: { diagram?: string; description: string };
    database?: { schema?: string; endpoints: Array<{ method: string; path: string; description: string }> };
    ml?: { model: string; trainingData: string; metrics: Record<string, string | number>; inferenceLatency: string };
    screenshots: string[];
    demoUrl?: string;
    repoUrl: string;
    additionalRepos?: { label: string; url: string }[];
    deploymentBadges?: string[];
    timeline: { semester: string; month: string; milestones: string[] };
    resumeBullet: string;
}

export interface Group {
    id: GroupId;
    title: string;
    description: string;
    techStack: string[];
    progress: { mvp: boolean; v1: boolean; v2: boolean };
    thumbnail: string;
}

export const groups: Record<GroupId, Group> = {
    research: {
        id: 'research', title: 'Systems Research',
        description: 'Quantization experiments and RTL design for efficient inference.',
        techStack: ['Python', 'PyTorch', 'CUDA', 'Verilog'],
        progress: { mvp: true, v1: false, v2: false }, thumbnail: '',
    },
    'ai-tools': {
        id: 'ai-tools', title: 'AI Tools',
        description: 'Developer-facing AI applications.',
        techStack: ['TypeScript', 'Node.js', 'React'],
        progress: { mvp: true, v1: false, v2: false }, thumbnail: '',
    },
    'web-dev': {
        id: 'web-dev', title: 'Data Tools',
        description: 'Document extraction and data preparation tools.',
        techStack: ['Python', 'Flask', 'React'],
        progress: { mvp: true, v1: false, v2: false }, thumbnail: '',
    },
};

export const projects: Project[] = [
    {
        id: 'indra-bit', title: 'Indra-Bit: Row-Tiered Quantization', group: 'research',
        description: 'A PyTorch prototype for mixed INT4 and FP16 linear layers.',
        problem: 'Uniform quantization can introduce different reconstruction errors across weight rows.',
        solution: 'Rank rows by mean absolute reconstruction error, retain selected rows in FP16 and pack the rest into INT4 groups. An optional CUDA GEMV decodes packed weights during single-token inference.',
        techStack: ['Python', 'PyTorch', 'CUDA', 'C++'],
        architecture: { description: 'Packed rows carry FP16 scales and offsets. The output combines the quantized and retained rows using their original indices.' },
        screenshots: [], repoUrl: 'https://github.com/karanmertiya/indra-bit',
        timeline: { semester: 'Research', month: '', milestones: ['Row ranking', 'Packed representation', 'Evaluation scripts'] },
        resumeBullet: 'Implemented a row-tiered INT4/FP16 linear layer with packed weights, a CUDA GEMV path and reproducible storage accounting.',
    },
    {
        id: 'indra-npu', title: 'Indra NPU: Systolic Array RTL', group: 'research',
        description: 'A 16×16 output-stationary INT8 matrix multiplication RTL prototype.',
        problem: 'A systolic datapath must align operands and preserve each accumulated result through output stalls.',
        solution: 'Designed a lane-skewed array and a fixed-frame ready/valid controller, with a reference testbench for signed matrices and backpressure.',
        techStack: ['Verilog', 'Icarus Verilog', 'RTL'],
        screenshots: [], repoUrl: 'https://github.com/karanmertiya/indra_bit_engine',
        timeline: { semester: 'Research', month: '', milestones: ['Array RTL', 'Stream controller', 'Reference testbench'] },
        resumeBullet: 'Designed a 16×16 INT8 output-stationary RTL array with INT32 accumulation and a self-checking matrix testbench.',
    },
    {
        id: 'gitchat', title: 'GitChat: Repository Chat Prototype', group: 'ai-tools',
        description: 'A full-stack prototype for conversational exploration of source repositories.',
        problem: 'Understanding a repository often requires tracing context across multiple files.',
        solution: 'Built a chat interface and backend for retrieving repository context during conversations.',
        techStack: ['TypeScript', 'JavaScript', 'React', 'Node.js'],
        screenshots: [], repoUrl: 'https://github.com/karanmertiya/gitchat-backend',
        additionalRepos: [{ label: 'Frontend repository', url: 'https://github.com/karanmertiya/gitchat-frontend' }],
        timeline: { semester: 'Summer 2024', month: 'July', milestones: ['Chat interface', 'Backend integration'] },
        resumeBullet: 'Built a repository-chat prototype with a React interface and a Node.js backend.',
    },
    {
        id: 'finpilot', title: 'FinPilot AI: Financial Copilot', group: 'ai-tools',
        description: 'A full-stack personal finance dashboard and document assistant.',
        problem: 'Financial records and document terms are often scattered across separate tools.',
        solution: 'Combine transaction analytics, deterministic loan calculations and document retrieval in a FastAPI and Next.js application.',
        techStack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'SQLAlchemy'],
        screenshots: [], repoUrl: 'https://github.com/karanmertiya/finpilot-ai',
        timeline: { semester: 'Independent project', month: '', milestones: ['Financial calculations', 'Document indexing', 'Dashboard'] },
        resumeBullet: 'Built a financial dashboard with deterministic loan calculations, transaction analytics and document retrieval.',
    },
    {
        id: 'extractify', title: 'Extractify: Marksheet Extraction', group: 'web-dev',
        description: 'A document-to-CSV prototype for a university marksheet layout.',
        problem: 'Marksheets contain repeated student and subject fields that are cumbersome to enter manually.',
        solution: 'Reconstruct PDF text rows by coordinates and parse the supported marksheet layout with regular expressions. A separate N-gram heuristic selects preview text for the React interface.',
        techStack: ['Python', 'Flask', 'pdfplumber', 'React', 'pandas'],
        screenshots: [], repoUrl: 'https://github.com/karanmertiya/ilovecsv',
        timeline: { semester: 'Fall 2024', month: 'November', milestones: ['PDF parsing', 'CSV export', 'Preview interface'] },
        resumeBullet: 'Built a PDF marksheet-to-CSV prototype with coordinate-based row reconstruction and a React preview interface.',
    },
];
