import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

import { authStore } from '@/shared/helpers'

const baseURL = `${import.meta.env.VITE_API_URL ?? ''}`

export const client = axios.create({
  baseURL,
})

let onSessionExpired: (() => void) | null = null

export function setOnSessionExpired(cb: () => void) {
  onSessionExpired = cb
}

const expireSession = () => {
  authStore.setAccessToken(null)
  onSessionExpired?.()
}

client.interceptors.request.use((config) => {
  const accessToken = authStore.getAccessToken()
  if (accessToken) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

client.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const status = error.response?.status

    if (status === 401) {
      expireSession()
    }

    throw error
  },
)

export const get = <T = never, R = T>(
  url: string,
  config?: AxiosRequestConfig<T>,
) =>
  client.get<T, AxiosResponse<R>>(url, config).then((response) => response.data)

export const post = <T = never, R = T>(
  url: string,
  config?: AxiosRequestConfig<T>,
) =>
  client
    .post<T, AxiosResponse<R>>(url, config?.data, config)
    .then((response) => response.data)

export const patch = <T = never, R = T>(
  url: string,
  config?: AxiosRequestConfig<T>,
) =>
  client
    .patch<T, AxiosResponse<R>>(url, config?.data, config)
    .then((response) => response.data)

export const put = <T = never, R = T>(
  url: string,
  config?: AxiosRequestConfig<T>,
) =>
  client
    .put<T, AxiosResponse<R>>(url, config?.data, config)
    .then((response) => response.data)

export const del = <T = never, R = T>(
  url: string,
  config?: AxiosRequestConfig<T>,
) =>
  client
    .delete<T, AxiosResponse<R>>(url, { data: config?.data, ...config })
    .then((response) => response.data)
