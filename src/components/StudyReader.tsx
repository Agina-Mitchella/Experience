import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, List, X, ZoomIn, ZoomOut } from 'lucide-react';
import type studies from '../data/campaigns.json';

interface ReaderProps {
  study: typeof studies[number];
  onClose: () => void;
}

export default function StudyReader({ study, onClose }: ReaderProps) {
  const { brand: title, chapters, pages: count, ratio } = study;
  const folder = '/reader-pages/' + study.id + '/';
  const [text, setText] = useState<string[]>([]);
  const [failed, setFailed] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const pages = useRef<HTMLDivElement>(null);
  const position = useRef<{ page: HTMLElement; fraction: number } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(folder + 'text.json', { signal: controller.signal, priority: 'low' })
      .then(response => response.ok ? response.json() : [])
      .then(lines => { if (!controller.signal.aborted) setText(lines); })
      .catch(() => { /* The page images and PDF are available independently. */ });
    return () => controller.abort();
  }, [folder]);

  function jump(number: number) {
    if (!pages.current || !number) return;
    pages.current.scrollLeft = 0;
    pages.current.children[number - 1]?.scrollIntoView({ behavior: 'instant' });
  }

  useEffect(() => {
    function trackPage() {
      const list = pages.current;
      if (!list || list.childElementCount < 2) return;
      const top = list.getBoundingClientRect().top;
      if (top > window.innerHeight || list.getBoundingClientRect().bottom < 0) return;
      const step = list.children[1].getBoundingClientRect().top - list.children[0].getBoundingClientRect().top;
      if (step > 0) setCurrentPage(Math.min(list.childElementCount, 1 + Math.max(0, Math.floor((155 - top) / step))));
    }
    trackPage();
    window.addEventListener('scroll', trackPage, { passive: true });
    window.addEventListener('resize', trackPage);
    return () => {
      window.removeEventListener('scroll', trackPage);
      window.removeEventListener('resize', trackPage);
    };
  }, [zoom]);

  function zoomTo(value: number) {
    const page = Array.from(pages.current!.children as HTMLCollectionOf<HTMLElement>)
      .find(node => node.getBoundingClientRect().bottom > 150);
    if (page) {
      const rect = page.getBoundingClientRect();
      position.current = { page, fraction: (150 - rect.top) / rect.height };
    }
    setZoom(value);
  }

  useLayoutEffect(() => {
    if (!position.current) return;
    const { page, fraction } = position.current;
    const rect = page.getBoundingClientRect();
    window.scrollBy({ top: rect.top + rect.height * fraction - 150, behavior: 'instant' });
    position.current = null;
  }, [zoom]);

  return (
    <div className="study-reader" role="region" aria-label={title + ' case study'}>
      <div className="reader-controls">
        <label className="reader-index">
          <List size={19} aria-hidden="true" />
          <select aria-label="Jump to section" value="" onChange={event => jump(Number(event.currentTarget.value))}>
            <option value="" disabled>Jump to section</option>
            {chapters.map(chapter =>
              <option key={chapter.page} value={chapter.page}>{chapter.page} · {chapter.title}</option>
            )}
          </select>
        </label>
        <button type="button" aria-label="Previous page" onClick={() => jump(currentPage - 1)} disabled={currentPage === 1}><ChevronLeft /></button>
        <span aria-live="polite">{currentPage} / {count}</span>
        <button type="button" aria-label="Next page" onClick={() => jump(currentPage + 1)} disabled={currentPage === count}><ChevronRight /></button>
        <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => zoomTo(zoom - 0.5)}><ZoomOut /></button>
        <span className="zoom-level" aria-live="polite">{zoom * 100}%</span>
        <button type="button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => zoomTo(zoom + 0.5)}><ZoomIn /></button>
        <button type="button" onClick={onClose} aria-label="Close case study"><X /></button>
      </div>
      <div className="study-scroll" ref={pages} tabIndex={0} aria-label="Case study pages" role="group"
        style={{ '--sheet-width': (zoom * 100) + '%' } as React.CSSProperties}>
        {Array.from({ length: count }, (_, i) => {
          const number = i + 1;
          const src = folder + number;
          return (
            <div className="study-page" data-page={number} key={number} style={{ aspectRatio: ratio }}
              role="group" aria-label={'Page ' + number}>
              <span className="sr-only">{text[i]}</span>
              <span className="sheet-status" aria-hidden="true">
                {failed.includes(number) ? 'Page unavailable. Use the PDF link above.' : 'Page ' + number}
              </span>
              <picture>
                {zoom === 1 && <source media="(max-width: 760px)" srcSet={src + '.webp'} />}
                <img alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
                  fetchPriority={i === 0 ? 'high' : 'auto'} src={src + '-large.webp'}
                  onError={() => setFailed(current => [...current, number])} />
              </picture>
            </div>
          );
        })}
      </div>
      <button type="button" className="text-link" onClick={onClose}>Back to case studies ↑</button>
    </div>
  );
}
