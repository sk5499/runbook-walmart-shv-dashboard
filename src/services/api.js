import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 30000,
})

export async function fetchWalmartTenders() {
  const { data } = await api.get('/tenders')
  return data
}

export async function sanitizeAndPushTenders(tenders) {
  const { data } = await api.post('/tenders/push', { tenders })
  return data
}

export default api
