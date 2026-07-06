<template>
  <div class="px-4">
    <!-- 推荐页页首 -->
    <div class="w-full pb-3 flex items-center relative">
      <!-- 左侧图标 + 遮罩 -->
      <div class="relative w-8 h-8 pb-2 shrink-0 flex items-center justify-start z-10">
        <el-icon size="24"><Fold /></el-icon>
        <!-- 遮罩从图标右侧开始向右渐变 -->
        <div
          class="absolute top-0 left-full h-full w-2 pointer-events-none"
          :style="{
            background: 'linear-gradient(to right, #F3F7FA, transparent)',
          }"
        ></div>
      </div>

      <!-- 滚动内容 -->
      <div
        ref="tabContainerRef"
        class="flex pl-1.5 w-full overflow-x-auto whitespace-nowrap scroll-smooth scrollbar-none py-3"
      >
        <div class="flex gap-4 md:gap-8 max-w-full mx-auto">
          <span
            v-for="(item, index) in titleList"
            :key="item"
            class="pb-2 shrink-0 transition-colors duration-300 cursor-pointer"
            :class="{
              'border-b-2': index === swiperRef?.activeIndex,
              'text-gray-400': index !== swiperRef?.activeIndex,
            }"
            @click="changeTiltle(index)"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- 右侧图标 + 遮罩 -->
      <div class="relative w-8 h-8 pb-2 shrink-0 flex items-center justify-end z-10">
        <el-icon size="24"><Search /></el-icon>
        <!-- 遮罩从图标左侧开始向左渐变 -->
        <div
          class="absolute top-0 right-full h-full w-2 pointer-events-none"
          :style="{
            background: 'linear-gradient(to left, #F3F7FA, transparent)',
          }"
        ></div>
      </div>
    </div>
    <swiper
      :slides-per-view="1"
      :space-between="0"
      :loop="false"
      :initial-slide="1"
      class="flex-1 w-full"
      @swiper="
        (swiper) => {
          swiperRef = swiper;
        }
      "
      @slide-change="onSlideChange"
    >
      <!-- Slide 1：心动 -->
      <swiper-slide>
        <div
          class="h-96 w-96 bg-amber-500 mx-auto mt-10 rounded-xl flex items-center justify-center text-white text-2xl"
        >
          音乐内容
        </div>
      </swiper-slide>

      <!-- Slide 2：推荐 -->
      <swiper-slide>
        <div class="flex flex-col gap-10">
          <Recommend />
          <RecommendPlayList />
          <RecommendLike />
          <RadarPlaylist />
        </div>
      </swiper-slide>

      <!-- Slide 3：音乐 -->
      <swiper-slide>
        <div
          class="h-96 w-96 bg-fuchsia-300 mx-auto mt-10 rounded-xl flex items-center justify-center text-white text-2xl"
        >
          音乐内容
        </div>
      </swiper-slide>

      <!-- Slide 4：播客 -->
      <swiper-slide>
        <div
          class="h-96 w-96 bg-green-300 mx-auto mt-10 rounded-xl flex items-center justify-center text-white text-2xl"
        >
          播客内容
        </div>
      </swiper-slide>

      <!-- Slide 5：听书 -->
      <swiper-slide>
        <div
          class="h-96 w-96 bg-purple-300 mx-auto mt-10 rounded-xl flex items-center justify-center text-white text-2xl"
        >
          听书内容
        </div>
      </swiper-slide>

      <!-- Slide 6：午夜飞行 -->
      <swiper-slide>
        <div
          class="h-96 w-96 bg-indigo-300 mx-auto mt-10 rounded-xl flex items-center justify-center text-white text-2xl"
        >
          午夜飞行内容
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
  // 组件的逻辑代码写在这里

  // Import Swiper Vue.js components
  import 'swiper/css';
  import { Swiper, SwiperSlide } from 'swiper/vue';
  import { Fold, Search } from '@element-plus/icons-vue';
  import { ref } from 'vue';
  import Recommend from './components/Recommend.vue';
  import RecommendLike from './components/RecommendLike.vue';
  import RecommendPlayList from './components/RecommendPlayList.vue';
  import RadarPlaylist from './components/RadarPlaylist.vue';

  const activeIndex = ref(0);
  const swiperRef = ref(null);

  console.log('Home 组件已加载');
  const titleList = ['心动', '推荐', '音乐', '播客', '听书', '午夜飞行'];
  const onSlideChange = (swiper) => {
    activeIndex.value = swiper.activeIndex;
  };
  const changeTiltle = (index) => {
    activeIndex.value = index;
    swiperRef.value.slideTo(index);
  };
</script>
