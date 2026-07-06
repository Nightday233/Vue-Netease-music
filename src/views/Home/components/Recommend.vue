<template>
  <!-- 添加事件阻止冒泡 -->
  <div
    class="flex w-full gap-4 overflow-x-auto flex-nowrap scrollbar-none"
    @touchmove.stop
    @wheel.stop
    @mousedown.stop
  >
    <div v-for="item in menuItems" :key="item.id">
      <!-- 卡片容器 -->
      <div
        class="w-40 h-52 relative rounded-lg shadow-md hover:shadow-lg transition-shadow shrink-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${item.cover})` }"
      >
        <!-- 半透明渐变遮罩层 -->
        <div
          class="absolute inset-0 rounded-lg bg-linear-to-t from-black/70 via-black/20 to-transparent"
        ></div>

        <!-- 顶部菜单 -->
        <div class="absolute flex items-center gap-1 p-1 z-10">
          <div class="flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity">
            <el-icon v-if="item.icon" :size="20" color="white">
              <component :is="item.icon" />
            </el-icon>
            <span class="text-lg font-bold text-white">{{ item.label }}</span>
          </div>
        </div>

        <!-- 底部 -->
        <div
          class="absolute w-full bottom-0 py-2 text-center bg-black/30 backdrop-blur-sm rounded-b-lg z-10"
        >
          <span class="text-sm text-white/90">{{ item.subtitle || '今日限定好歌推荐' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { Calendar, StarFilled, Opportunity } from '@element-plus/icons-vue';

  const menuItems = [
    {
      id: 1,
      label: '每日推荐',
      icon: Calendar,
      subtitle: '今日限定好歌推荐',
      cover: 'https://picsum.photos/seed/song10/80/80',
    },
    {
      id: 2,
      label: '雷达歌单',
      icon: null,
      subtitle: '反复聆听你爱的歌',
      cover: 'https://picsum.photos/seed/song11/80/80',
    },
    {
      id: 3,
      label: '心动模式',
      icon: StarFilled,
      subtitle: '红星歌曲和相似推荐',
      cover: 'https://picsum.photos/seed/song12/80/80',
    },
    {
      id: 4,
      label: '漫游',
      icon: Opportunity,
      subtitle: '随机探索',
      cover: 'https://picsum.photos/seed/song13/80/80',
    },
    {
      id: 5,
      label: '相似歌曲',
      icon: null,
      subtitle: '更多同风格',
      cover: 'https://picsum.photos/seed/song14/80/80',
    },
    {
      id: 6,
      label: '相似艺人',
      icon: null,
      subtitle: '发现新声音',
      cover: 'https://picsum.photos/seed/song15/80/80',
    },
    {
      id: 7,
      label: '每日博客',
      icon: null,
      subtitle: '今日精选',
      cover: 'https://picsum.photos/seed/song16/80/80',
    },
  ];
</script>
