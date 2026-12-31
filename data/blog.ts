export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    image: { src: string; alt: string; credit: string; source: string };
    content: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: 'quantization', slug: 'row-tiered-quantization',
        title: 'Why some weight rows deserve more precision',
        excerpt: 'A practical look at mixed precision and the trade-off between compact weights and reconstruction error.',
        category: 'Efficient inference', readTime: '2 min read',
        image: {
            src: '/notes/silicon-wafer.webp', alt: 'A silicon wafer with a regular grid of dies',
            credit: 'Inductiveload · Public domain',
            source: 'https://commons.wikimedia.org/wiki/File:Silicon_wafer.jpg',
        },
        content: `<p>When a linear layer is quantized, many floating-point weights are represented with a smaller set of values. That saves storage, but the reconstructed weights can differ from the originals. The difference is rarely distributed evenly across every row.</p>
        <h2>Start with the error</h2>
        <p>One way to understand the trade-off is to quantize a row, reconstruct it and compare the result with the original. The mean absolute difference gives a simple score for that row. Ranking rows by this score helps identify candidates to retain at higher precision.</p>
        <p>Indra-Bit explores this idea by keeping selected rows in FP16 while packing the remaining rows into INT4 groups. The layer retains the original row indices so that it can assemble the output in the correct order.</p>
        <h2>Account for the whole representation</h2>
        <p>Four bits per weight is only part of the storage story. Packed groups also need scales and offsets, and retained rows still occupy FP16 storage. A useful comparison counts all of these pieces and states the group size and fraction of retained rows.</p>
        <p>The error score is a selection heuristic. It does not by itself establish end-to-end model quality or inference speed. Those require separate measurements on a stated workload.</p>`,
    },
    {
        id: 'rtl', slug: 'systolic-array-rtl',
        title: 'Following the data through a systolic array',
        excerpt: 'How operand alignment and output stalls shape a small matrix-multiplication datapath.',
        category: 'RTL design', readTime: '2 min read',
        image: {
            src: '/notes/integrated-circuit.webp', alt: 'Close photograph of an integrated circuit',
            credit: 'Epop · CC0',
            source: 'https://commons.wikimedia.org/wiki/File:D23_integrated_circuit.jpg',
        },
        content: `<p>A systolic array performs a matrix product by moving operands through a grid of processing elements. Each element multiplies the values that arrive at its inputs and accumulates the result locally.</p>
        <h2>Align the operands</h2>
        <p>Consider a two-by-two product. The first row of the left matrix and the first column of the right matrix must arrive at the upper-left element in matching order. Values headed for other elements travel farther, so the input streams need staggered timing.</p>
        <p>In the Indra NPU prototype, lane skew provides this alignment. The controller tracks the frame while the array accumulates signed INT8 products into wider results.</p>
        <h2>Keep results stable</h2>
        <p>Output backpressure introduces another timing condition. When the receiver cannot accept a result, the producer must hold the corresponding value until the transfer completes. Advancing too early can skip or misalign an output.</p>
        <p>The reference testbench compares the emitted matrix against a software calculation and exercises input gaps and output stalls. That checks functional behavior for the tested cases. Physical timing and implementation area remain separate questions.</p>`,
    },
    {
        id: 'documents', slug: 'marksheet-to-csv',
        title: 'Turning a marksheet into structured rows',
        excerpt: 'From PDF word coordinates to a CSV that preserves identifiers and handles missing marks.',
        category: 'Document extraction', readTime: '2 min read',
        image: {
            src: '/notes/manuscript.webp', alt: 'An open historical copy book with handwritten rows',
            credit: 'Daderot · CC0',
            source: 'https://commons.wikimedia.org/wiki/File:Copy_book,_Boston,_1840-1850,_manuscript_on_paper,_board_-_Concord_Museum_-_Concord,_MA_-_DSC05607.JPG',
        },
        content: `<p>A PDF may store text in an order that differs from the rows a reader sees on the page. For a marksheet, that can mix subject names, scores and grades when text is copied directly into a table.</p>
        <h2>Reconstruct the rows</h2>
        <p>Extractify groups words by their vertical position and sorts each group from left to right. A layout-specific parser then reads the subject code and name, marks and grade fields. Student metadata is carried into each resulting subject row.</p>
        <p>This approach is suited to the supported university layout. A different layout may need new parsing rules, and scanned pages without a text layer require a separate recognition step.</p>
        <h2>Preserve the meaning</h2>
        <p>Identifiers such as a roll number may begin with zeroes. Treating them as numbers would discard those zeroes, so the pipeline keeps identifier fields as text. Missing marks and absence codes also need deliberate handling before export.</p>
        <p>The final CSV uses standard quoting for values containing commas or quotation marks. Reviewing the extracted rows before downloading makes it easier to spot a layout mismatch.</p>`,
    },
];
