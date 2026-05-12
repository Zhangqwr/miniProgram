import { defineStore } from 'pinia'
import { getToken, setToken } from '@/utils/auth'

// 更新读取用户token的方法
function updateLoginState() {
  return getToken()
}

export const useUserStore = defineStore({
  id: 'user',
  state: () => {
    return {
      token: updateLoginState(),
    } as {
      token?: string
    }
  },
  getters: {
    // 是否登录
    isLogin: (state) => state.token && state.token.length > 0,
    
  },
  actions: {
    // 微信一键登录 - 这是普通登录（非邀请入口）
    async login(params: { encryptedData: string; iv: string; code: string }) {
    },

    // 获取用户信息
    async getUserMsg() {
      return new Promise((resolve) => {
        
      })
    },

    // 退出系统
    async logOut() {
      return new Promise((resolve) => {
        
      })
    },

    // 设置token
    async setUserMsgToken(token: string) {
      return new Promise((resolve) => {
        this.token = token
        setToken(token)
        resolve(token)
      })
    },
  },
  persist: uni.getSystemInfoSync().uniPlatform !== 'mp-weixin', // 在这里添加持久化配置
})
