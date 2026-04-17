<template>
  <div class="min-h-screen flex items-center justify-center bg-[#F7FCF8] px-4">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

      <div class="flex justify-center mb-6">
        <img src="https://storage.googleapis.com/exo24_public/EXO_logo_green.png" class="w-32" />
      </div>

      <h2 class="text-2xl font-bold text-center text-[#024F42] mb-6">
        Sign in to your account
      </h2>

      <p v-if="error" class="text-red-500 text-sm mb-4 text-center">
        {{ error }}
      </p>

      <div class="mb-4">
        <label class="block text-sm mb-1 text-[#1A202C]">Email</label>
        <input v-model="email" type="email" placeholder="you@example.com"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#80B157]" />
      </div>

      <div class="mb-2">
        <label class="block text-sm mb-1 text-[#1A202C]">Password</label>
        <input v-model="password" type="password" placeholder="••••••••"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#80B157]" />
      </div>

      <div class="text-right mb-4">
        <button @click="forgotPassword" class="text-sm text-[#80B157] hover:underline">
          Forgot password?
        </button>
      </div>

      <button @click="handleLogin" :disabled="loading"
        class="w-full bg-[#024F42] text-white py-2 rounded-lg hover:opacity-90 transition mb-4">
        <span v-if="loading">Signing in...</span>
        <span v-else>Login</span>
      </button>

      <div class="flex items-center mb-4">
        <div class="flex-1 h-px bg-gray-300"></div>
        <span class="px-2 text-sm text-gray-400">OR</span>
        <div class="flex-1 h-px bg-gray-300"></div>
      </div>

      <button @click="handleGoogle"
        class="w-full border py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" />
        Continue with Google
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'everyone' });

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const auth = useAuth()
const user = useUser()
const { replace } = useNavigation()

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    await auth.login({
      email: email.value,
      password: password.value
    })

    await user.getMe()
    await nextTick();
    // redirect
    replace({ name: 'customers' })
  } catch (err: any) {
    error.value = err?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}

const handleGoogle = () => {
  alert('Mock Google Login')
}

const forgotPassword = () => {
  alert('Mock Forgot Password')
}
</script>