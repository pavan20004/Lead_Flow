import React from 'react';

export default function Footer() {
  return (
    <footer className="py-4 px-6 text-center text-sm font-medium text-slate-400 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
      <span>digitalheroesco.com</span>
      <span className="hidden sm:inline text-slate-600">•</span>
      <span className="text-slate-400">Built for Digital Heroes Training Task</span>
    </footer>
  );
}
