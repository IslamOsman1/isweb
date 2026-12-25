import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState } from 'react';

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

export function forceScrollTop() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  });
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [contactDraft, setContactDraft] = useState(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      forceScrollTop();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    forceScrollTop();
  }, [path]);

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
    forceScrollTop();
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
