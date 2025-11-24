import type { Metadata } from 'next';
import { CraftRenderer } from '@/components/site-runtime/CraftRenderer';
import nodes from './page-data';

export const metadata: Metadata = {
  title: 'inicio',
  description: 'Conteúdo criado com Pagina Teste',
  openGraph: {
    title: 'inicio',
    description: 'Conteúdo criado com Pagina Teste',
  },
  twitter: {
    title: 'inicio',
    description: 'Conteúdo criado com Pagina Teste',
    card: 'summary',
  },
};

export default function Page() {
  return <CraftRenderer data={nodes} />;
}
