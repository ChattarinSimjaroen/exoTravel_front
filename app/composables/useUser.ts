import type { IUser, IUserListResponse } from "~/models/User"

export const useUser = () => {
  const { get } = useApi()

  const customers = ref<IUser[]>([])
  const customer = ref<IUser | null>(null)
  const loading = ref(false)

  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  })

  const getAllCustomers = async (params?: {
    search?: string
    page?: number
    limit?: number
    sortBy?: string
    order?: 'asc' | 'desc'
  }) => {
    loading.value = true

    try {
      const res = await get<IUserListResponse>('/customers', params)

      customers.value = res.data.results
      meta.value = {
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
        totalPages: res.data.totalPages
      }
    } finally {
      loading.value = false
    }
  }

  const getMe = async () => {
    const res = await get<IUser>('/customers/me')
    customer.value = res.data
  }

  const getCustomer = async (id: number) => {
    const res = await get<IUser>(`/customers/${id}`)
    customer.value = res.data
  }

  return {
    customers,
    customer,
    meta,
    loading,
    getAllCustomers,
    getMe,
    getCustomer
  }
}