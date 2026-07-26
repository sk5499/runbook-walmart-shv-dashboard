export default function PushResults({ results, error }) {
  if (error) {
    return (
      <section className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
        <h2 className="mb-2 font-semibold">Push Results</h2>
        <p>{error}</p>
      </section>
    )
  }

  if (!results) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 text-slate-500 shadow-sm">
        <h2 className="mb-2 font-semibold text-slate-800">Push Results</h2>
        <p>Results will appear here after you sanitize and push.</p>
      </section>
    )
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 font-semibold text-slate-800">Push Results</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-emerald-50 p-4">
          <p className="text-xs uppercase text-emerald-700">Success</p>
          <p className="text-2xl font-bold text-emerald-800">{results.successCount ?? 0}</p>
        </div>
        <div className="rounded-lg bg-amber-50 p-4">
          <p className="text-xs uppercase text-amber-700">Skipped</p>
          <p className="text-2xl font-bold text-amber-800">{results.skippedCount ?? 0}</p>
        </div>
        <div className="rounded-lg bg-red-50 p-4">
          <p className="text-xs uppercase text-red-700">Failed</p>
          <p className="text-2xl font-bold text-red-800">{results.failedCount ?? 0}</p>
        </div>
      </div>
      {results.details?.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm">
          {results.details.map((item) => (
            <li key={item.loadId} className="rounded border border-slate-100 bg-slate-50 px-3 py-2">
              <span className="font-medium">{item.loadId}</span> — {item.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
