'use client';

import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { RESUME_PDF } from '@/lib/useUI';

export default function ResumeToolbar() {
  return (
    <div className="resume-toolbar">
      <Link href="/" className="resume-btn resume-btn-ghost">
        <ArrowLeft size={15} /> <span>Back to site</span>
      </Link>
      <div className="flex items-center gap-2">
        <button onClick={() => window.print()} className="resume-btn resume-btn-ghost" aria-label="Print resume">
          <Printer size={15} /> <span className="hidden sm:inline">Print</span>
        </button>
        <a href={RESUME_PDF} download className="resume-btn resume-btn-primary">
          <Download size={15} /> Download PDF
        </a>
      </div>
    </div>
  );
}
