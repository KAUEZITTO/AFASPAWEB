import { Hero } from '@/features/home/Hero';
import { QuickLinks } from '@/features/home/QuickLinks';
import { AboutStrip } from '@/features/home/AboutStrip';
import { LatestNews } from '@/features/home/LatestNews';
import { UpcomingCourses } from '@/features/home/UpcomingCourses';
import { PartnersStrip } from '@/features/home/PartnersStrip';
import { ContactStrip } from '@/features/home/ContactStrip';
import { Seo } from '@/components/lib/Seo';

/** Página inicial do site institucional. */
export function HomePage() {
  return (
    <>
      <Seo
        title="AFASPA | Associação Farmacêutica de Ação Social e Profissional do Pará"
        description="Associação de classe que representa os farmacêuticos do Pará: cursos, eventos, benefícios, parcerias e assessoria jurídica."
      />
      <Hero />
      <QuickLinks />
      <AboutStrip />
      <LatestNews />
      <UpcomingCourses />
      <PartnersStrip />
      <ContactStrip />
    </>
  );
}