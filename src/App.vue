<script>
export default {
  // 路由拦截
  onShow: function (options) {
    console.log('App 页面启动 ', options)
  },
}
</script>

<script setup>
import { onMounted } from 'vue'
onMounted(() => {
})
</script>

<style lang="scss">
@use '@/static/scss/index.scss';
</style>
