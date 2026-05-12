import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
// 持久化插件
pinia.use(piniaPluginPersistedstate)
// 默认导出，给 main.ts 使用
export default pinia

export * from './user.store'
