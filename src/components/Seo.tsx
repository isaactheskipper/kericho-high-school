import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://isaactheskipper.github.io/kericho-high-school';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo(title: string, description: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    const pageUrl = `${SITE}/#${pathname}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', pathname.startsWith('/news/') ? 'article' : 'website');
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', `${SITE}/images/hero-students.jpg`);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', `${SITE}/images/hero-students.jpg`);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;
  }, [title, description, pathname]);
}

type SeoProps = { title: string; description: string };
export default function Seo({ title, description }: SeoProps) {
  useSeo(title, description);
  return null;
}
