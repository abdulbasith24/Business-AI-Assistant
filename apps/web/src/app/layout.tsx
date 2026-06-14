import '../styles/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Business AI Assistant Platform',
  description: 'Deploy low-cost, production-ready AI chatbots trained on your company knowledge.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased">
        <div className="relative min-h-screen overflow-hidden">
          {/* Decorative background glows */}
          <div className="absolute left-1/4 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
          <div className="absolute right-1/4 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[120px]" />

          <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
