import type { ApiResponse, ApiError, ITokensResponse } from '@/models/Api'

export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiUrl

  const accessToken = ref<string | null>(localStorage.getItem('access_token') ?? null)

  const isRefreshing = ref(false)
  let refreshQueue: (() => void)[] = []

  const processQueue = () => {
    refreshQueue.forEach((cb) => cb())
    refreshQueue = []
  }

  const request = async <T>(
    url: string,
    options: {
      method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
      body?: any
      params?: Record<string, any>
      headers?: Record<string, string>
    } = {}
  ): Promise<ApiResponse<T>> => {
    try {
      const res = await $fetch<ApiResponse<T>>(url, {
        baseURL,
        method: options.method || 'GET',
        body: options.body,
        query: options.params,
        headers: {
          'Content-Type': 'application/json',
          ...(localStorage.getItem('access_token') ? { Authorization: `Bearer ${localStorage.getItem('access_token')}` } : {}),
          ...options.headers
        },
        credentials: 'include'
      })

      return res
    } catch (error: any) {
      const apiError: ApiError = {
        message: error?.data?.message || 'Something went wrong',
        code: error?.status || 500
      }

      if (apiError.code === 401) {
        return handle401<T>(url, options)
      }

      throw apiError
    }
  }

  const handle401 = async <T>(url: string, options: any): Promise<ApiResponse<T>> => {
    if (!isRefreshing.value) {
      isRefreshing.value = true
      try {
        const newToken = await handleRefreshToken()
        setAccessToken(newToken)
        processQueue()
      } catch (err) {
        clearAccessToken()
        navigateTo('/login')
        throw err
      } finally {
        isRefreshing.value = false
      }
    }
    return new Promise((resolve) => {
      refreshQueue.push(async () => {
        const res = await request<T>(url, options)
        resolve(res)
      })
    })
  }

  const handleRefreshToken = async (): Promise<string> => {
    try {
      const res = await $fetch<ApiResponse<ITokensResponse>>(`${baseURL}/auth/refresh-tokens`, {
        baseURL,
        method: 'POST',
        credentials: 'include' // cookie auto sent (refresh token)
      })

      return res.data.tokens.access.token
    } catch (err) {
      // logout (server clear cookie)
      await $fetch(`${baseURL}/auth/logout`, {
        baseURL,
        method: 'POST',
        credentials: 'include'
      })

      clearAccessToken()
      throw err
    }
  }

  const setAccessToken = (token: string) => {
    accessToken.value = token
    localStorage.setItem('access_token', token)

  }

  const clearAccessToken = () => {
    accessToken.value = null
    localStorage.removeItem('access_token')

    refreshQueue = []
    isRefreshing.value = false
  }

  // shortcut
  const get = <T>(url: string, params?: any) =>
    request<T>(url, { method: 'GET', params })

  const post = <T>(url: string, body?: any) =>
    request<T>(url, { method: 'POST', body })

  const patch = <T>(url: string, body?: any) =>
    request<T>(url, { method: 'PATCH', body })

  const del = <T>(url: string) =>
    request<T>(url, { method: 'DELETE' })

  return {
    request,
    get,
    post,
    patch,
    delete: del,
    setAccessToken,
    clearAccessToken,
    accessToken
  }
}