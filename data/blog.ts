export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    content: string;
    slug: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: 'quantization', slug: 'row-tiered-quantization',
        title: 'Row-Tiered Quantization',
        excerpt: 'How the Indra-Bit prototype combines packed INT4 rows with retained FP16 rows.',
        date: 'December 2026', readTime: '2 min read', category: 'Systems Research',
        content: `<h2>Choosing rows</h2>
          <p>Uniform quantization can produce different reconstruction errors across weight rows. Indra-Bit ranks rows by mean absolute reconstruction error and retains selected rows in FP16.</p>
          <h2>Combining outputs</h2>
          <p>The packed representation stores scales and offsets for quantized groups. Original row indices let the layer assemble the output in the correct order.</p>
          <p><a href="https://github.com/karanmertiya/indra-bit">Explore the implementation</a></p>`,
    },
    {
        id: 'rtl', slug: 'systolic-array-rtl',
        title: 'Verifying a Systolic Array',
        excerpt: 'A reference testbench for signed matrix products and output backpressure.',
        date: 'December 2026', readTime: '2 min read', category: 'RTL',
        content: `<h2>Operand alignment</h2>
          <p>The Indra NPU prototype skews input lanes so matching operands arrive at each processing element together.</p>
          <h2>Checking the frame</h2>
          <p>The testbench compares output with a reference matrix product and exercises input gaps and output stalls. Physical timing remains a separate measurement.</p>
          <p><a href="https://github.com/karanmertiya/indra_bit_engine">Explore the RTL repository</a></p>`,
    },
    {
        id: 'documents', slug: 'marksheet-to-csv',
        title: 'Extracting Marksheet Rows',
        excerpt: 'Reconstructing a supported PDF layout with word coordinates and regular expressions.',
        date: 'December 2026', readTime: '2 min read', category: 'Data Tools',
        content: `<h2>Reconstructing rows</h2>
          <p>Extractify groups PDF words by vertical position and orders each group horizontally. A layout-specific parser then identifies subject codes, marks and grades.</p>
          <h2>Exporting records</h2>
          <p>The pipeline preserves identifier fields as text so leading zeroes survive CSV export. The current parser supports a specific marksheet layout.</p>
          <p><a href="https://github.com/karanmertiya/ilovecsv">Explore Extractify</a></p>`,
    },
];
