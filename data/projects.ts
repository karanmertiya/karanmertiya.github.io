export type GroupId = 'research' | 'ai-tools' | 'web-dev';

export interface Project {
    id: string;
    title: string;
    group: GroupId;
    description: string;
    problem: string;
    solution: string;
    techStack: string[];
    architecture?: {
        diagram?: string;
        description: string;
    };
    database?: {
        schema?: string;
        endpoints: Array<{ method: string; path: string; description: string }>;
    };
    ml?: {
        model: string;
        trainingData: string;
        metrics: Record<string, string | number>;
        inferenceLatency: string;
    };
    screenshots: string[];
    demoUrl?: string;
    repoUrl: string;
    deploymentBadges?: string[];
    timeline: {
        semester: string;
        month: string;
        milestones: string[];
    };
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
    'research': {
        id: 'research',
        title: 'Independent Research',
        description: 'Research in efficient LLM inference, quantisation algorithms, retrieval benchmarks, and hardware-aware machine learning.',
        techStack: ['Python', 'C++', 'CUDA', 'PyTorch', 'Verilog'],
        progress: { mvp: true, v1: true, v2: true },
        thumbnail: '/images/math-thumb.jpg',
    },
    'ai-tools': {
        id: 'ai-tools',
        title: 'AI & Machine Learning',
        description: 'Production AI copilots, RAG evaluation workbenches, multilingual agents, and applied ML applications.',
        techStack: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'RAG'],
        progress: { mvp: true, v1: true, v2: true },
        thumbnail: '/images/game-thumb.jpg',
    },
    'web-dev': {
        id: 'web-dev',
        title: 'Full Stack & Developer Tools',
        description: 'Scalable backend services, algorithmic ETL pipelines, and visual IDEs.',
        techStack: ['React', 'TypeScript', 'Flask', 'Azure'],
        progress: { mvp: true, v1: true, v2: true },
        thumbnail: '/images/finance-thumb.jpg',
    },
};

export const projects: Project[] = [
    {
        id: 'production-ai-techniques',
        title: 'RAG & Agent Eval Workbench',
        group: 'ai-tools',
        description: 'Interactive evaluation workbench comparing seven RAG and agentic pipelines side-by-side on retrieval, abstention, and retry policies.',
        problem: 'Agentic retry loops and HyDE query expansion often hurt accuracy or multiply latency without clear visibility into why a pipeline failed.',
        solution: 'Built a unified runtime and web workbench that runs seven pipelines on the same query, exposing selected passages, RoBERTa spans, abstention decisions, routes, retries, and token counts.',
        techStack: ['Python', 'ONNX', 'MiniLM', 'Qwen2.5', 'GitHub Pages'],
        ml: {
            model: 'MiniLM + RoBERTa-base-SQuAD2 + Qwen2.5-0.5B',
            trainingData: 'BEIR SciFact & SQuAD 2.0',
            metrics: { 'Pipelines': 7, 'SciFact Docs': 5183 },
            inferenceLatency: '7.20 ms p50 retrieval',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/production-ai-techniques',
        timeline: {
            semester: 'Fall 2026',
            month: 'December',
            milestones: ['Unified Runtime API', '7-Pipeline Comparison', 'Live Trace Workbench'],
        },
        resumeBullet: 'Built a 7-pipeline RAG & Agent evaluation workbench exposing passage traces, abstention decisions, and retry overhead across 5,183 SciFact abstracts.',
    },
    {
        id: 'paper-to-production',
        title: 'Paper to Production: Hybrid Retrieval Benchmark',
        group: 'research',
        description: 'Reproducible CPU benchmark evaluating BM25, quantized MiniLM ONNX embeddings, and Reciprocal Rank Fusion on BEIR SciFact.',
        problem: 'Dense neural retrieval is often assumed to beat lexical search, yet its latency cost and failure modes on scientific abstracts are rarely measured rigorously.',
        solution: 'Implemented BM25, quantized ONNX MiniLM, and Reciprocal Rank Fusion (RRF) with 5,000-seed bootstrap intervals and independent pytrec_eval scoring.',
        techStack: ['Python', 'ONNX Runtime', 'BM25', 'pytrec_eval'],
        ml: {
            model: 'all-MiniLM-L6-v2 (Quantized ONNX)',
            trainingData: 'BEIR SciFact (300 queries, 5,183 docs)',
            metrics: { 'RRF nDCG@10': '0.6881', 'Recall@10': '0.8182', 'MRR@10': '0.6531' },
            inferenceLatency: '7.20 ms p50',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/paper-to-production',
        timeline: {
            semester: 'Fall 2026',
            month: 'December',
            milestones: ['BM25 & MiniLM Channels', 'RRF Fusion', 'Bootstrap & QA Evaluation'],
        },
        resumeBullet: 'Improved BEIR SciFact nDCG@10 by +0.0235 (0.6881) using Reciprocal Rank Fusion over BM25 and quantized ONNX MiniLM on CPU.',
    },
    {
        id: 'dellivery-ndr-rescue',
        title: 'Dellivery NDR Rescue Agent & Ops Console',
        group: 'ai-tools',
        description: 'AI-powered WhatsApp-style Non-Delivery Report (NDR) rescue agent with TMS integration, multilingual support, and live Ops Console.',
        problem: 'Failed deliveries require rapid, accurate customer re-confirmation across languages without risking unauthorized refunds or duplicate TMS updates.',
        solution: 'Engineered a FastAPI agent supporting EN, HI, Hinglish, and TA with rate-limited, idempotent TMS write-backs, PII masking, human takeover, and a 300-conversation eval harness.',
        techStack: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'uv'],
        ml: {
            model: 'Multilingual Intent & Guardrail Agent',
            trainingData: '300-Conversation Pilot Dataset',
            metrics: { 'Eval Pass Rate': '100.0% (300/300)', 'Unit Tests': '11/11' },
            inferenceLatency: 'Real-time',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/dellivery-ndr-rescue',
        timeline: {
            semester: 'Fall 2026',
            month: 'December',
            milestones: ['Idempotent TMS Client', 'Multilingual Agent', 'Ops Console & 300-Eval Harness'],
        },
        resumeBullet: 'Built a multilingual (EN/HI/Hinglish/TA) NDR rescue agent with idempotent TMS integration and PII guardrails, achieving 100% (300/300) on the eval harness.',
    },
    {
        id: 'finpilot-ai',
        title: 'FinPilot AI: Personal Financial Intelligence Copilot',
        group: 'ai-tools',
        description: 'Full-stack fintech AI copilot with deterministic Decimal arithmetic, hybrid pgvector RAG, Isolation Forest anomaly detection, and STRIDE-hardened security.',
        problem: 'LLM-based financial assistants frequently hallucinate arithmetic, leak tenant data, or fabricate citations when evidence is missing.',
        solution: 'Enforced strict separation between Python Decimal amortization/affordability tools and a bounded 10-tool agent loop with 384-dim pgvector hybrid RAG and honest abstention.',
        techStack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector', 'Scikit-Learn'],
        ml: {
            model: 'Gemini / OpenAI + Isolation Forest',
            trainingData: '40-Test Automated AI Benchmark',
            metrics: { 'Benchmark Pass Rate': '100.0% (40/40)', 'RAG Recall@3': '100.0%', 'Abstention': '100.0%' },
            inferenceLatency: '44.4 ms avg',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/finpilot-ai',
        timeline: {
            semester: 'Fall 2026',
            month: 'October',
            milestones: ['Deterministic Decimal Engine', 'Hybrid pgvector RAG', '40-Test Benchmark & STRIDE'],
        },
        resumeBullet: 'Engineered FinPilot AI with Next.js 16, FastAPI, pgvector hybrid RAG, and Isolation Forest anomaly detection, scoring 100% (40/40) at 44.4 ms avg latency.',
    },
    {
        id: 'indra-bit-engine',
        title: 'Indra-Bit Engine: Scalable NPU Core for LLMs',
        group: 'research',
        description: 'Custom Neural Processing Unit (NPU) core in Verilog implementing a 16x16 Output-Stationary Systolic Array for LLM inference.',
        problem: 'Weight-stationary accelerators suffer from repeated partial-sum memory fetches during matrix draining on large transformer layers.',
        solution: 'Designed and synthesized a 16x16 Output-Stationary Dataflow systolic array in Verilog with SwiGLU and AXI-Stream interfaces as the hardware RTL counterpart to indra-bit.',
        techStack: ['Verilog', 'ASIC Synthesis', 'Yosys', 'AXI-Stream'],
        architecture: {
            description: '16x16 Output-Stationary Systolic Array where partial sums remain stationary in MAC registers while weights and activations stream across the 2D grid.',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/indra_bit_engine',
        timeline: {
            semester: 'Summer 2026',
            month: 'August',
            milestones: ['16x16 Systolic Array RTL', 'SwiGLU & AXI-Stream', 'ASIC Synthesis'],
        },
        resumeBullet: 'Designed and synthesized a 16x16 Output-Stationary Systolic Array NPU core in Verilog with SwiGLU and AXI-Stream for LLM inference.',
    },
    {
        id: 'indra-bit',
        title: 'Row-Tiered Mixed-Precision Quantisation for LLMs',
        group: 'research',
        description: 'Designed & implemented Variable Bit Floating-Point (vBFP) quantisation on Llama-3-8B.',
        problem: 'Uniform quantisation for LLMs leaves significant performance and efficiency on the table, failing to account for parameter sensitivity.',
        solution: 'Engineered a global utility-threshold allocator using a two-pass histogram algorithm to distribute fractional payload bits across 7B parameters. Implemented a custom INT4 CUDA GEMV kernel with on-the-fly unpacking.',
        techStack: ['C++', 'CUDA', 'PyTorch', 'Python'],
        ml: {
            model: 'Llama-3-8B',
            trainingData: 'WikiText-2',
            metrics: { 'PPL': '5.91', 'Avg Bits': '4.12' },
            inferenceLatency: '15.5 tokens/s',
        },
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya/indra-bit',
        timeline: {
            semester: 'Spring 2025',
            month: 'March',
            milestones: ['Quantisation Algorithm', 'CUDA Kernel', 'Evaluation'],
        },
        resumeBullet: 'Achieved a WikiText-2 PPL of 5.91 at 4.12 average bits/weight, outperforming GPTQ & AWQ. Reduced VRAM usage to 5.97 GB on dual NVIDIA T4 GPUs.',
    },
    {
        id: 'extractify',
        title: 'Extractify: Algorithmic Document Extraction & Visual Mapping IDE',
        group: 'web-dev',
        description: 'Engineered a 5-step Visual ETL pipeline for heavily unstructured PDFs, eliminating manual data entry.',
        problem: 'Traditional regex-based PDF extraction fails on heavily unstructured or variable layout documents.',
        solution: 'Built an interactive React-based schema builder with dynamic context anchoring and a Structural N-gram Periodicity algorithm to autonomously isolate repeating document templates.',
        techStack: ['Python', 'React', 'Flask', 'Azure'],
        architecture: {
            description: 'Automated anomaly resolution engine for structural deviations, pre-export analytics, and transformation engine for conditional logic.',
        },
        screenshots: [],
        demoUrl: 'https://ilovecsv.xyz/',
        repoUrl: 'https://github.com/karanmertiya/extractify',
        timeline: {
            semester: 'Fall 2024',
            month: 'November',
            milestones: ['Visual ETL Pipeline', 'N-gram Algorithm', 'Anomaly Engine'],
        },
        resumeBullet: 'Achieved 100% deterministic extraction without brittle regex, featuring visual data-quality dashboards powered by Recharts.',
    },
    {
        id: 'gitchat',
        title: 'GitChat: Context-Aware Developer AI Assistant',
        group: 'ai-tools',
        description: 'Developed a full-stack AI assistant for source-code repositories using Retrieval-Augmented Generation (RAG).',
        problem: 'Developers need conversational understanding across large, multi-file codebases to efficiently debug and contribute.',
        solution: 'Built scalable backend services supporting efficient context management and semantic search for long developer conversations.',
        techStack: ['TypeScript', 'Node.js', 'React', 'RAG'],
        architecture: {
            description: 'RAG architecture combining vector embeddings with LLMs to index and query large repositories effectively.',
        },
        screenshots: [],
        demoUrl: 'https://gitchat-frontend.vercel.app/',
        repoUrl: 'https://github.com/karanmertiya/gitchat',
        timeline: {
            semester: 'Summer 2024',
            month: 'July',
            milestones: ['RAG Implementation', 'Context Management', 'Frontend Integration'],
        },
        resumeBullet: 'Built a context-aware developer assistant utilizing RAG, with scalable backend services for large multi-file codebases.',
    },
    {
        id: 'llm-karanmertiya',
        title: 'llm.karanmertiya.me',
        group: 'research',
        description: 'An ambitious project involving the deployment and serving of large language models.',
        problem: 'Self-hosting open-source LLMs typically requires complex setup and expensive hardware resources.',
        solution: 'Configured and optimized the serving infrastructure for a custom LLM deployment accessible via the web.',
        techStack: ['Python', 'PyTorch', 'LLMs', 'Docker'],
        screenshots: [],
        demoUrl: 'https://llm.karanmertiya.me/',
        repoUrl: 'https://github.com/karanmertiya',
        timeline: {
            semester: 'Spring 2024',
            month: 'April',
            milestones: ['Model Optimization', 'Infrastructure Setup', 'Deployment'],
        },
        resumeBullet: 'Ambitious LLM deployment and serving project focused on optimizing inference.',
    },
    {
        id: 'pixie-net',
        title: 'Pixie Net',
        group: 'ai-tools',
        description: 'A deployed vision model for image processing and classification tasks.',
        problem: 'Efficient edge-deployable vision models are difficult to train and optimize.',
        solution: 'Trained and deployed a lightweight vision architecture suitable for rapid inference tasks.',
        techStack: ['Python', 'Computer Vision', 'PyTorch'],
        screenshots: [],
        repoUrl: 'https://github.com/karanmertiya',
        timeline: {
            semester: 'Fall 2023',
            month: 'October',
            milestones: ['Model Training', 'Evaluation', 'Production Deployment'],
        },
        resumeBullet: 'Developed and deployed a custom vision model named Pixie Net for image processing.',
    }
];
