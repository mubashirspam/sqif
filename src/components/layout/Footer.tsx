export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-slate-900">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-xs text-white shadow-brand">
              S
            </div>
            SQIF
          </div>
          
          <p className="text-sm font-medium text-slate-500">© 2026 SQIF. All rights reserved.</p>
          
          <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer navigation">
            <a
              href="#"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              Cookie Policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
