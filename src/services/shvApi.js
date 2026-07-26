import axios from 'axios'
import { getAuthHeaders } from '../config/auth'

const SHV_API_URL = 'https://shv-logistics-tms.vercel.app/api/sor/loads'

export async function pushLoad(load) {
  const response = await axios.post(
    SHV_API_URL,
    { load },
    {
      headers: getAuthHeaders(),
      timeout: 30000,
      validateStatus: () => true,
    },
  )

  return response
}

export async function pushLoadsSequentially(loads) {
  const results = []

  for (const load of loads) {
    const payload = { load }

    try {
      const response = await pushLoad(load)

      const accepted = response.data?.accepted ?? []
      const rejected = response.data?.rejected ?? []
      const isSuccess =
        response.status === 200 && accepted.includes(load.load_number)

      results.push({
        loadNumber: load.load_number,
        apiStatus: response.status,
        success: isSuccess,
        responseBody: response.data,
        payload,
        errors: rejected.find((r) => r.load_number === load.load_number)?.errors ?? [],
      })
    } catch (error) {
      results.push({
        loadNumber: load.load_number,
        apiStatus: error.response?.status ?? 'Network Error',
        success: false,
        responseBody: error.response?.data ?? { message: error.message },
        payload,
        errors: [error.message],
      })
    }
  }

  return results
}
