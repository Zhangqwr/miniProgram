// 引入所需模块
import { useUserStore } from '@/store/user.store'
import config from '../config'
import { getToken } from '@/utils/auth'
import { toast, showConfirm, getQueryParam } from '@/utils/common'

// 未注册用户错误码
// const unRegistered = 4004;
// 默认超时时间
const timeout = 60000
// 接口基础地址
const baseUrl = config.appBaseUrl
// 当前请求计数
let requestCount = 0

/**
 * 显示 loading
 */
const showLoading = () => {
  if (requestCount === 0) {
    uni.showLoading({ title: '加载中', mask: true })
  }
  requestCount++
}

/**
 * 隐藏 loading
 */
const hideLoading = () => {
  requestCount--
  if (requestCount === 0) {
    uni.hideLoading()
  }
}

/**
 * 拼接 URL 参数
 */
const buildUrlWithParams = (url: string, params?: Record<string, any>): string => {
  if (!params) return url
  const query = Object.keys(params)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&')
  return `${url}?${query}`
}

/**
 * 小程序请求封装
 */
const appBaseRequest = (config: {
  url: string
  method?: string
  headers?: Record<string, any>
  data?: Record<string, any>
  params?: Record<string, any>
  baseUrl?: string
  timeout?: number
  noLoading?: boolean // 是否禁用 loading
  responseType?: string
}): Promise<any> => {
  const isToken = config.headers?.isToken ?? true // 默认需要 token

  const headers = {
    ...config.headers,
    ...(getToken() && isToken ? { Authorization: `Bearer ${getToken()}` } : {}),
  }

  // 准备请求数据
  const data = config.data
    ? Object.keys(config.data).reduce((acc: Record<string, any>, key: string) => {
        if (
          config.data![key] !== undefined &&
          config.data![key] !== null &&
          config.data![key] !== ''
        ) {
          acc[key] = config.data![key]
        }
        return acc
      }, {})
    : {}

  // 拼接 URL 参数
  const url = buildUrlWithParams(config.url, config.params)

  return new Promise((resolve, reject) => {
    const userStore = useUserStore()

    // 显示 loading（根据配置和 URL 判断）
    if (!config.noLoading) {
      showLoading()
    }

    uni
      .request({
        method:
          (config.method?.toUpperCase() as
            | 'GET'
            | 'POST'
            | 'PUT'
            | 'DELETE'
            | 'OPTIONS'
            | 'HEAD'
            | 'TRACE'
            | 'CONNECT') || 'GET',
        timeout: config.timeout || timeout,
        url: config.baseUrl || baseUrl + url,
        data,
        header: headers,
        dataType: 'json',
        responseType: config.responseType ? config.responseType : 'json',
      })
      .then((response) => {
        // 隐藏 loading
        if (!config.noLoading) {
          hideLoading()
        }
        if (config.responseType && response?.data) {
          resolve(response?.data)
        } else {
          const { code, msg, data } = response?.data as any

          if (code === 401) {
            showConfirm('登录状态已过期，您可以继续留在该页面，或者重新登录?').then((res: any) => {
              if (res.confirm) {
                userStore.logOut().then(() => {
                  const to = getQueryParam('to')
                  const webIsFullscreen = getQueryParam('webIsFullscreen')
                  const inviteCode = getQueryParam('inviteCode')
                  if (to || webIsFullscreen || inviteCode) {
                    let url = '/pages/login/index'
                    const params = []
                    if (to) {
                      params.push(`to=${to}`)
                    }
                    if (webIsFullscreen) {
                      params.push(`webIsFullscreen=${webIsFullscreen}`)
                    }
                    if (inviteCode) {
                      params.push(`inviteCode=${inviteCode}`)
                    }
                    if (params.length > 0) {
                      url += '?' + params.join('&')
                    }
                    uni.reLaunch({ url })
                  } else {
                    uni.reLaunch({
                      url: '/pages/login/index',
                    })
                  }
                })
              }
            })
            reject('无效的会话，或者会话已过期，请重新登录。')
          } else if (code !== 200) {
            toast(msg)
            // if (code !== unRegistered) {
            //   toast(msg);
            // }
            reject(response?.data)
          }
          resolve(data)
        }
      })
      .catch((error) => {
        // 隐藏 loading
        if (!config.noLoading) {
          hideLoading()
        }
        console.log('Request请求Error === ', error)
        toast(error.errMSg ? error.errMSg : '请求超时，请稍后再试')
        reject(error)
      })
  })
}

export default appBaseRequest
