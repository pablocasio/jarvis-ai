import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function getStatus() {
  const res = await axios.get(`${API_URL}/api/status`)
  return res.data
}

export async function getSystemInfo() {
  const res = await axios.get(`${API_URL}/api/system`)
  return res.data
}

export async function sendCommand(text) {
  const res = await axios.post(`${API_URL}/api/command`, { text })
  return res.data
}
