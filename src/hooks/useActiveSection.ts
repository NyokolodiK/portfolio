import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], enabled: boolean): string {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return activeId;
}
