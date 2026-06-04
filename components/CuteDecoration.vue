<template>
  <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
    <!-- ====== 云朵组 ====== -->
    <!-- 大云朵 (粉色) - 左上 -->
    <div class="absolute top-[8%] left-[3%] animate-float-slow opacity-20">
      <svg width="110" height="65" viewBox="0 0 110 65" fill="none">
        <ellipse cx="55" cy="38" rx="48" ry="24" fill="#FFB3C6" />
        <ellipse cx="34" cy="30" rx="28" ry="20" fill="#FFC2D4" />
        <ellipse cx="76" cy="30" rx="30" ry="18" fill="#FFC2D4" />
      </svg>
    </div>

    <!-- 中云朵 (薄荷绿) - 右上 -->
    <div class="absolute top-[18%] right-[5%] animate-float opacity-15 animation-delay-300">
      <svg width="85" height="50" viewBox="0 0 85 50" fill="none">
        <ellipse cx="42" cy="30" rx="35" ry="18" fill="#81C995" />
        <ellipse cx="25" cy="24" rx="20" ry="14" fill="#B8FFCF" />
        <ellipse cx="60" cy="24" rx="22" ry="13" fill="#B8FFCF" />
      </svg>
    </div>

    <!-- 小云朵 (薰衣草) - 右侧中 -->
    <div class="absolute top-[45%] right-[2%] animate-float-delay opacity-10 animation-delay-700">
      <svg width="55" height="35" viewBox="0 0 55 35" fill="none">
        <ellipse cx="27" cy="20" rx="24" ry="12" fill="#E8A0BF" />
        <ellipse cx="16" cy="16" rx="14" ry="10" fill="#E8D0FF" />
        <ellipse cx="38" cy="16" rx="15" ry="9" fill="#E8D0FF" />
      </svg>
    </div>

    <!-- 迷你云朵 (奶油黄) - 左中 -->
    <div class="absolute top-[55%] left-[2%] animate-float-slow opacity-10 animation-delay-500">
      <svg width="40" height="25" viewBox="0 0 40 25" fill="none">
        <ellipse cx="20" cy="15" rx="17" ry="9" fill="#FFF3CD" />
        <ellipse cx="12" cy="12" rx="10" ry="7" fill="#FFE8A1" />
        <ellipse cx="28" cy="12" rx="11" ry="7" fill="#FFE8A1" />
      </svg>
    </div>

    <!-- ====== 星星组 ====== -->
    <!-- 金色大星 -->
    <div class="absolute top-[12%] right-[28%] animate-spin-slow opacity-15">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#FFD166">
        <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
      </svg>
    </div>

    <!-- 天蓝小星 -->
    <div class="absolute bottom-[28%] left-[8%] animate-spin-slow opacity-12 animation-delay-1000">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#7EC8E3">
        <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
      </svg>
    </div>

    <!-- 紫色逆旋星 -->
    <div class="absolute top-[35%] right-[15%] animate-spin-reverse opacity-8">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#E8A0BF">
        <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
      </svg>
    </div>

    <!-- 金色迷你星 -->
    <div class="absolute top-[65%] right-[30%] animate-spin-slow opacity-10 animation-delay-1500">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFD166">
        <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
      </svg>
    </div>

    <!-- ====== 花朵组 ====== -->
    <!-- 粉色花 -->
    <div class="absolute top-[72%] left-[25%] animate-bounce-gentle opacity-15">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" fill="#FFD166" />
        <circle cx="12" cy="5.5" r="4" fill="#FFB3C6" />
        <circle cx="17.5" cy="9.5" r="4" fill="#FFC2D4" />
        <circle cx="16" cy="16" r="4" fill="#FFB3C6" />
        <circle cx="8" cy="16" r="4" fill="#FFC2D4" />
        <circle cx="6.5" cy="9.5" r="4" fill="#FFB3C6" />
      </svg>
    </div>

    <!-- 薄荷绿小花 -->
    <div class="absolute top-[20%] left-[45%] animate-bounce-gentle opacity-10 animation-delay-700">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.5" fill="#FFD166" />
        <circle cx="12" cy="6" r="3.5" fill="#81C995" />
        <circle cx="17" cy="10" r="3.5" fill="#B8FFCF" />
        <circle cx="15" cy="15.5" r="3.5" fill="#81C995" />
        <circle cx="9" cy="15.5" r="3.5" fill="#B8FFCF" />
        <circle cx="7" cy="10" r="3.5" fill="#81C995" />
      </svg>
    </div>

    <!-- 薰衣草迷你花 -->
    <div class="absolute top-[82%] left-[55%] animate-bounce-gentle opacity-8 animation-delay-1200">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2" fill="#FFD166" />
        <circle cx="12" cy="7" r="2.8" fill="#E8A0BF" />
        <circle cx="16" cy="10.5" r="2.8" fill="#E8D0FF" />
        <circle cx="14" cy="15" r="2.8" fill="#E8A0BF" />
        <circle cx="10" cy="15" r="2.8" fill="#E8D0FF" />
        <circle cx="8" cy="10.5" r="2.8" fill="#E8A0BF" />
      </svg>
    </div>

    <!-- ====== 爱心组 ====== -->
    <div class="absolute top-[78%] right-[18%] animate-pulse-cute opacity-10">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF8FAB">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </div>

    <div class="absolute top-[40%] left-[75%] animate-pulse-cute opacity-6 animation-delay-800">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFB3C6">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </div>

    <!-- ====== 彩虹小点缀 ====== -->
    <!-- 左下角彩虹点 -->
    <div class="absolute bottom-[12%] left-[15%] flex gap-1 opacity-8">
      <div class="w-2 h-2 rounded-full bg-red-300 animate-bounce-cute" />
      <div class="w-2 h-2 rounded-full bg-orange-300 animate-bounce-cute animation-delay-100" />
      <div class="w-2 h-2 rounded-full bg-yellow-300 animate-bounce-cute animation-delay-200" />
      <div class="w-2 h-2 rounded-full bg-green-300 animate-bounce-cute animation-delay-300" />
      <div class="w-2 h-2 rounded-full bg-blue-300 animate-bounce-cute animation-delay-400" />
      <div class="w-2 h-2 rounded-full bg-purple-300 animate-bounce-cute animation-delay-500" />
    </div>

    <!-- 右上角小飞机（固定位置装饰） -->
    <div class="absolute top-[5%] right-[45%] opacity-10 animate-float-slow">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#7EC8E3" transform="rotate(-15)">
        <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
// 纯装饰组件，无需逻辑
</script>
