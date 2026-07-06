<template>
  <div>
    <div>
      <span class="text-lg">根据 [Duvet] 为你推荐</span>
    </div>
    <!-- 网格布局：列方向排列，每列最多3行，共4列 -->
    <div
      class="grid grid-flow-col grid-rows-3 gap-3 overflow-x-auto flex-nowrap scrollbar-none pr-4 pt-4"
      @touchmove.stop
      @wheel.stop
      @mousedown.stop
    >
      <div
        v-for="song in songList"
        :key="song.id"
        class="w-96 shrink-0 relative hover:bg-gray-50 rounded-lg transition-colors"
      >
        <div class="flex items-center">
          <!-- 歌曲图片 -->
          <div class="w-14 h-14 rounded-md overflow-hidden shrink-0">
            <img :src="song.cover" :alt="song.name" class="w-full h-full object-cover" />
          </div>
          <!-- 歌曲信息 -->
          <div class="flex flex-col justify-center pl-3 min-w-0 flex-1">
            <span class="font-medium truncate">{{ song.name }}</span>
            <div class="flex items-center gap-1 text-xs flex-wrap">
              <span v-if="song.isLiked" class="text-red-500">♥</span>
              <span
                v-for="tag in song.tags"
                :key="tag"
                class="px-1 py-0.5 text-red-600 bg-red-500/20 rounded-xs"
              >
                {{ tag }}
              </span>
              <span class="text-gray-500 truncate">{{ song.artist }}</span>
            </div>
          </div>
          <!-- 播放按钮 -->
          <div class="absolute right-2">
            <VideoPlay
              class="w-8 h-8 text-gray-400 hover:text-blue-500 cursor-pointer transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { VideoPlay } from '@element-plus/icons-vue';

  const songList = [
    {
      id: 1,
      name: 'Way Down We Go',
      artist: 'KALEO',
      cover: 'https://picsum.photos/seed/song1/80/80',
      tags: ['欧美热门精选'],
      isLiked: true,
    },
    {
      id: 2,
      name: 'Shape of You',
      artist: 'Ed Sheeran',
      cover: 'https://picsum.photos/seed/song2/80/80',
      tags: ['欧美热门精选'],
      isLiked: false,
    },
    {
      id: 3,
      name: 'Blinding Lights',
      artist: 'The Weeknd',
      cover: 'https://picsum.photos/seed/song3/80/80',
      tags: ['欧美热门精选', '节奏控'],
      isLiked: true,
    },
    {
      id: 4,
      name: 'Someone Like You',
      artist: 'Adele',
      cover: 'https://picsum.photos/seed/song4/80/80',
      tags: ['欧美热门精选'],
      isLiked: false,
    },
    {
      id: 5,
      name: 'Bohemian Rhapsody',
      artist: 'Queen',
      cover: 'https://picsum.photos/seed/song5/80/80',
      tags: ['经典', '摇滚'],
      isLiked: false,
    },
    {
      id: 6,
      name: 'Hotel California',
      artist: 'Eagles',
      cover: 'https://picsum.photos/seed/song6/80/80',
      tags: ['经典', '摇滚'],
      isLiked: false,
    },
    {
      id: 7,
      name: 'Take Me to Church',
      artist: 'Hozier',
      cover: 'https://picsum.photos/seed/song7/80/80',
      tags: ['欧美热门精选'],
      isLiked: true,
    },
    {
      id: 8,
      name: 'Stressed Out',
      artist: 'Twenty One Pilots',
      cover: 'https://picsum.photos/seed/song8/80/80',
      tags: ['节奏控'],
      isLiked: false,
    },
    {
      id: 9,
      name: 'Radioactive',
      artist: 'Imagine Dragons',
      cover: 'https://picsum.photos/seed/song9/80/80',
      tags: ['摇滚', '节奏控'],
      isLiked: false,
    },
    {
      id: 10,
      name: 'Shallow',
      artist: 'Lady Gaga & Bradley Cooper',
      cover: 'https://picsum.photos/seed/song10/80/80',
      tags: ['欧美热门精选'],
      isLiked: false,
    },
    {
      id: 11,
      name: 'Counting Stars',
      artist: 'OneRepublic',
      cover: 'https://picsum.photos/seed/song11/80/80',
      tags: ['欧美热门精选', '节奏控'],
      isLiked: false,
    },
    {
      id: 12,
      name: 'Castle on the Hill',
      artist: 'Ed Sheeran',
      cover: 'https://picsum.photos/seed/song12/80/80',
      tags: ['欧美热门精选'],
      isLiked: false,
    },
  ];
</script>
