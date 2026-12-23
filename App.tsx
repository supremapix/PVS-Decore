import AtendimentoPage from './pages/AtendimentoPage';
import {PVS_ATENDIMENTO_PATH} from './data/atendimento';
import StorePage from './pages/StorePage';
import AreasPage from './pages/AreasPage';
import GuidePage from './pages/GuidePage';
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import LocationPage from './pages/LocationPage';
import GenericPage from './pages/GenericPage';
import ContactPage from './pages/ContactPage';
import SitemapPage from './pages/SitemapPage';
import FactoryPage from './pages/FactoryPage';
import FloorHistory, {PVS_HISTORY_PATH,PVS_LAMINATE_HISTORY_PATH,PVS_VINYL_HISTORY_PATH,PVS_BASEBOARD_HISTORY_PATH} from './pages/FloorHistory';
import FAQPage from './pages/FAQPage';
import ScrollToTop from './components/ScrollToTop';

import BrandsProducts from './pages/BrandsProducts';
import {BlogIndex, PisoSobreCeramica, LaminadoOuVinilico, LaminadoApartamento, VinilicoCozinha, QuantoCustaTrocarPiso, PisoParaPet, PisoHomeOffice, PisoQuartoInfantil, PisoAreaServicoLavanderia, PisoCorredorHall, PisoEscadaInterna, PVS_BLOG_PATH, PVS_FIRST_POST, PVS_SECOND_POST, PVS_THIRD_POST, PVS_FOURTH_POST, PVS_FIFTH_POST, PVS_SIXTH_POST, PVS_SEVENTH_POST, PVS_EIGHTH_POST, PVS_NINTH_POST, PVS_TENTH_POST, PVS_ELEVENTH_POST} from './pages/BlogPage';

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} /><Route path="/areas-atendidas" element={<AreasPage/>}/><Route path="/guia-de-pisos" element={<GuidePage/>}/>
        <Route path={PVS_BLOG_PATH} element={<BlogIndex />} />
        <Route path={PVS_FIRST_POST} element={<PisoSobreCeramica />} />
        <Route path={PVS_SECOND_POST} element={<LaminadoOuVinilico />} />
        <Route path={PVS_THIRD_POST} element={<LaminadoApartamento />} />
        <Route path={PVS_FOURTH_POST} element={<VinilicoCozinha />} />
        <Route path={PVS_FIFTH_POST} element={<QuantoCustaTrocarPiso />} />
        <Route path={PVS_SIXTH_POST} element={<PisoParaPet />} />
        <Route path={PVS_SEVENTH_POST} element={<PisoHomeOffice />} />
        <Route path={PVS_EIGHTH_POST} element={<PisoQuartoInfantil />} />
        <Route path={PVS_NINTH_POST} element={<PisoAreaServicoLavanderia />} />
        <Route path={PVS_TENTH_POST} element={<PisoCorredorHall />} />
        <Route path={PVS_ELEVENTH_POST} element={<PisoEscadaInterna />} />
        <Route path={PVS_HISTORY_PATH} element={<FloorHistory />} />
        <Route path={PVS_LAMINATE_HISTORY_PATH} element={<FloorHistory chapter={2} />} />
        <Route path={PVS_VINYL_HISTORY_PATH} element={<FloorHistory chapter={3} />} />
        <Route path={PVS_BASEBOARD_HISTORY_PATH} element={<FloorHistory chapter={4} />} />
        <Route path={PVS_ATENDIMENTO_PATH} element={<AtendimentoPage />} />
        <Route path="/nossos-produtos" element={<BrandsProducts />} />
        <Route path="/piso-laminado-direto-da-fabrica-sao-jose-dos-pinhais" element={<FactoryPage />} />
        <Route path="/bairro/:slug" element={<LocationPage />} />
        <Route path="/cidade/:slug" element={<LocationPage />} />

        {/* New Product and Service Routes */}
        <Route path="/product/:slug" element={<GenericPage />} />
        <Route path="/service/:slug" element={<GenericPage />} />

        {/* Contact Page */}
        <Route path="/loja-showroom-sao-jose-dos-pinhais" element={<StorePage/>}/>
        <Route path="/contato" element={<ContactPage />} />

        {/* FAQ Page */}
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/perguntas-frequentes" element={<Navigate to="/faq" replace />} />

        {/* Sitemap Page */}
        <Route path="/mapa-do-site" element={<SitemapPage />} />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export function SiteContent(){return <><ScrollToTop/><Layout><AnimatedRoutes/></Layout></>}

function App() {
  return (
    <BrowserRouter>
      <SiteContent />
    </BrowserRouter>
  );
}

export default App;

