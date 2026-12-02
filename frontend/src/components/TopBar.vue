<template>
  <view :style="{paddingTop:top+'px', paddingRight:right+'px'}" class="head">
    <view v-if="root" class="wordmark"><view class="mark"><view class="slip"/><view class="slip top"/></view><text>同学有料</text></view>
    <view v-else class="line">
      <button class="header-control back" aria-label="返回" @tap="back">
        <view class="back-icon" aria-hidden="true" />
      </button>
      <text class="headerlabel">{{ title }}</text>
    </view>
    <slot/>
  </view>
</template>
<script setup>
import { back } from '../model'
defineProps({root:Boolean,title:String})
let top=14,right=20
// #ifdef MP-WEIXIN
const cap=uni.getMenuButtonBoundingClientRect()
top=cap.top
right=uni.getSystemInfoSync().windowWidth-cap.left+6
// #endif
</script>
<style scoped>
.head{position:sticky;top:0;background:#f8f9f5;z-index:2}
.mark{position:relative}.slip{position:absolute;width:16px;height:12px;background:#cfe8bd;transform:skewY(-16deg);top:13px;left:8px;border-radius:2px}.slip.top{background:white;top:7px;left:11px}
</style>
