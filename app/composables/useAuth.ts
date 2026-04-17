import type { ApiResponse, ITokensResponse } from "~/models/Api"

export const useAuth = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiUrl
  const { setAccessToken, clearAccessToken, accessToken } = useApi()

  const isInitialized = ref(false)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!accessToken.value)

  const login = async (payload: { email: string; password: string }) => {
    loading.value = true
    try {
      const res = await $fetch<ApiResponse<ITokensResponse>>(`${baseURL}/auth/login`, {
        method: 'POST',
        body: payload,
        credentials: 'include'
      })

      const token = res.data.tokens.access.token

      setAccessToken(token)

      return res
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await $fetch<ApiResponse<{}>>(`${baseURL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
    } finally {
      clearAccessToken()
      navigateTo('/login')
    }
  }

  const initAuth = async () => {
    try {
      const res = await $fetch<ApiResponse<ITokensResponse>>(`${baseURL}/auth/refresh-tokens`, {
        method: 'POST',
        credentials: 'include'
      })

      const token = res.data.tokens.access.token
      setAccessToken(token)
    } catch {
      clearAccessToken()
    } finally {
      isInitialized.value = true
    }
  }

  return {
    accessToken,
    isAuthenticated,
    isInitialized,
    loading,
    login,
    logout,
    initAuth
  }
}