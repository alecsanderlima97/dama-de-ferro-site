import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = { title: 'Dama de Ferro Academia', description: 'Forca, disciplina e pertencimento. Conheca a Dama de Ferro Academia.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}<Script src="https://portal.orquestracs.com/v.js" data-site="dama-de-ferro" strategy="afterInteractive" /></body></html>;
}
