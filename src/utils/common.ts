/**
 * 显示消息提示框
 * @param content 提示的标题
 */
export function toast(content: string) {
  uni.showToast({
    icon: 'none',
    title: content,
    duration: 2000,
  })
}

/**
 * 显示模态弹窗
 * @param content 提示的标题
 */
export function showConfirm(content: string) {
  return new Promise((resolve) => {
    uni.showModal({
      title: '提示',
      content: content,
      cancelText: '取消',
      confirmText: '确定',
      success: function (res) {
        resolve(res)
      },
    })
  })
}

export function getQueryParam(name: string) {
  const regex = new RegExp('[?&]' + name + '=([^&#]*)')
  const results = regex.exec(window.location.search)
  return results ? decodeURIComponent(results[1]) : null
}

/**
 *
 * @param {*} phone
 * @returns
 * 隐藏手机号中间四位
 */
export function hidePhoneNumber(phone: string) {
  if (!phone || phone.length !== 11) {
    return phone // 简单校验，返回原始值
  }
  return phone.slice(0, 3) + '****' + phone.slice(7) // 中间4位替换成星号
}

/**
 *
 * @param phoneNumber 手机号
 * @returns
 * 获取手机号后四位
 */
export function getLastFourDigits(phoneNumber: string) {
  if (typeof phoneNumber !== 'string' || phoneNumber.length < 4) {
    return '--'
  }
  return phoneNumber.slice(-4)
}

// 2025/1/10 防抖函数
export function debounce(fn: Function, delay: number) {
  let timer: number | null = null
  return function (...args: any[]) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      // fn.apply(null, args)
      fn(...args)
    }, delay)
  }
}
//2025/1/13 时间戳转换
export const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const seconds = date.getSeconds().toString().padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

// 格式化日期为 'YYYY年MM月DD日'
export const formatDate = (dateStr: string | number | Date) => {
  if (!dateStr) {
    return ''
  } else {
    const date = new Date(dateStr)
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    return `${year}年${month}月${day}日`
  }
}

// 数字格式化为千分位
export const formatNumber = (num: number): string => {
  return num.toLocaleString('en-US')
}