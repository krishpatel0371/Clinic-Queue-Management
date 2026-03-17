import axios from 'axios'
import { loadSession } from './session.js'

export const api = axios.create({
  baseURL: 'https://cmsback.sampaarsh.cloud',
})

api.interceptors.request.use((config) => {
  const s = loadSession()
  if (s?.token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${s.token}`
  }
  return config
})

