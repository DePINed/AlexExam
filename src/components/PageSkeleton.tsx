/** Placeholder shown for an instant while a chapter or lesson streams in; shaped like the real page to avoid layout shift. */
export default function PageSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="h-4 w-56 rounded bg-zinc-100" />
      <div className="mt-6 h-9 w-3/4 rounded bg-zinc-200" />
      <div className="mt-6 space-y-3">
        {[100, 96, 92, 98, 70].map((w, i) => <div key={i} className="h-4 rounded bg-zinc-100" style={{ width: `${w}%` }} />)}
      </div>
      <div className="mt-8 h-40 rounded-xl bg-zinc-50" />
    </div>
  );
}
