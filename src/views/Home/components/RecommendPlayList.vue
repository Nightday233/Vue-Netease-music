<template>
  <div>
    <div class="flex items-center text-xl mb-2">
      <span>推荐歌单</span>
      <el-icon size="20">
        <ArrowRightBold />
      </el-icon>
    </div>
    <div
      class="flex w-full gap-4 overflow-x-auto flex-nowrap scrollbar-none"
      @touchmove.stop
      @wheel.stop
      @mousedown.stop
    >
      <div v-for="item in menuItems" :key="item.id">
        <!-- 卡片容器：用 bg-cover 显示图片 -->
        <div
          class="w-40 h-40 relative rounded-lg shadow-md hover:shadow-lg transition-shadow shrink-0 bg-cover bg-center cursor-pointer hover:opacity-70"
          :style="{ backgroundImage: `url(${item.cover})` }"
        >
          <!-- 底部（在遮罩层之上） -->
          <div class="w-full px-2 my-2 absolute bottom-0 flex items-center justify-between">
            <span
              class="text-center p-1 bg-white backdrop-blur-sm z-10 text-xs text-black/90 rounded-sm"
            >
              {{ item.subtitle }}
            </span>
            <el-icon size="20" color="white">
              <VideoPlay />
            </el-icon>
          </div>
        </div>
        <div class="pt-2">
          <span>{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ArrowRightBold, VideoPlay } from '@element-plus/icons-vue';
  // 菜单数据：每个卡片独立配置
  const menuItems = [
    {
      id: 1,
      label: '那些很燃的英文歌曲',
      subtitle: '常听欧美推荐',
      cover: 'https://picsum.photos/seed/song10/80/80',
    },
    {
      id: 2,
      label: '游戏爆燃BGM(开启认真模式)',
      subtitle: '最喜欢听',
      cover: 'https://picsum.photos/seed/song11/80/80',
    },
    {
      id: 3,
      label: '心动模式',
      subtitle: '红星歌曲和相似推荐',
      cover: 'https://picsum.photos/seed/song12/80/80',
    },
    {
      id: 4,
      label: '漫游',
      subtitle: '随机探索',
      cover: 'https://picsum.photos/seed/song13/80/80',
    },
    {
      id: 5,
      label: '相似歌曲',

      subtitle: '更多同风格',
      cover: 'https://picsum.photos/seed/song14/80/80',
    },
    {
      id: 6,
      label: '相似艺人',

      subtitle: '发现新声音',
      cover: 'https://picsum.photos/seed/song15/80/80',
    },
    {
      id: 7,
      label: '每日博客',
      subtitle: '今日精选',
      cover: 'https://picsum.photos/seed/song16/80/80',
    },
  ];
</script>
