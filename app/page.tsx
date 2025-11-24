import type { Metadata } from 'next';
import { CraftRenderer } from '@/components/site-runtime/CraftRenderer';
import nodes from './page-data';

export const metadata: Metadata = {
  title: 'Pagina Teste',
  description: 'Conteúdo criado com Pagina Teste',
  openGraph: {
    title: 'Pagina Teste',
    description: 'Conteúdo criado com Pagina Teste',
  },
  twitter: {
    title: 'Pagina Teste',
    description: 'Conteúdo criado com Pagina Teste',
    card: 'summary',
  },
};

export default function Page() {
  return <CraftRenderer data={nodes} />;
}
