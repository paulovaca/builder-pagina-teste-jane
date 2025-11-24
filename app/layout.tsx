import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pagina Teste',
  description: 'Landing page gerada automaticamente pelo Next.js Visual Builder.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head></head>
      <body>{children}</body>
    </html>
  );
}
