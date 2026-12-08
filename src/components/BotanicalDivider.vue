<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg';
}

withDefaults(defineProps<Props>(), {
  size: 'md',
});
</script>

<template>
  <div
    class="mx-auto flex items-center justify-center gap-3 text-gold"
    :class="{
      'max-w-[12rem]': size === 'sm',
      'max-w-[18rem]': size === 'md',
      'max-w-[24rem]': size === 'lg',
    }"
    aria-hidden="true"
  >
    <span class="h-px flex-1 bg-gradient-to-l from-gold/65 via-gold/25 to-transparent" />
    <svg class="h-5 w-14 shrink-0 text-gold" viewBox="0 0 64 20" fill="none">
      <path
        d="M4 10H21M43 10H60"
        stroke="currentColor"
        stroke-width="0.9"
        stroke-opacity="0.65"
        stroke-linecap="round"
      />
      <path
        d="M32 3C34.2 6.8 36.8 8.6 41 10C36.8 11.4 34.2 13.2 32 17C29.8 13.2 27.2 11.4 23 10C27.2 8.6 29.8 6.8 32 3Z"
        fill="#FAF6F0"
        stroke="currentColor"
        stroke-width="1"
      />
      <circle cx="32" cy="10" r="2" fill="currentColor" />
      <path
        d="M17 10C15 7.2 12 6.5 10 8.2C11.8 10 14.5 10.6 17 10Z"
        fill="currentColor"
        fill-opacity="0.35"
      />
      <path
        d="M47 10C49 7.2 52 6.5 54 8.2C52.2 10 49.5 10.6 47 10Z"
        fill="currentColor"
        fill-opacity="0.35"
      />
    </svg>
    <span class="h-px flex-1 bg-gradient-to-r from-gold/65 via-gold/25 to-transparent" />
  </div>
</template>
