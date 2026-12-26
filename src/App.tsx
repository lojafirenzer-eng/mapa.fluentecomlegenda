import { useCallback, useEffect, useState } from 'react';
import { OFFER_CONFIG } from './config/offer';
import { SalesPage } from './pages/SalesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LegalPage, type LegalSlug } from './pages/LegalPage';
import { XAdsCatalogPage } from './pages/XAdsCatalogPage';
import { buildUtmQueryString } from './utils/validation';

const LEGAL_SLUGS = new Set<string>([
  '/termos-de-acesso',
  '/termos-de-uso',
  '/politica-de-privacidade',
  '/politica-de-reembolso',
  '/politica-de-cookies',
  '/contato',
  '/pagamento-retorno',
]);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/') return '/';
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (pathname === '/checkout') {
      document.title = `Checkout — ${OFFER_CONFIG.brand.productName}`;
    } else if (pathname === '/catalogo-x-ads') {
      document.title = `Catálogo X Ads — ${OFFER_CONFIG.brand.productName}`;
    } else if (pathname === '/pagamento-retorno') {
      document.title = `Confirmação de Pagamento — ${OFFER_CONFIG.brand.productName}`;
    } else {
      document.title = `${OFFER_CONFIG.brand.productName} — +300 Mapas Mentais para Aprender e Revisar Inglês`;
    }
  }, [pathname]);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePathname(targetPath);
    const utmQuery = buildUtmQueryString(window.location.search);
    const nextUrl = `${normalized}${utmQuery}`;

    if (
      normalizePathname(window.location.pathname) !== normalized ||
      window.location.search !== utmQuery
    ) {
      window.history.pushState({}, '', nextUrl);
    }

    setPathname(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (pathname === '/checkout') {
    return <CheckoutPage onNavigate={navigate} />;
  }

  if (pathname === '/catalogo-x-ads') {
    return <XAdsCatalogPage onNavigate={navigate} />;
  }

  if (LEGAL_SLUGS.has(pathname)) {
    return <LegalPage slug={pathname as LegalSlug} onNavigate={navigate} />;
  }

  return <SalesPage onNavigate={navigate} />;
}
