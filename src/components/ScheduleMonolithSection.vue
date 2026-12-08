<script setup lang="ts">
import { ref } from 'vue';
import { useScrollReveal } from '@/composables/useScrollReveal';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

defineProps<Props>();

const sectionRef = ref<HTMLElement | null>(null);
const { isVisible } = useScrollReveal(sectionRef);
</script>

<template>
  <section
    id="schedule"
    ref="sectionRef"
    class="scroll-reveal bg-paper px-6 py-16 text-center sm:px-9 sm:py-20"
    :class="{ 'is-visible': isVisible }"
    aria-labelledby="schedule-heading"
  >
    <!-- Editorial Header (Reference 00:16 - 00:17) -->
    <p class="text-xs font-medium tracking-[0.14em] text-bronze">
      موعدنا مع الفرح
    </p>
    <h2
      id="schedule-heading"
      class="mt-2 font-editorial text-3xl font-bold text-espresso sm:text-[2.15rem]"
    >
      يوم عقد القران
    </h2>

    <!-- Giant Sculptural Date Monolith Panel (Reference 00:17) -->
    <div
      class="mt-8 rounded-2xl bg-cream/85 px-6 py-11 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
    >
      <p
        class="font-editorial text-[5.25rem] leading-none font-normal text-espresso tabular-nums sm:text-[6rem]"
        dir="ltr"
      >
        {{ event.dayNumber }}
      </p>
      <p class="mt-4 font-editorial text-xl font-bold text-bronze sm:text-2xl">
        {{ event.dateDisplay }}
      </p>
      <p class="mt-1.5 text-sm font-medium text-taupe">
        {{ event.timeDisplay }}
      </p>
    </div>

    <!-- Minimalist Numbered Event Schedule List (Reference 00:18 - 00:19) -->
    <ol class="mt-9 divide-y divide-gold/25 border-t border-b border-gold/25 text-right">
      <li
        v-for="step in event.schedule"
        :key="step.order"
        class="flex items-center justify-between gap-4 py-5"
      >
        <div class="flex items-baseline gap-3.5">
          <span class="font-editorial text-sm font-bold text-gold-dark tabular-nums" dir="ltr">
            {{ step.time }}
          </span>
          <span class="text-sm font-medium text-espresso sm:text-base">
            {{ step.title }}
          </span>
        </div>
        <span class="font-editorial text-xs text-taupe/75 tabular-nums" dir="ltr">
          {{ step.order }}
        </span>
      </li>
    </ol>
  </section>
</template>
