export default function TendersTable({ tenders, loading, error }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
        Fetching loads from Walmart Freight Tender API…
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 shadow-sm">
        <h2 className="mb-1 font-semibold">Fetch Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!tenders.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        No tenders loaded. Click <strong>Fetch Loads</strong> to begin.
      </div>
    )
  }

  const columns = [
    { key: 'load_no', label: 'Load No' },
    { key: 'tender_id', label: 'Tender ID' },
    { key: 'frt_ord_no', label: 'Freight Order' },
    { key: 'shipper_nm', label: 'Shipper' },
    { key: 'origin', label: 'Origin' },
    { key: 'destination', label: 'Destination' },
    { key: 'shp_dt', label: 'Ship Date' },
    { key: 'del_dt', label: 'Delivery Date' },
    { key: 'wgt', label: 'Weight' },
    { key: 'mode', label: 'Mode' },
    { key: 'dist_mi', label: 'Miles' },
  ]

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-600">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tenders.map((tender) => (
            <tr key={tender.load_no || tender.tender_id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-4 py-3 font-medium">{tender.load_no}</td>
              <td className="whitespace-nowrap px-4 py-3">{tender.tender_id}</td>
              <td className="whitespace-nowrap px-4 py-3">{tender.frt_ord_no}</td>
              <td className="px-4 py-3">{tender.shipper_nm}</td>
              <td className="whitespace-nowrap px-4 py-3">
                {tender.orig_city}, {tender.orig_st}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                {tender.dest_city}, {tender.dest_st}
              </td>
              <td className="whitespace-nowrap px-4 py-3">{tender.shp_dt}</td>
              <td className="whitespace-nowrap px-4 py-3">{tender.del_dt}</td>
              <td className="whitespace-nowrap px-4 py-3">{tender.wgt ?? '—'}</td>
              <td className="whitespace-nowrap px-4 py-3">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                  {tender.mode}
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3">{tender.dist_mi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
