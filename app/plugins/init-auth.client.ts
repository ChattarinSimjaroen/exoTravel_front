export default defineNuxtPlugin(async () => {
  const auth = useAuth()
  const user = useUser()

  await auth.initAuth()

  if (auth.isAuthenticated.value) {
    await user.getMe()
  }
})