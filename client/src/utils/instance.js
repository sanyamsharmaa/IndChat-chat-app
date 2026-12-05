import axios from 'axios'

const instance = axios.create({
  // baseURL: 'http://localhost:8000',
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  //   timeout: 1000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
})

export default instance