export default function ActionButtons({
  onFetch,
  onSanitizePush,
  loadingFetch,
  loadingPush,
  disabledPush,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onFetch}
        disabled={loadingFetch}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loadingFetch ? 'Fetching...' : 'Fetch Loads'}
      </button>
      <button
        type="button"
        onClick={onSanitizePush}
        disabled={disabledPush || loadingPush}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {loadingPush ? 'Pushing...' : 'Sanitize & Push'}
      </button>
    </div>
  )
}
