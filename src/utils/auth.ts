import { useUserStore } from '@/store/user.store'
const TokenKey = 'App-Token'
const UserInformationKey = 'App-User-Info'

export function getToken() {
  return uni.getStorageSync(TokenKey)
}

export function setToken(token: string) {
  return uni.setStorageSync(TokenKey, token)
}

export function removeToken() {
  return uni.removeStorageSync(TokenKey)
}

export function getUserInfo() {
  return uni.getStorageSync(UserInformationKey)
}

export function clearPiniaState() {
  const userStore = useUserStore()

  userStore.$reset()
}
