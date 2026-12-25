import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RouterContext = createContext();

const VALID_ROUTES = new Set([
  '/',
  '/services',
  '/work',
  '/estimator',
  '/pricing',
  '/about',
  '/insights',
  '/contact',
  '/privacy',
  '/terms',
  '/security',
]);

function normalizePath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(clean) ? clean : '/';
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [contactDraft, setContactDraft] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const target = normalizePath(to);
    if (options.contactDraft) {
      setContactDraft(options.contactDraft);
    }
    if (target !== window.location.pathname) {
      const search = window.location.search || '';
      window.history.pushState({}, '', `${target}${search}`);
    }
    setPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearContactDraft = useCallback(() => setContactDraft(null), []);

  return (
    <RouterContext.Provider value={{ path, navigate, contactDraft, clearContactDraft }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
