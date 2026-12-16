import './globals.css';
import RegisterSW from '../components/RegisterSW';

export const metadata = {
  title: 'English–Konkani Dictionary',
  description: 'Maffei’s English–Konkani Dictionary (1883), searchable.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' },
};

export const viewport = { themeColor: '#0d9488' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-teal-50 text-stone-900">
        <header className="bg-gradient-to-r from-teal-600 via-emerald-600 to-orange-500 shadow-md">
          <nav className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
            <a href={process.env.NEXT_PUBLIC_ROOT || "/"} className="text-lg font-bold text-white drop-shadow">📖 English–Konkani</a>
            <a href={(process.env.NEXT_PUBLIC_ROOT || "/") + "about/"} className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white hover:bg-white/30">About</a>
          </nav>
        </header>
        <RegisterSW />
        <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
