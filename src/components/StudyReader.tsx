import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, List, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist/legacy/build/pdf.mjs';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = worker;

interface ReaderProps {
  url: string;
  title: string;
  chapters: { page: number; title: string }[];
  onClose: () => void;
}

// Keep the entire scroll range while only painting nearby pages on long audits.
const Sheet: React.FC<{ pdf: PDFDocumentProxy; number: number; ratio: number }> = ({ pdf, number, ratio }) => {
  const sheet = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    const node = sheet.current!;
    const observer = new IntersectionObserver(([entry]) => setNearby(entry.isIntersecting), {
      rootMargin: '650px 0px',
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearby) return;
    const node = sheet.current!;
    let cancelled = false;
    let task: RenderTask | undefined;
    let timer: number;
    let current: HTMLCanvasElement | undefined;
    let width = 0;
    async function paint() {
      const page = await pdf.getPage(number);
      if (cancelled) return;
      const base = page.getViewport({ scale: 1 });
      const pixels = Math.min(2800, Math.ceil(node.clientWidth * Math.max(1.5, window.devicePixelRatio)));
      const viewport = page.getViewport({ scale: pixels / base.width });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute('aria-hidden', 'true');
      task?.cancel();
      task = page.render({ canvas, viewport });
      await task.promise;
      if (cancelled) return;
      current?.remove();
      node.appendChild(canvas);
      current = canvas;
      setFailed(false);
      const content = await page.getTextContent();
      if (!cancelled) setText(content.items.map(item => 'str' in item ? item.str : '').join(' '));
    }
    const resize = new ResizeObserver(() => {
      if (node.clientWidth === width) return;
      width = node.clientWidth;
      clearTimeout(timer);
      timer = window.setTimeout(() => paint().catch(error => {
        if (!cancelled && error.name !== 'RenderingCancelledException') setFailed(true);
      }), 60);
    });
    resize.observe(node);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      resize.disconnect();
      task?.cancel();
      current?.remove();
    };
  }, [nearby, number, pdf]);

  return (
    <div ref={sheet} className="study-page" data-page={number} style={{ aspectRatio: ratio }}
      role="group" aria-label={'Page ' + number}>
      <span className="sr-only">{text}</span>
      <span className="sheet-status">{failed ? 'Page unavailable. Use the PDF link above.' : 'Page ' + number}</span>
    </div>
  );
}

export default function StudyReader({ url, title, chapters, onClose }: ReaderProps) {
  const [book, setBook] = useState<{ pdf: PDFDocumentProxy; ratio: number }>();
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const pages = useRef<HTMLDivElement>(null);
  const position = useRef<{ page: HTMLElement; fraction: number } | null>(null);

  useEffect(() => {
    const task = getDocument({ url, isEvalSupported: false, useSystemFonts: true });
    let disposed = false;
    task.promise.then(async pdf => {
      const first = await pdf.getPage(1);
      const { width, height } = first.getViewport({ scale: 1 });
      if (!disposed) setBook({ pdf, ratio: width / height });
    }).catch(() => { if (!disposed) setError(true); });
    return () => { disposed = true; void task.destroy(); };
  }, [url]);

  function jump(number: number) {
    if (!pages.current || !number) return;
    pages.current.scrollLeft = 0;
    pages.current.children[number - 1]?.scrollIntoView({ behavior: 'instant' });
  }

  useEffect(() => {
    if (!book) return;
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
  }, [book, zoom]);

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

  if (error) return <p role="alert">The reader couldn’t open this study. Download the full PDF above.</p>;
  if (!book) return <p role="status">Opening {title}…</p>;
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
        <span aria-live="polite">{currentPage} / {book.pdf.numPages}</span>
        <button type="button" aria-label="Next page" onClick={() => jump(currentPage + 1)} disabled={currentPage === book.pdf.numPages}><ChevronRight /></button>
        <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => zoomTo(zoom - 0.5)}><ZoomOut /></button>
        <span className="zoom-level" aria-live="polite">{zoom * 100}%</span>
        <button type="button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => zoomTo(zoom + 0.5)}><ZoomIn /></button>
        <button type="button" onClick={onClose} aria-label="Close case study"><X /></button>
      </div>
      <div className="study-scroll" ref={pages} tabIndex={0} aria-label="Case study pages" role="group"
        style={{ '--sheet-width': (zoom * 100) + '%' } as React.CSSProperties}>
        {Array.from({ length: book.pdf.numPages }, (_, i) =>
          <Sheet key={i} pdf={book.pdf} number={i + 1} ratio={book.ratio} />
        )}
      </div>
      <button type="button" className="text-link" onClick={onClose}>Back to case studies ↑</button>
    </div>
  );
}
