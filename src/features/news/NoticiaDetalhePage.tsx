import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/lib/Seo';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { IconArrowRight } from '@/components/ui/icons';
import { getNoticia } from '@/lib/api/news';
import type { Noticia } from '@/lib/supabase/types';
import { formatarData } from '@/features/home/LatestNews';
import { CONTACT } from '@/config';

/** Página individual de uma notícia/comunicado. */
export function NoticiaDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const [noticia, setNoticia] = useState<Noticia | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getNoticia(id)
      .then(setNoticia)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container-site py-16"><Spinner /></div>;

  if (!noticia) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="font-display text-3xl text-navy-900">Notícia não encontrada</h1>
        <Link to="/noticias" className="mt-6 inline-block font-bold text-magenta-600 hover:underline">
          Voltar para notícias
        </Link>
      </div>
    );
  }

  const urlAtual = window.location.href;
  const shareText = encodeURIComponent(noticia.titulo);

  return (
    <article>
      <Seo title={`${noticia.titulo} | AFASPA`} description={noticia.resumo} />

      <div className="container-site max-w-4xl py-12 sm:py-16">
        <Link to="/noticias" className="inline-flex items-center gap-2 font-bold text-magenta-600 hover:underline">
          <IconArrowRight className="h-4 w-4 rotate-180" /> Voltar para notícias
        </Link>

        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-magenta-600">
          {formatarData(noticia.criado_em)}
          {noticia.autor ? ` · ${noticia.autor}` : ''}
        </p>
        <h1 className="mt-2 font-display text-3xl uppercase leading-tight text-navy-900 sm:text-4xl">
          {noticia.titulo}
        </h1>

        {noticia.imagem_url && (
          <img
            src={noticia.imagem_url}
            alt={noticia.titulo}
            className="mt-8 h-64 w-full rounded-2xl object-cover sm:h-96"
          />
        )}

        {/* Corpo (conteúdo em parágrafos) */}
        <div className="prose-navy mt-8 space-y-4 leading-relaxed text-navy-300">
          {noticia.conteudo.split('\n\n').map((paragrafo, i) => (
            <p key={i}>{paragrafo}</p>
          ))}
        </div>

        {/* Compartilhar */}
        <div className="mt-10 border-t border-navy-100 pt-6">
          <p className="mb-3 font-bold uppercase text-navy-800">Compartilhar</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(urlAtual)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-emerald-700"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlAtual)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] rounded-xl bg-navy-800 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-navy-700"
            >
              Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(urlAtual)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] rounded-xl bg-navy-200 px-5 py-2.5 text-sm font-bold uppercase text-navy-800 hover:bg-navy-100"
            >
              X (Twitter)
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-navy-50 p-6 text-center">
          <p className="text-navy-300">Gostou? Fique por dentro de tudo da categoria.</p>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block">
            <Button variant="outline">Siga o Instagram da AFASPA</Button>
          </a>
        </div>
      </div>
    </article>
  );
}