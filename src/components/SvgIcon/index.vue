<template>
  <div>
    <svg :width="width" :height="height">
      <use :xlink:href="perfix + name" :fill="color"></use>
    </svg>
  </div>
</template>

<script setup>
defineProps({
  // 默认初始值
  perfix: {
    type: String,
    default: '#icon-',
  },
  // 用于拼接
  name: String,
  // 配置fill属性
  color: {
    type: String,
    default: '',
  },
  width: {
    type: String,
    default: '16px',
  },
  height: {
    type: String,
    default: '16px',
  },
})
</script>

<style scoped></style>
