<template>
  <div class="min-h-screen bg-[#F7FCF8] text-[#1A202C]">
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div class="flex items-center gap-4">
            <img src="https://storage.googleapis.com/exo24_public/EXO_logo_green.png" alt="EXO logo"
              class="w-32 sm:w-20 md:w-20" />
          </div>

          <div class="flex items-center gap-4 sm:gap-6">
            <button @click="handleLogout" :class="activeMenuClass('/login')" class="text-sm sm:text-base antialiased">
              Log out
            </button>
          </div>
        </div>
      </div>
    </nav>

    <main class="flex-1 p-4 sm:p-6 md:p-10 min-w-0 min-h-screen overflow-x-hidden">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const auth = useAuth()

const handleLogout = () => {
  auth.logout()
  navigateTo('/login')
}

const activeMenuClass = (path: string) => ({
  'font-semibold text-black border-b-2 border-black': route.path === path,
  'text-gray-600 hover:text-black': route.path !== path,
})
</script>
