<template><view class="item" @tap="$emit('select')">
  <image class="thumb" mode="aspectFill" :src="pic(item)"/>
  <view class="grow"><view class="title">{{ item.name }}</view><view class="spec">{{ spec(item) }}</view>
    <view class="meta">{{ item.campus }} · {{ item.owner }} · {{ item.type==='need' ? shortDate(item.ends)+' 前需要' : lotState(item.id) }}</view>
  </view><text v-if="item.type==='lot'" class="amount">{{ priceText(item) }}</text><text v-else class="chev">›</text>
</view></template>
<script setup>
import { pic,spec,priceText,shortDate,lotState } from '../model'
defineProps({item:Object});defineEmits(['select'])
</script>
