<template>
  <div>
    <div class="flex items-center text-xl mb-2">
      <span>夜夜月下枫的雷达歌单</span>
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
          <!-- 顶部收听数量 -->
          <div class="absolute flex items-center pl-2 pt-2 text-white">
            <el-icon size="16" color="white">
              <Headset />
            </el-icon>
            <span>{{ formatNumber(123456789) }}</span>
          </div>

          <!-- 底部（在遮罩层之上） -->
          <div class="w-full px-2 my-2 absolute bottom-0 flex items-center justify-between">
            <!-- 左侧：两行文字，左对齐 -->
            <div class="w-fit text-center pl-1 z-10 text-white font-semibold">
              <!-- 第一行：前两个字 -->
              <div class="flex">
                <span v-for="char in item.subtitle.slice(0, 2)" :key="char" class="w-[1em]">
                  {{ char }}
                </span>
              </div>
              <!-- 第二行：后四个字 -->
              <div class="flex">
                <span v-for="char in item.subtitle.slice(2)" :key="char" class="w-[1em]">
                  {{ char }}
                </span>
              </div>
            </div>

            <!-- 右侧图标 -->
            <el-icon size="20" color="white" class="pt-5">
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
  import { VideoPlay, Headset } from '@element-plus/icons-vue';
  import { formatNumber } from '@/utils';
  // 菜单数据：每个卡片独立配置
  const menuItems = [
    {
      id: 1,
      label: '那些很燃的英文歌曲',
      subtitle: '私人雷达',
      cover: 'https://picsum.photos/seed/song10/80/80',
    },
    {
      id: 2,
      label: '游戏爆燃BGM(开启认真模式)',
      subtitle: '欧美私人雷达',
      cover: 'https://picsum.photos/seed/song11/80/80',
    },
    {
      id: 3,
      label: '心动模式',
      subtitle: '会员雷达',
      cover: 'https://picsum.photos/seed/song12/80/80',
    },
    {
      id: 4,
      label: '漫游',
      subtitle: '宝藏雷达',
      cover: 'https://picsum.photos/seed/song13/80/80',
    },
    {
      id: 5,
      label: '相似歌曲',
      subtitle: '时光雷达',
      cover: 'https://picsum.photos/seed/song14/80/80',
    },
    {
      id: 6,
      label: '相似艺人',
      subtitle: '云村高分雷达',
      cover: 'https://picsum.photos/seed/song15/80/80',
    },
    {
      id: 7,
      label: '每日博客',
      subtitle: '新歌雷达',
      cover: 'https://picsum.photos/seed/song16/80/80',
    },
  ];
</script>
