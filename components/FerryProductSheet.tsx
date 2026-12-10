import { asset } from '@/data/assets';

// The one-page Ferry brochure, offered as a download on the Ferry page.
// The PDF lives in public/downloads; swap the file to update it.
export const productSheet = {
  href: asset('/downloads/ferry-by-ryx-ai-product-sheet.pdf'),
  preview: asset('/downloads/ferry-product-sheet-preview.jpg'),
  fileName: 'Ferry-by-RYX-AI-product-sheet.pdf',
  meta: 'PDF · 1 page, A4 · 240 KB',
};

export function DownloadIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 3v10m0 0 4-4m-4 4-4-4M4 16h12" />
    </svg>
  );
}

export default function FerryProductSheet() {
  return (
    <section id="product-sheet" className="scroll-mt-20 bg-card">
      <div className="container-content grid items-center gap-12 py-24 sm:py-32 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-2">Product sheet</p>
          <h2 className="headline mt-3 max-w-[560px] text-[40px] sm:text-[56px]">Ferry on one page</h2>
          <p className="lede mt-5 max-w-[500px] text-ink-2">
            What Ferry does, two example conversations and every feature, on a single A4 page. Share it with your team or print it for a meeting.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={productSheet.href}
              download={productSheet.fileName}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-2.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-signal-deep active:scale-[0.98]"
            >
              <DownloadIcon />
              Download the product sheet
            </a>
            <a
              href={productSheet.href}
              target="_blank"
              rel="noopener"
              className="text-[15px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Open in browser
            </a>
          </div>
          <p className="mt-4 text-sm text-ink-2">{productSheet.meta}</p>
        </div>
        <a
          href={productSheet.href}
          target="_blank"
          rel="noopener"
          aria-label="Open the Ferry product sheet (PDF)"
          className="group mx-auto block w-full max-w-[420px] lg:mr-0"
        >
          <img
            src={productSheet.preview}
            alt="Preview of the Ferry by RYX AI product sheet"
            width={720}
            height={1018}
            loading="lazy"
            className="w-full rounded-md bg-white shadow-[0_1px_2px_rgba(5,8,30,0.08),0_30px_70px_-30px_rgba(5,8,30,0.45)] ring-1 ring-ink/10 transition-transform duration-300 group-hover:-translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
