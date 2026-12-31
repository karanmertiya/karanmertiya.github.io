'use client';

import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { Download } from 'lucide-react';
import { projects } from '@/data/projects';
import { useEffect, useState } from 'react';

const styles = StyleSheet.create({
    page: { padding: 40, fontSize: 11, color: '#263244', lineHeight: 1.4 },
    title: { fontSize: 24, color: '#1d4ed8', marginBottom: 6 },
    section: { marginTop: 14 },
    heading: { fontSize: 14, color: '#1d4ed8', marginBottom: 4 },
});

function ProjectResume() {
    return <Document title="Karan Singh Mertiya — Project Resume">
        <Page size="A4" style={styles.page}>
            <Text style={styles.title}>Karan Singh Mertiya</Text>
            <Text>AI engineering, systems research and developer tools</Text>
            <Text>github.com/karanmertiya</Text>
            {projects.map(project => <View key={project.id} style={styles.section} wrap={false}>
                <Text style={styles.heading}>{project.title}</Text>
                <Text>{project.resumeBullet}</Text>
                <Text>{project.techStack.join(' · ')}</Text>
                <Text>{project.repoUrl}</Text>
            </View>)}
        </Page>
    </Document>;
}

export default function ResumeDownload() {
    const [ready, setReady] = useState(false);
    useEffect(() => setReady(true), []);
    if (!ready) return <button className="btn-primary" disabled>Preparing PDF</button>;
    return <PDFDownloadLink document={<ProjectResume />} fileName="karan-mertiya-project-resume.pdf" className="btn-primary">
        {({ loading }) => <><Download className="w-5 h-5 mr-2" />{loading ? 'Preparing PDF' : 'Download Project Resume'}</>}
    </PDFDownloadLink>;
}
