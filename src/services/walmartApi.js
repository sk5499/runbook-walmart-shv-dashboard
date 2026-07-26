import axios from 'axios'
import { getAuthHeaders } from '../config/auth'

const WALMART_API_URL = 'https://wmt-freight-portal.vercel.app/api/sap/loads'

export async function fetchWalmartLoads() {
  const { data } = await axios.get(WALMART_API_URL, {
    headers: getAuthHeaders(),
    timeout: 30000,
  })

  return data
}
