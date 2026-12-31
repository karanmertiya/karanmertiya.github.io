import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
    title: { default: 'Karan Singh Mertiya — Engineering Portfolio', template: '%s | Karan Singh Mertiya' },
    description: 'Independent systems and AI engineering portfolio by Karan Singh Mertiya. Explore efficient inference, RTL and full-stack developer tools.',
    openGraph: {
        title: 'Karan Singh Mertiya — Systems & AI Engineer',
        description: 'Systems research, efficient inference and developer tools.',
        type: 'website',
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <body>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <SiteNav />
            <main id="main-content">{children}</main>
            <SiteFooter />
        </body>
    </html>;
}
