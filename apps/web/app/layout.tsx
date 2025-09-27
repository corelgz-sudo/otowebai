import './globals.css';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'OtowebAI — Platform Demo Servis AC, Bengkel, Rental',
  description: 'Landing sederhana untuk showcase demo OtowebAI.',
  openGraph: { title: 'OtowebAI', url: 'https://otowebai.com' }
};

export const viewport: Viewport = {
  themeColor: '#111827',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <nav className="nav">
          <div className="container nav__row">
            <Link href="/" className="brand">OtowebAI</Link>
            <div className="nav__links">
              <Link href="/pricing">Pricing</Link>
              <Link href="/demos">Demos</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">© {new Date().getFullYear()} OtowebAI</div>
        </footer>
      </body>
    </html>
  );
}
