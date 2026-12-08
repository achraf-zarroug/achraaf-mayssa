<script setup lang="ts">
import BotanicalDivider from '@/components/BotanicalDivider.vue';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

defineProps<Props>();

const emit = defineEmits<{
  replayIntro: [];
}>();
</script>

<template>
  <footer class="bg-paper px-6 pt-12 pb-16 text-center sm:px-9">
    <BotanicalDivider size="sm" />

    <!-- Exact Verbatim Closing Blessing -->
    <p class="mx-auto mt-7 max-w-[380px] font-editorial text-xl leading-relaxed font-bold text-espresso sm:text-2xl">
      {{ event.closingBlessing }}
    </p>

    <p class="mt-5 font-calligraphy text-3xl text-bronze">
      {{ event.coupleDisplay }}
    </p>

    <p class="mt-2.5 text-xs text-taupe">
      {{ event.dateDisplay }} · {{ event.timeDisplay }} · {{ event.venueName }}
    </p>

    <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
      <a
        href="#invitation"
        class="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-4 py-2 text-xs font-medium text-bronze transition hover:border-gold-dark hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span aria-hidden="true">↑</span>
        <span>العودة إلى الأعلى</span>
      </a>

      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/35 bg-paper px-4 py-2 text-xs font-medium text-taupe transition hover:border-gold-dark hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        @click="emit('replayIntro')"
      >
        <span aria-hidden="true">✦</span>
        <span>إعادة عرض مقدمة الدعوة</span>
      </button>
    </div>
  </footer>
</template>
