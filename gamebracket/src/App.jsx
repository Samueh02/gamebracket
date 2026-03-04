import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const CreateTournament = lazy(() => import('./pages/CreateTournament'));
const TournamentView = lazy(() => import('./pages/TournamentView'));
const LandingGeneral = lazy(() => import('./pages/LandingGeneral'));
const LandingEAFC = lazy(() => import('./pages/LandingEAFC'));
const LandingValorant = lazy(() => import('./pages/LandingValorant'));

function Loading() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="skeleton" style={{ width: '120px', height: '20px' }} />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/crear" element={<CreateTournament />} />
              <Route path="/torneo" element={<TournamentView />} />
              <Route path="/organizador-torneos-gaming" element={<LandingGeneral />} />
              <Route path="/torneo-ea-fc" element={<LandingEAFC />} />
              <Route path="/torneo-valorant" element={<LandingValorant />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  );
}
