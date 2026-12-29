import { IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic } from 'next/font/google';
import ArNavbar, { ArTopBar } from '@/components/ar/ArNavbar';
import ArFooter from '@/components/ar/ArFooter';
import { ArFloatingButtons, ArHtmlLang, ArMobileBar } from '@/components/ar/ArChrome';

// Arabic section (/ar). The root layout skips the English header/footer here
// (components/SiteChrome.tsx) and this layout renders the Arabic chrome.
const arBody = IBM_Plex_Sans_Arabic({
    subsets: ['arabic'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-ar-body',
    display: 'swap',
});
const arDisplay = Noto_Kufi_Arabic({
    subsets: ['arabic'],
    weight: ['600', '700', '800', '900'],
    variable: '--font-ar-display',
    display: 'swap',
});

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div lang="ar" dir="rtl" className={`${arBody.variable} ${arDisplay.variable} font-sans`}>
            <ArHtmlLang />
            <ArTopBar />
            <ArNavbar />
            <main id="main-content">{children}</main>
            <ArFooter />
            <ArFloatingButtons />
            <ArMobileBar />
        </div>
    );
}
