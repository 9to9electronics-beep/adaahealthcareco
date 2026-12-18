export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-700 shadow-lg shadow-emerald-900/20">
        <svg viewBox="0 0 24 24" className="size-6 text-white" fill="none" aria-hidden>
          <path
            d="M12 4v16M4 12h16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          ADAA
        </span>
        <span className="text-[11px] font-medium tracking-[0.18em] text-teal-600 uppercase dark:text-teal-400">
          Healthcare Co.
        </span>
      </span>
    </span>
  );
}
