"use client";

import dynamic from "next/dynamic";

const ResumePdf = dynamic(() => import("./ResumePdf"), {
  ssr: false,
  loading: () => <p className="py-24 text-center font-mono text-sm text-muted">loading resume…</p>,
});

export default function Resume() {
  return <ResumePdf />;
}
