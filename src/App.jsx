import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import RequestDemo from './pages/RequestDemo';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Legal from './pages/Legal';
import IconSheet from './pages/IconSheet'; // dev-only logo check page
import SocialCard from './pages/SocialCard'; // dev-only social image page

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*
          Layout is the parent route, so Header and Footer are mounted once and
          every page renders into its <Outlet />. Adding a page later is a
          single <Route> here plus a component under src/pages.
        */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/request-demo" element={<RequestDemo />} />
          <Route path="/team" element={<Navigate to="/about" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          {import.meta.env.DEV && <Route path="/icon-sheet" element={<IconSheet />} />}
          {import.meta.env.DEV && <Route path="/social-card" element={<SocialCard />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
