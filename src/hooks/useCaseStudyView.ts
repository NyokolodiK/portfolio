import { useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import type { CaseStudy } from '../types/portfolio';

function getStudyIdFromHash(studies: CaseStudy[]): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#study=')) return null;
  const candidate = decodeURIComponent(hash.slice('#study='.length));
  return studies.some((s) => s.id === candidate) ? candidate : null;
}

function withViewTransition(update: () => void) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => void;
  };

  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(() => {
      flushSync(update);
    });
  } else {
    update();
  }
}

export function useCaseStudyView(studies: CaseStudy[]) {
  const [activeStudyId, setActiveStudyId] = useState<string | null>(() =>
    getStudyIdFromHash(studies)
  );

  const activeStudy = useMemo(
    () => studies.find((s) => s.id === activeStudyId) || null,
    [studies, activeStudyId]
  );

  const activeIndex = useMemo(
    () => (activeStudy ? studies.findIndex((s) => s.id === activeStudy.id) : -1),
    [studies, activeStudy]
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveStudyId(getStudyIdFromHash(studies));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [studies]);

  const openStudy = useCallback((id: string) => {
    withViewTransition(() => {
      setActiveStudyId(id);
    });
    const nextHash = `#study=${encodeURIComponent(id)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeStudy = useCallback(() => {
    withViewTransition(() => {
      setActiveStudyId(null);
    });
    if (window.location.hash.startsWith('#study=')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + studies.length) % studies.length;
    openStudy(studies[prevIdx].id);
  }, [activeIndex, studies, openStudy]);

  const goNext = useCallback(() => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % studies.length;
    openStudy(studies[nextIdx].id);
  }, [activeIndex, studies, openStudy]);

  useEffect(() => {
    if (!activeStudyId) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeStudy();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeStudyId, closeStudy]);

  return { activeStudy, activeIndex, openStudy, closeStudy, goPrev, goNext };
}
