import OptimizedImage from './OptimizedImage';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useDialogFocus } from '../hooks/useDialogFocus';

type Item = { src: string; label: string };

export default function GalleryGrid({ items, className = '' }: { items: readonly Item[]; className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, items.length]);

  useDialogFocus({
    open: isOpen,
    containerRef: lightboxRef,
    initialFocusRef: closeRef,
    onClose: () => setActive(null),
  });

  return (
    <>
      <div className={`${className}`}>
        {items.map((item, i) => (
          <button
            type="button"
            className="gallery-item"
            key={`${item.src}-${i}`}
            onClick={() => setActive(i)}
            aria-label={`View image: ${item.label}`}
          >
            <OptimizedImage src={item.src} alt={item.label} loading="lazy" />
            <span className="gallery-item__caption">{item.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            ref={lightboxRef}
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox__bar">
              <span className="eyebrow">Gallery · {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
              <button ref={closeRef} type="button" onClick={() => setActive(null)} aria-label="Close image viewer">
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="lightbox__stage">
              <OptimizedImage src={items[active].src} alt={items[active].label} loading="eager" />
            </div>
            <div className="lightbox__caption">
              <span>{items[active].label}</span>
              <span style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" onClick={() => setActive((active - 1 + items.length) % items.length)} aria-label="Previous image">
                  <ArrowLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setActive((active + 1) % items.length)} aria-label="Next image">
                  <ArrowRight aria-hidden="true" />
                </button>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
