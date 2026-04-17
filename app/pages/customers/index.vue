<template>
  <div class="min-h-screen bg-[#F7FCF8] font-sans text-[#1A202C] p-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink as-child>
                <BreadcrumbLink> Customer Profile </BreadcrumbLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Button class="bg-[#024F42] text-white px-4 py-2 rounded-lg hover:opacity-90 focus:ring-2 focus:ring-[#80B157]">
        + Add New Customer
      </Button>
    </div>

    <!-- Search -->
    <div class="mb-4">
      <Input v-model="search" @input="debouncedSearch" placeholder="Search by name, company, salesperson..."
        class="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#80B157]" />
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl shadow overflow-auto">
      <table class="w-full text-sm">
        <!-- Head -->
        <thead class="bg-gray-100 text-left">
          <tr>
            <th @click="setSort('name')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Name
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('name')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('company')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Company
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('company')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('salesperson')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Salesperson
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('salesperson')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('total_spend')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Spend
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('total_spend')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('number_of_purchases')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Purchases
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('number_of_purchases')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('status')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Status
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('status')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th @click="setSort('last_activity')" class="p-3 cursor-pointer">
              <div class="flex items-center gap-1">
                Last Activity
                <span class="text-xs opacity-60">
                  <component :is="getSortIcon('last_activity')" class="w-3 h-3 opacity-60" />
                </span>
              </div>
            </th>
            <th class="p-3">Action</th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody v-if="!hasNoData">
          <tr v-for="c in user.customers.value" :key="c.id" class="border-t hover:bg-gray-50 transition">
            <td class="p-3 font-medium">{{ c.name }}</td>
            <td class="p-3">{{ c.company }}</td>
            <td class="p-3">{{ c.salesperson }}</td>
            <td class="p-3">${{ c.total_spend }}</td>
            <td class="p-3">{{ c.number_of_purchases }}</td>

            <!-- Status -->
            <td class="p-3">
              <span :class="[
                'px-2 py-1 text-xs rounded',
                c.status === 'Active'
                  ? 'bg-green-100 text-[#38A169]'
                  : 'bg-yellow-100 text-[#D69E2E]',
              ]">
                {{ c.status }}
              </span>
            </td>

            <td class="p-3">{{ c.last_activity }}</td>

            <td class="p-3">
              <Button size="sm" variant="ghost" @click="goTo({ name: 'customers-id', params: { id: c.id } })"
                class="text-[#024F42] hover:underline cursor-pointer">
                View Profile
              </Button>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="8" class="text-center py-10">
              <div class="flex flex-col items-center gap-2 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 opacity-40" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9.172 16.172a4 4 0 015.656 0m2.121-2.121a8 8 0 11-11.314 0m9.9-9.9a8 8 0 00-11.314 0" />
                </svg>

                <p class="text-sm font-medium">
                  No customers found
                </p>

                <p class="text-xs text-gray-400">
                  Try adjusting your search or filters
                </p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex justify-between items-center p-4">
      <!-- Left: limit -->
      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-500">Rows per page:</span>
        <div class="relative">
          <select v-model="perPage"
            class="appearance-none border rounded-lg px-2 pr-8 py-1 text-sm w-full focus:ring-2 focus:ring-[#80B157]">
            <option :value="10">10</option>
            <option :value="20">20</option>
            <option :value="50">50</option>
            <option :value="100">100</option>
          </select>

          <!-- custom arrow -->
          <div class="pointer-events-none absolute inset-y-0 right-2 flex items-center">
            <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
      <!-- Page info -->
      <span class="text-sm text-gray-500">
        Page {{ currentPage }} of {{ user.meta.value.totalPages }}
      </span>

      <!-- Buttons -->
      <div class="flex gap-2">
        <button @click="currentPage--" :disabled="currentPage === 1"
          class="px-3 py-1 border rounded-lg transition-all duration-200 hover:bg-[#80B157] hover:text-white hover:shadow disabled:opacity-40 disabled:cursor-not-allowed">
          Prev
        </button>

        <span>
          {{ currentPage }} / {{ user.meta.value.totalPages }}
        </span>

        <button @click="currentPage++" :disabled="currentPage === user.meta.value.totalPages"
          class="px-3 py-1 border rounded-lg transition-all duration-200 hover:bg-[#80B157] hover:text-white hover:shadow disabled:opacity-40 disabled:cursor-not-allowed">
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-vue-next'

const user = useUser()
const { goTo } = useNavigation()

const search = ref('')
const currentPage = ref(1)
const perPage = ref(10)

const sortKey = ref<string | ''>('')
const sortOrder = ref<'asc' | 'desc'>('asc')

const getCustomers = async () => {
  await user.getAllCustomers({
    search: search.value,
    page: currentPage.value,
    limit: perPage.value,
    sortBy: sortKey.value,
    order: sortOrder.value
  })
}

const setSort = (key: string) => {
  if (sortKey.value === key) {
    if (sortOrder.value === 'asc') {
      sortOrder.value = 'desc'
    } else {
      // reset sort
      sortKey.value = ''
      sortOrder.value = 'asc'
    }
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }

  getCustomers()
}

const getSortIcon = (key: string) => {
  if (sortKey.value !== key) return ArrowUpDown

  if (sortOrder.value === 'asc') return ArrowUp
  return ArrowDown
}

const debouncedSearch = useDebounceFn(() => {
  currentPage.value = 1
  getCustomers()
}, 500)

watch([sortKey, sortOrder], () => {
  currentPage.value = 1
})

watch(perPage, () => {
  currentPage.value = 1
  getCustomers()
})

watch(currentPage, async () => {
  await getCustomers()
})

const hasNoData = computed(() => {
  return user.customers.value?.length === 0
})

onMounted(async () => {
  await getCustomers()
})
</script>