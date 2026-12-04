import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE = 'UnifiedBI Consultancy';
const SITE = 'https://unifiedbiconsultancy.com';

export function useMeta(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    const pageTitle = title ? `${title} — ${BASE}` : BASE;
    document.title = pageTitle;
    const changes = [];

    function setTag(selector, attribute, value) {
      const element = document.querySelector(selector);
      if (!element || !value) return;
      changes.push([element, attribute, element.getAttribute(attribute)]);
      element.setAttribute(attribute, value);
    }

    setTag('meta[name="description"]', 'content', description);
    setTag('meta[property="og:title"]', 'content', pageTitle);
    setTag('meta[name="twitter:title"]', 'content', pageTitle);
    setTag('meta[property="og:description"]', 'content', description);
    setTag('meta[name="twitter:description"]', 'content', description);
    setTag('meta[property="og:url"]', 'content', SITE + pathname);
    setTag('link[rel="canonical"]', 'href', SITE + pathname);

    return () => {
      document.title = previousTitle;
      changes.forEach(([element, attribute, value]) => {
        if (value === null) element.removeAttribute(attribute);
        else element.setAttribute(attribute, value);
      });
    };
  }, [title, description, pathname]);
}
