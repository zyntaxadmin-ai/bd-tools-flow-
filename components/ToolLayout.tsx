"use client";
import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import ToolCard from "./ToolCard";
import AdSlot from "./AdSlot";
import { AdSides, AdRow } from "./AdSlots";
import SourceNote from "./SourceNote";
import { tools } from "@/data/tools";
import { LIVE_SLUGS } from "@/lib/live";
import { preferredRelated } from "@/lib/relatedTools";
import type { TOOL_EN } from "@/lib/toolContentEn";
import type { TOOL_ARTICLES } from "@/lib/toolArticles";
import { CAT_I18N } from "@/lib/i18nData";
import { useLang, useUI } from "@/lib/lang";

// A table column is "numeric" when every body cell is only digits (Bangla or English), separators, signs or %.
const NUM_CELL = /^[\d\u09E6-\u09EF,.\s%+\-\u2212()]+$/;
const numericCols = (rows: string[][], cols: number) =>
  Array.from({ length: cols }, (_, c) => c > 0 && rows.length > 0 && rows.every((r) => NUM_CELL.test((r[c] ?? "").trim())));

interface ToolLayoutProps {
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  slug: string;
  children: React.ReactNode;
  howToSteps: string[];
  faqs: { q: string; a: string }[];
  // Only this tool's English text and article are passed in (not every tool's), to keep the page JS small.
  enContent?: (typeof TOOL_EN)[string];
  articles?: (typeof TOOL_ARTICLES)[string];
}

export default function ToolLayout({ title, description, category, categorySlug, slug, children, howToSteps, faqs, enContent, articles }: ToolLayoutProps) {
  const { lang } = useLang();
  const ui = useUI();
  const en = lang === "en" ? enContent : undefined;
  const t = en ? en.title : title;
  const d = en ? en.desc : description;
  const steps = en ? en.howTo : howToSteps;
  const questions = en ? en.faqs : faqs;
  const article = articles?.[lang === "en" ? "en" : "bn"];
  const catLabel = CAT_I18N[categorySlug]?.[lang].name ?? category;

  const isLive = (x: (typeof tools)[number]) => LIVE_SLUGS.includes(x.slug.replace("/tool/", ""));
  const preferred = preferredRelated(slug)
    .map((s) => tools.find((x) => x.slug === `/tool/${s}`))
    .filter((x): x is (typeof tools)[number] => !!x && isLive(x));
  const sameCategory = tools.filter((x) => x.category === category && x.slug !== slug && isLive(x) && !preferred.includes(x));
  const related = [...preferred, ...sameCategory].slice(0, 4);

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-6">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <li className="shrink-0">
            <Link href="/" aria-label={ui.home} className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:text-indigo-600">
              <Home className="w-4 h-4" />
            </Link>
          </li>
          <li aria-hidden="true" className="shrink-0 text-slate-400">/</li>
          <li className="shrink-0">
            <Link href={`/category/${categorySlug}`} className="inline-flex items-center h-8 px-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:text-indigo-600">{catLabel}</Link>
          </li>
          <li aria-hidden="true" className="shrink-0 text-slate-400">/</li>
          <li aria-current="page" className="min-w-0 truncate font-medium text-slate-900 dark:text-white">{t}</li>
        </ol>
      </nav>

      <div className="text-center mb-6">
        <h1 className="text-[28px] md:text-[36px] font-bold tracking-tight text-slate-900 dark:text-white">{t}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-[15px] leading-relaxed">{d}</p>
      </div>

      <AdSides variant="narrow" />
      <AdSlot label="Advertisement" />

      <div className="tool-box mt-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-4 sm:p-6 md:p-8">{children}</div>

      <SourceNote slug={slug.replace("/tool/", "")} />

      <div className="mt-6"><AdSlot label="Advertisement" /><AdRow sizes={["300x250"]} className="mt-4" /></div>

      {article && (
        <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
          {article.length >= 5 && (
            <details className="mb-7 rounded-xl border border-slate-200 dark:border-slate-800 group">
              <summary className="cursor-pointer list-none px-4 min-h-[44px] flex items-center justify-between text-sm font-medium text-slate-900 dark:text-white">
                {lang === "en" ? `On this page (${article.length} sections)` : `এই পেজে (${article.length}টি অংশ)`}
                <ChevronRight className="w-4 h-4 text-slate-500 group-open:rotate-90 transition-transform" />
              </summary>
              <nav aria-label={lang === "en" ? "On this page" : "এই পেজে"} className="px-4 pb-3 flex flex-col">
                {article.map((sec, i) => (
                  <a key={sec.h} href={`#sec-${i}`} className="py-2 min-h-[40px] text-[13px] text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 border-t border-slate-100 dark:border-slate-800 first:border-t-0">{sec.h}</a>
                ))}
              </nav>
            </details>
          )}
          <div className="divide-y divide-slate-100 dark:divide-slate-800 [&>*]:py-7 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
          {article.map((sec, i) => (
            <Fragment key={sec.h}>
            <section id={`sec-${i}`} className="scroll-mt-20">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight text-slate-900 dark:text-white mb-3">{sec.h}</h2>
              <div className="space-y-3 text-[15px] text-slate-600 dark:text-slate-400 leading-7">
                {sec.p.map((para, j) => <p key={j} className="max-w-[68ch]">{para}</p>)}
                {sec.table && (() => {
                  const num = numericCols(sec.table.rows, sec.table.head.length);
                  return (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left text-sm">
                        <thead className="text-slate-900 dark:text-white">
                          <tr>{sec.table.head.map((h, c) => <th key={`${h}-${c}`} scope="col" className={`px-3 py-2.5 font-semibold bg-slate-50 dark:bg-slate-800 ${num[c] ? "text-right" : ""} ${c === 0 ? "sticky left-0 z-[1] min-w-[7rem]" : "whitespace-nowrap"}`}>{h}</th>)}</tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {sec.table.rows.map((row, r) => (
                            <tr key={r}>{row.map((cell, c) => (
                              c === 0
                                ? <th key={c} scope="row" className="px-3 py-2.5 align-top text-left font-medium text-slate-900 dark:text-slate-200 sticky left-0 z-[1] bg-white dark:bg-slate-900 min-w-[7rem]">{cell}</th>
                                : <td key={c} className={`px-3 py-2.5 align-top ${num[c] ? "text-right tabular-nums whitespace-nowrap" : ""}`}>{cell}</td>
                            ))}</tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                })()}
                {sec.list && (
                  <ul className="list-disc pl-5 space-y-1.5 marker:text-indigo-400 max-w-[68ch]">
                    {sec.list.map((li, j) => <li key={j}>{li}</li>)}
                  </ul>
                )}
              </div>
            </section>
            <div className="!py-3"><AdRow /></div>
            </Fragment>
          ))}
          </div>
        </div>
      )}

      <AdRow className="mt-6" />
      <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg md:text-xl font-semibold tracking-tight text-slate-900 dark:text-white mb-4">{ui.howTo(t)}</h2>
        <ol className="space-y-3">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-7 text-slate-600 dark:text-slate-400">
              <span className="w-7 h-7 mt-0.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <AdRow className="mt-6" />
      <div className="mt-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg md:text-xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">{ui.faq}</h2>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {questions.map((f, i) => (
            <Fragment key={i}>
            <details className="group">
              <summary className="flex justify-between items-center gap-4 cursor-pointer list-none min-h-[48px] py-3 text-[15px] font-medium text-slate-900 dark:text-white">
                <span>{f.q}</span>
                <ChevronRight className="w-4 h-4 shrink-0 text-slate-500 group-open:rotate-90 transition-transform" />
              </summary>
              <p className="pb-4 -mt-1 max-w-[68ch] text-[15px] text-slate-600 dark:text-slate-400 leading-7">{f.a}</p>
            </details>
            <div className="py-2"><AdRow /></div>
            </Fragment>
          ))}
        </div>
      </div>

      <AdRow className="mt-6" />
      {related.length > 0 && (
        <div className="mt-8">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-4">{ui.related}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((x) => (
              <ToolCard key={x.id} name={x.name} slug={x.slug} description={x.description} iconName={x.icon} />
            ))}
          </div>
        </div>
      )}
      <AdRow className="mt-8" />
    </div>
  );
}
