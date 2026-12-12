import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { AmbienteDetailPage } from './pages/AmbienteDetailPage';
import { OutletPage } from './pages/OutletPage';
import { OutletDetailPage } from './pages/OutletDetailPage';
import { ShowroomPage } from './pages/ShowroomPage';
import { ProgettazionePage } from './pages/ProgettazionePage';
import { BrandPage } from './pages/BrandPage';
import { ContattiPage } from './pages/ContattiPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';

export default function App() {
  return (
    <CookieConsentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ambienti/:slug" element={<AmbienteDetailPage />} />
          <Route path="/showroom" element={<ShowroomPage />} />
          <Route path="/progettazione" element={<ProgettazionePage />} />
          <Route path="/outlet" element={<OutletPage />} />
          <Route path="/outlet/:slug" element={<OutletDetailPage />} />
          <Route path="/brand" element={<BrandPage />} />
          <Route path="/contatti" element={<ContattiPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />

          {/* Legacy degregoriospaces.it URL redirects */}
          <Route path="/cucine" element={<Navigate to="/ambienti/cucine" replace />} />
          <Route path="/zona-giorno" element={<Navigate to="/ambienti/zona-giorno" replace />} />
          <Route path="/divani" element={<Navigate to="/ambienti/divani" replace />} />
          <Route path="/zona-notte" element={<Navigate to="/ambienti/zona-notte" replace />} />
          <Route path="/camerette" element={<Navigate to="/ambienti/camerette" replace />} />
          <Route path="/bagni" element={<Navigate to="/ambienti/bagni" replace />} />
          <Route path="/our-expertise" element={<Navigate to="/progettazione" replace />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CookieBanner />
      </BrowserRouter>
    </CookieConsentProvider>
  );
}
