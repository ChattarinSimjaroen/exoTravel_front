<template>
  <div class="min-h-screen bg-[#F7FCF8] font-sans text-[#1A202C] p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink as-child>
                <NuxtLink to="/customers" class="text-sm text-[#024F42] hover:text-[#80B157]">
                  Customer List
                </NuxtLink>
              </BreadcrumbLink>
              <span class="text-gray-400">/</span>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink> Customer Profile </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>

    <!-- Profile Card -->
    <div class="bg-white rounded-xl shadow p-6 mb-6">
      <h2 class="text-xl font-semibold text-[#024F42] mb-4">
        {{ user.customer.value?.name }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-gray-500">Company</p>
          <p>{{ user.customer.value?.company }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Active Since</p>
          <p>{{ user.customer.value?.active_since }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Email</p>
          <p>{{ user.customer.value?.email }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Phone</p>
          <p>{{ user.customer.value?.phone }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Salesperson</p>
          <p>{{ user.customer.value?.salesperson }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Credit Status</p>
          <span :class="[
            'px-2 py-1 text-xs rounded',
            user.customer.value?.credit_status === 'Good'
              ? 'bg-green-100 text-[#38A169]'
              : 'bg-yellow-100 text-[#D69E2E]',
          ]">
            {{ user.customer.value?.credit_status }}
          </span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div class="bg-white p-4 rounded-xl shadow">
        <p class="text-sm text-gray-500">Total Spend</p>
        <p class="text-xl font-bold text-[#024F42]">
          ${{ user.customer.value?.total_spend }}
        </p>
      </div>

      <div class="bg-white p-4 rounded-xl shadow">
        <p class="text-sm text-gray-500">Purchases</p>
        <p class="text-xl font-bold text-[#024F42]">
          {{ user.customer.value?.number_of_purchases }}
        </p>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-6">
      <h3 class="text-lg font-semibold text-[#024F42] mb-4">Recent Activity</h3>

      <ul class="space-y-3">
        <li v-for="a in user.customer.value?.recent_activity" :key="a.action"
          class="flex justify-between border-b pb-2">
          <span>{{ a.action }}</span>
          <span class="text-sm text-gray-500">{{ a.time }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const user = useUser()

const id = computed(() => route.params.id as string)

onMounted(async () => {
  await user.getCustomer(+id.value)
})
</script>
