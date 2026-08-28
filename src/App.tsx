import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/lib/ScrollToTop';
import { RequireAuth } from '@/features/auth/RequireAuth';
import { AuthProvider } from '@/features/auth/AuthContext';

// Páginas públicas
import { HomePage } from '@/pages/HomePage';
import { InstitucionalPage } from '@/pages/InstitucionalPage';
import { NoticiasPage } from '@/features/news/NoticiasPage';
import { NoticiaDetalhePage } from '@/features/news/NoticiaDetalhePage';
import { CursosPage } from '@/features/courses/CursosPage';
import { CursoDetalhePage } from '@/features/courses/CursoDetalhePage';
import { ParceriasPage } from '@/features/partners/ParceriasPage';
import { ServicosPage } from '@/pages/ServicosPage';
import { ContatoPage } from '@/pages/ContatoPage';
import { AssocieSePage } from '@/features/auth/AssocieSePage';

// Autenticação
import { LoginPage } from '@/features/auth/LoginPage';
import { RecuperarSenhaPage } from '@/features/auth/RecuperarSenhaPage';

// Área do associado (protegida)
import { PainelLayout } from '@/features/auth/PainelLayout';
import { DashboardPage } from '@/features/associado/DashboardPage';
import { MeusDadosPage } from '@/features/associado/MeusDadosPage';
import { CarteirinhaPage } from '@/features/associado/CarteirinhaPage';
import { MeusCursosPage } from '@/features/associado/MeusCursosPage';
import { DocumentosPage } from '@/features/associado/DocumentosPage';
import { BeneficiosPage } from '@/features/associado/BeneficiosPage';
import { JuridicoPage } from '@/features/associado/JuridicoPage';
import { FinanceiroPage } from '@/features/associado/FinanceiroPage';

// Painel administrativo
import { AdminLayout } from '@/features/admin/AdminLayout';
import { AdminNoticiasPage } from '@/features/admin/AdminNoticiasPage';
import { AdminCursosPage } from '@/features/admin/AdminCursosPage';
import { AdminParceirosPage } from '@/features/admin/AdminParceirosPage';
import { AdminAssociadosPage } from '@/features/admin/AdminAssociadosPage';
import { AdminMensagensPage } from '@/features/admin/AdminMensagensPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
      <Routes>
        {/* Layout público */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/institucional" element={<InstitucionalPage />} />
          <Route path="/noticias" element={<NoticiasPage />} />
          <Route path="/noticias/:id" element={<NoticiaDetalhePage />} />
          <Route path="/cursos" element={<CursosPage />} />
          <Route path="/cursos/:id" element={<CursoDetalhePage />} />
          <Route path="/parcerias" element={<ParceriasPage />} />
          <Route path="/servicos" element={<ServicosPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/associe-se" element={<AssocieSePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
        </Route>

        {/* Área do associado (exige login) */}
        <Route element={<RequireAuth />}>
          <Route path="/painel" element={<PainelLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="meus-dados" element={<MeusDadosPage />} />
            <Route path="carteirinha" element={<CarteirinhaPage />} />
            <Route path="meus-cursos" element={<MeusCursosPage />} />
            <Route path="documentos" element={<DocumentosPage />} />
            <Route path="beneficios" element={<BeneficiosPage />} />
            <Route path="juridico" element={<JuridicoPage />} />
            <Route path="financeiro" element={<FinanceiroPage />} />
          </Route>
        </Route>

        {/* Painel administrativo (exige login de admin) */}
        <Route element={<RequireAuth admin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminAssociadosPage />} />
            <Route path="noticias" element={<AdminNoticiasPage />} />
            <Route path="cursos" element={<AdminCursosPage />} />
            <Route path="parceiros" element={<AdminParceirosPage />} />
            <Route path="associados" element={<AdminAssociadosPage />} />
            <Route path="mensagens" element={<AdminMensagensPage />} />
          </Route>
        </Route>

        {/* Rota não encontrada */}
        <Route
          path="*"
          element={
            <Layout>
              <div className="container-site py-24 text-center">
                <h1 className="font-display text-4xl text-navy-900">Página não encontrada</h1>
                <p className="mt-3 text-navy-300">O endereço que você tentou acessar não existe.</p>
                <a href="/" className="mt-6 inline-block font-bold text-magenta-600 hover:underline">
                  Voltar ao início
                </a>
              </div>
            </Layout>
          }
        />
      </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}