'use client';

import { useMemo, useState } from 'react';
import { SearchIcon, XIcon, PlusIcon } from '@/components/icons';

export interface Faq {
  q: string;
  a: string;
  cat: string;
}

const CATS = ['All', 'Orders & Delivery', 'Payments', 'Replacements', 'Vendors', 'Events & Bulk', 'Account'];

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [openKey, setOpenKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => {
      const catOk = cat === 'All' || f.cat === cat;
      const qOk = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [faqs, query, cat]);

  const toggle = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div>
      {/* search */}
      <div className="relative mx-auto max-w-xl">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a question… e.g. advance, refund, vendor"
          aria-label="Search FAQs"
          className="h-14 w-full rounded-2xl border-2 border-line bg-surface pl-11 pr-12 text-sm font-semibold shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-chip text-muted transition hover:text-primary"
          >
            <XIcon className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* category chips */}
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCat(c);
              setOpenKey(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-black transition ${
              cat === c
                ? 'bg-primary text-white shadow-md shadow-green-700/30'
                : 'border-2 border-line bg-surface text-muted hover:border-primary hover:text-primary'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* list — only one open at a time */}
      <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4">
        {filtered.length ? (
          filtered.map((f, i) => {
            const key = f.q;
            const open = openKey === key;
            return (
              <div
                key={key}
                className={`overflow-hidden rounded-2xl border bg-surface shadow-sm transition-all duration-300 ${
                  open ? 'border-primary/60 ring-2 ring-primary/15' : 'border-line hover:border-primary/40'
                }`}
                style={{ animation: 'fadeUp .45s ease both', animationDelay: `${Math.min(i * 50, 400)}ms` }}
              >
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-4 text-left text-sm font-black text-ink sm:text-base"
                >
                  <span className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black transition ${
                        open ? 'bg-primary text-white' : 'bg-chip text-primary'
                      }`}
                    >
                      {i + 1}
                    </span>
                    {f.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      open ? 'rotate-45 bg-primary text-white' : 'bg-chip text-primary'
                    }`}
                  >
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </button>
                {/* smooth expand */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-line px-5 py-4 pl-14">
                      <p className="text-sm leading-7 text-muted">{f.a}</p>
                      <span className="mt-3 inline-block rounded-full bg-chip px-3 py-1 text-[11px] font-black uppercase tracking-wider text-primary">
                        {f.cat}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-3xl border border-line bg-surface px-8 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-chip text-primary">
              <SearchIcon className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-black text-ink">No matching questions</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
              Try different keywords, clear the filter, or ask us directly — we reply fast.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCat('All');
                  setOpenKey(null);
                }}
                className="btn-primary"
              >
                Reset filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
