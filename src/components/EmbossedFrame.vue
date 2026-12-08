<script setup lang="ts">
interface Props {
  compact?: boolean;
  showCorners?: boolean;
}

withDefaults(defineProps<Props>(), {
  compact: false,
  showCorners: true,
});
</script>

<template>
  <div
    class="stationery-surface relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]"
    :class="compact ? 'p-3 sm:p-4' : 'p-3.5 sm:p-5 md:p-6'"
  >
    <!-- Subtle cotton-paper grain overlay -->
    <div
      class="paper-grain pointer-events-none absolute inset-0 opacity-60"
      aria-hidden="true"
    />

    <!-- Soft ambient light wash -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/75 via-white/25 to-transparent"
      aria-hidden="true"
    />

    <!-- Embossed botanical corner flourishes -->
    <template v-if="showCorners">
      <!-- Top-right corner (RTL start) -->
      <svg
        class="botanical-float pointer-events-none absolute top-3 right-3 h-20 w-20 text-gold/75 sm:top-4 sm:right-4 sm:h-28 sm:w-28 md:h-32 md:w-32"
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M126 14C94 16 66 28 46 50C30 68 20 92 16 124"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
        <path
          d="M114 26C92 30 74 42 60 58"
          stroke="currentColor"
          stroke-width="0.9"
          stroke-linecap="round"
          stroke-opacity="0.7"
        />
        <!-- Embossed ivory & gold floral petals -->
        <path
          d="M96 22C94 12 104 6 112 12C116 18 108 26 96 22Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          d="M72 32C64 24 68 14 78 16C84 20 82 30 72 32Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.95"
        />
        <path
          d="M49 52C38 48 36 37 46 34C54 35 56 45 49 52Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.95"
        />
        <path
          d="M32 76C22 76 18 66 26 60C34 58 39 67 32 76Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <path
          d="M23 102C14 104 10 96 16 89C23 86 29 94 23 102Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.85"
        />
        <!-- Delicate inner blossom -->
        <circle cx="105" cy="35" r="5" fill="#F3ECE1" stroke="currentColor" stroke-width="0.9" />
        <circle cx="105" cy="35" r="1.7" fill="currentColor" />
        <circle cx="59" cy="58" r="2.2" fill="currentColor" fill-opacity="0.65" />
        <circle cx="38" cy="86" r="1.8" fill="currentColor" fill-opacity="0.55" />
      </svg>

      <!-- Top-left corner (mirrored horizontally) -->
      <svg
        class="botanical-float-slow pointer-events-none absolute top-3 left-3 h-20 w-20 -scale-x-100 text-gold/75 sm:top-4 sm:left-4 sm:h-28 sm:w-28 md:h-32 md:w-32"
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M126 14C94 16 66 28 46 50C30 68 20 92 16 124"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
        <path
          d="M114 26C92 30 74 42 60 58"
          stroke="currentColor"
          stroke-width="0.9"
          stroke-linecap="round"
          stroke-opacity="0.7"
        />
        <path
          d="M96 22C94 12 104 6 112 12C116 18 108 26 96 22Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          d="M72 32C64 24 68 14 78 16C84 20 82 30 72 32Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.95"
        />
        <path
          d="M49 52C38 48 36 37 46 34C54 35 56 45 49 52Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.95"
        />
        <path
          d="M32 76C22 76 18 66 26 60C34 58 39 67 32 76Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <path
          d="M23 102C14 104 10 96 16 89C23 86 29 94 23 102Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.85"
        />
        <circle cx="105" cy="35" r="5" fill="#F3ECE1" stroke="currentColor" stroke-width="0.9" />
        <circle cx="105" cy="35" r="1.7" fill="currentColor" />
        <circle cx="59" cy="58" r="2.2" fill="currentColor" fill-opacity="0.65" />
        <circle cx="38" cy="86" r="1.8" fill="currentColor" fill-opacity="0.55" />
      </svg>

      <!-- Bottom-right subtle corner -->
      <svg
        class="pointer-events-none absolute right-3 bottom-3 h-16 w-16 -scale-y-100 text-gold/55 sm:right-4 sm:bottom-4 sm:h-24 sm:w-24"
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M124 18C94 21 68 33 50 53C36 69 27 90 23 118"
          stroke="currentColor"
          stroke-width="1.1"
          stroke-linecap="round"
        />
        <path
          d="M88 26C86 16 95 11 103 16C106 22 99 29 88 26Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <path
          d="M54 50C44 46 43 37 51 35C58 36 60 44 54 50Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <circle cx="72" cy="40" r="2" fill="currentColor" fill-opacity="0.6" />
      </svg>

      <!-- Bottom-left subtle corner -->
      <svg
        class="pointer-events-none absolute bottom-3 left-3 h-16 w-16 -scale-x-100 -scale-y-100 text-gold/55 sm:bottom-4 sm:left-4 sm:h-24 sm:w-24"
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M124 18C94 21 68 33 50 53C36 69 27 90 23 118"
          stroke="currentColor"
          stroke-width="1.1"
          stroke-linecap="round"
        />
        <path
          d="M88 26C86 16 95 11 103 16C106 22 99 29 88 26Z"
          fill="#FAF6F0"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <path
          d="M54 50C44 46 43 37 51 35C58 36 60 44 54 50Z"
          fill="#F3ECE1"
          stroke="currentColor"
          stroke-width="0.9"
        />
        <circle cx="72" cy="40" r="2" fill="currentColor" fill-opacity="0.6" />
      </svg>
    </template>

    <!-- Double-hairline inner stationery border -->
    <div
      class="relative rounded-[1.25rem] border border-gold/35 bg-paper/45 backdrop-blur-[1px] sm:rounded-[1.6rem]"
      :class="compact ? 'px-5 py-7 sm:px-8 sm:py-9' : 'px-5 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16'"
    >
      <div
        class="pointer-events-none absolute inset-1.5 rounded-[1rem] border border-gold/18 sm:inset-2 sm:rounded-[1.25rem]"
        aria-hidden="true"
      />
      <div class="relative z-10">
        <slot />
      </div>
    </div>
  </div>
</template>
