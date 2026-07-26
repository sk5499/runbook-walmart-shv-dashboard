import { useState } from 'react'
import Header from './components/Header'
import ActionButtons from './components/ActionButtons'
import TendersTable from './components/TendersTable'
import PushResults from './components/PushResults'
import { fetchWalmartLoads } from './services/walmartApi'
import { pushLoadsSequentially } from './services/shvApi'
import { sanitizeTenders } from './utils/sanitize'

export default function App() {
  const [tenders, setTenders] = useState([])
  const [pushResults, setPushResults] = useState(null)
  const [fetchError, setFetchError] = useState(null)
  const [pushError, setPushError] = useState(null)
  const [loadingFetch, setLoadingFetch] = useState(false)
  const [loadingPush, setLoadingPush] = useState(false)

  async function handleFetch() {
    setLoadingFetch(true)
    setFetchError(null)
    setPushResults(null)
    setPushError(null)

    try {
      const data = await fetchWalmartLoads()
      setTenders(data.loads ?? [])
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.statusText ||
        error.message ||
        'Failed to fetch loads from Walmart API'
      setFetchError(message)
      setTenders([])
    } finally {
      setLoadingFetch(false)
    }
  }

  async function handleSanitizePush() {
    setLoadingPush(true)
    setPushError(null)

    try {
      const sanitized = sanitizeTenders(tenders)
      const results = await pushLoadsSequentially(sanitized)

const formattedResults = {
  successCount: results.filter(r => r.success).length,
  failedCount: results.filter(r => !r.success).length,
  skippedCount: 0,
  details: results.map(r => ({
    loadId: r.loadNumber,
    message: r.success
      ? "Accepted"
      : (r.errors?.join(", ") || "Failed")
  }))
}

setPushResults(formattedResults)
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to push loads to SHV API'
      setPushError(message)
    } finally {
      setLoadingPush(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <ActionButtons
          onFetch={handleFetch}
          onSanitizePush={handleSanitizePush}
          loadingFetch={loadingFetch}
          loadingPush={loadingPush}
          disabledPush={!tenders.length}
        />
        <TendersTable tenders={tenders} loading={loadingFetch} error={fetchError} />
        <PushResults results={pushResults} error={pushError} loading={loadingPush} />
      </main>
    </div>
  )
}
