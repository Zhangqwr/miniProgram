<template>
  <view class="loading">
    <fui-button text="默认按钮"></fui-button>
  </view>
</template>
<script setup>
import { onLoad } from '@dcloudio/uni-app'

onLoad((options) => {
  console.log('Index 页面启动 ', options)
})
</script>
<style lang="scss">
</style>
