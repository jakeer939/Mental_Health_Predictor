import axios from 'axios'

const configuredBase = import.meta.env.VITE_API_BASE_URL?.trim()

// In development the Vite proxy forwards /api/* to FastAPI, avoiding CORS and
// keeping the existing backend unchanged. Set VITE_API_BASE_URL to call a
// different origin directly.
export const API_BASE_URL = configuredBase
  ? configuredBase.replace(/\/+$/, '')
  : '/api'

// A production build without VITE_API_BASE_URL would call /api/predict on the
// static host, which has no proxy. Warn instead of failing silently.
if (import.meta.env.PROD && API_BASE_URL === '/api') {
  console.warn(
    '[MindMetric] VITE_API_BASE_URL is not set. Requests will go to /api/predict on this origin. ' +
      'Set VITE_API_BASE_URL to your backend origin and rebuild, or configure a /api rewrite.',
  )
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * POST /predict on the existing FastAPI backend.
 * Request and response shapes are untouched: the body matches StudentData and
 * the response is PredictionResponse.
 */
export async function predictMentalHealth(payload) {
  const { data } = await apiClient.post('/predict', payload)
  return data
}

function formatValidationDetail(detail) {
  if (!Array.isArray(detail)) return null

  return detail
    .map((item) => {
      const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : null
      const message = item.msg || 'Invalid value'
      return field ? `${field}: ${message}` : message
    })
    .join(' · ')
}

export function getApiErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. The backend may still be starting up — please try again.'
    }

    if (!error.response) {
      return 'Could not reach the prediction service. Check your connection, then try again.'
    }

    const { status, data } = error.response
    const detail = data?.detail

    if (typeof detail === 'string' && detail.trim()) {
      return detail
    }

    const validationMessage = formatValidationDetail(detail)
    if (validationMessage) {
      return `The backend rejected these inputs — ${validationMessage}`
    }

    if (status === 404) {
      return 'The prediction endpoint was not found. Check that the backend is running the existing main.py.'
    }

    if (status >= 500) {
      return 'The prediction service ran into a server error. Please try again in a moment.'
    }

    return `The prediction request failed (HTTP ${status}). Please review your inputs and try again.`
  }

  return 'Something unexpected happened while requesting a prediction. Please try again.'
}
