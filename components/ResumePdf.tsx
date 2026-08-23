"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { profile } from "@/lib/data";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function ResumePdf() {
  const [pageCount, setPageCount] = useState<number>();

  return (
    <section id="resume" className="relative z-10 border-t border-line px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="border border-line bg-surface shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-5 border-b border-line bg-surface2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-amber">cat /documents/resume.pdf</p>
              <h1 className="mt-2 font-mono text-xl font-bold text-ink sm:text-2xl">resume</h1>
            </div>
            <a
              href={profile.resumeUrl}
              download="Santhosh-Resume.pdf"
              className="w-fit rounded-full border border-amber px-4 py-2 font-mono text-xs font-medium text-amber transition-colors hover:bg-amber hover:text-bg"
            >
              download pdf ↓
            </a>
          </div>

          <div className="card-grain min-h-[600px] bg-bg p-3 sm:p-8">
            <Document
              file={profile.resumeUrl}
              loading={<p className="py-24 text-center font-mono text-sm text-muted">loading resume…</p>}
              error={
                <p className="py-24 text-center font-mono text-sm text-muted">
                  The resume could not be loaded. <a href={profile.resumeUrl} className="text-amber underline">Download the PDF instead.</a>
                </p>
              }
              onLoadSuccess={({ numPages }) => setPageCount(numPages)}
            >
              <div className="space-y-6">
                {Array.from({ length: pageCount ?? 0 }, (_, index) => (
                  <div key={index} className="mx-auto w-fit max-w-full overflow-hidden bg-white shadow-2xl shadow-black/40">
                    <Page
                      pageNumber={index + 1}
                      width={900}
                      renderAnnotationLayer={false}
                      renderTextLayer={false}
                      className="max-w-full [&_canvas]:!h-auto [&_canvas]:max-w-full"
                    />
                  </div>
                ))}
              </div>
            </Document>
          </div>
        </div>
      </div>
    </section>
  );
}
