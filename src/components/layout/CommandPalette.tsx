import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Copy, FileText, Github, Layers, Linkedin, Navigation, Search } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import type { CaseStudy } from '../../types/portfolio';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  shortcut: string;
  icon: LucideIcon;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenStudy: (id: string) => void;
  onCopyEmail: () => void;
  studies: CaseStudy[];
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenStudy,
  onCopyEmail,
  studies,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const titleId = useId();
  const listboxId = useId();

  // Sync React open state with native <dialog> top-layer modal
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        group: 'Navigate',
        label: `Jump to ${item.label}`,
        shortcut: 'Section',
        icon: Navigation,
        run: () => {
          onNavigate(item.id);
          onClose();
        },
      })),
      ...studies.map((study) => ({
        id: `study-${study.id}`,
        group: 'Case Studies',
        label: `${study.client} — ${study.title}`,
        shortcut: study.index,
        icon: Layers,
        run: () => {
          onOpenStudy(study.id);
          onClose();
        },
      })),
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        shortcut: 'Copy',
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'action-resume',
        group: 'Quick Actions',
        label: 'Open Resume / CV (PDF)',
        shortcut: 'External',
        icon: FileText,
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-linkedin',
        group: 'Quick Actions',
        label: `Open LinkedIn (${PROFILE.linkedinHandle})`,
        shortcut: 'External',
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Quick Actions',
        label: `Open GitHub (${PROFILE.githubHandle})`,
        shortcut: 'External',
        icon: Github,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    if (!query.trim()) return base;
    const q = query.toLowerCase();
    return base.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [query, onNavigate, onOpenStudy, onCopyEmail, onClose, studies]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (actions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % actions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + actions.length) % actions.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      actions[activeIndex]?.run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="mx-auto mt-[14vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#080B14] p-0 text-zinc-100 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
    >
      <h1 id={titleId} className="visually-hidden">
        Command Palette
      </h1>

      <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
        <Search className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          aria-label="Search commands, sections, or case studies"
          aria-controls={listboxId}
          aria-activedescendant={actions[activeIndex]?.id}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="Jump to a section, open a case study, or copy email..."
          className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          className="rounded border border-white/[0.1] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 hover:text-zinc-200"
        >
          ESC
        </button>
      </div>

      <div id={listboxId} role="listbox" className="max-h-80 overflow-y-auto p-2">
        {actions.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-zinc-500">
            No matching commands found.
          </p>
        ) : (
          actions.map((action, idx) => {
            const Icon = action.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={action.id}
                id={action.id}
                role="option"
                aria-selected={isSelected}
                type="button"
                onClick={action.run}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                  isSelected ? 'bg-white/[0.08]' : 'hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isSelected ? 'text-[#00F0FF]' : 'text-zinc-400'}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{action.label}</p>
                    <p className="font-mono text-[10px] text-zinc-500">{action.group}</p>
                  </div>
                </div>
                <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  {action.shortcut}
                </span>
              </button>
            );
          })
        )}
      </div>
    </dialog>
  );
}
