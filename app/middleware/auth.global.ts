export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuth()

  const publicRoutes = ['/login']

  if (publicRoutes.includes(to.path)) return

  if (auth.isAuthenticated.value === false) {
    auth.logout()
    return navigateTo('/login')
  }
})