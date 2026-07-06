<script setup>
  import { RouterView } from 'vue-router';
</script>

<template>
  <RouterView class="pb-28 bg-[#F3F7FA]" />
  <!-- 全局底部 -->
  <div class="fixed bg-[#F3F7FA] bottom-0 w-full h-16 flex justify-around items-center z-10">
    <router-link to="/" class="text-gray-500" active-class="!text-black">
      <span>首页</span>
    </router-link>

    <router-link to="/notes" class="text-gray-500" active-class="!text-black">
      <span>笔记</span>
    </router-link>
    <span>我的</span>
  </div>
</template>

<style scoped></style>
