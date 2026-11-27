import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PetalFallEffect } from './components/common/PetalFallEffect';
import { QuickAuthModal } from './components/common/QuickAuthModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HomePage } from './pages/HomePage';
import { CouplesPage } from './pages/CouplesPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { PricingPage } from './pages/PricingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { WeddingEditorPage } from './pages/WeddingEditorPage';
import { PublicWeddingPage } from './pages/PublicWeddingPage';

const AppContent: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  // Check if current route is a public wedding invitation or split-screen editor
  const isPublicWedding = location.pathname.startsWith('/thiep/');
  const isEditorRoute = location.pathname.startsWith('/chinh-sua/');

  return (
    <div className="min-h-screen flex flex-col bg-rose-bg text-rose-dark selection:bg-rose-cherry selection:text-rose-primary">
      {/* Subtle Romantic Falling Petals across platform pages (PublicWeddingPage & Studio handle their own GlobalEffectsLayer) */}
      {!isPublicWedding && !isEditorRoute && <PetalFallEffect />}

      {/* Main Navbar (hidden on standalone public wedding page) */}
      {!isPublicWedding && <Navbar user={user} onLogout={logout} />}

      {/* Page Routes */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cap-doi-da-tao" element={<CouplesPage />} />
          <Route path="/kho-giao-dien" element={<TemplatesPage />} />
          <Route path="/bang-gia" element={<PricingPage />} />
          <Route path="/dang-nhap" element={<AuthPage />} />
          <Route path="/quan-ly" element={<DashboardPage />} />
          <Route path="/chinh-sua/new" element={<WeddingEditorPage />} />
          <Route path="/chinh-sua/:id" element={<WeddingEditorPage />} />
          <Route path="/thiep/:slug" element={<PublicWeddingPage />} />

          {/* Catch-all fallback redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer (hidden on standalone public wedding page & studio editor) */}
      {!isPublicWedding && !isEditorRoute && <Footer />}

      {/* Quick Auth Modal when clicking Create Card while logged out */}
      <QuickAuthModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    // HashRouter guarantees seamless routing on GitHub Pages (*.github.io)
    <HashRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
