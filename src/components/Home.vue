<template>
  <div class="home">
    <Recommend />
    <RecommendLike />
  </div>
</template>

<script setup>
// 组件的逻辑代码写在这里
console.log("Home 组件已加载");
import Recommend from "./recommend/Recommend.vue";
import RecommendLike from "./recommend/RecommendLike.vue";
</script>
