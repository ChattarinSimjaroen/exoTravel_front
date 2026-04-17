import type { RouteLocationRaw } from 'vue-router'

export const useNavigation = () => {
  const router = useRouter()

  const goTo = (to: RouteLocationRaw) => {
    router.push(to)
  }

  const replace = (to: RouteLocationRaw) => {
    router.replace(to)
  }

  const back = () => {
    router.back()
  }

  return {
    goTo,
    replace,
    back
  }
}