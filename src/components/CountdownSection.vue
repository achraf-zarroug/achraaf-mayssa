<script setup lang="ts">
import { ref } from 'vue';
import topBlossomsImg from '@/assets/top-blossoms.jpg';
import { useCountdown } from '@/composables/useCountdown';
import { useScrollReveal } from '@/composables/useScrollReveal';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

const props = defineProps<Props>();

const duaRef = ref<HTMLElement | null>(null);
const countdownRef = ref<HTMLElement | null>(null);

const { isVisible: duaVisible } = useScrollReveal(duaRef);
const { isVisible: countdownVisible } = useScrollReveal(countdownRef);
const { state, units } = useCountdown(props.event.startIso);
</script>

<template>
  <div>
    <!-- Panel A: Prophetic Blessing Calligraphy (Reference 00:30) -->
    <section
      ref="duaRef"
      class="scroll-reveal bg-paper px-7 py-16 text-center sm:px-10 sm:py-20"
      :class="{ 'is-visible': duaVisible }"
      aria-label="دعاء مباركة للعروسين"
    >
      <p class="text-xs font-medium tracking-[0.14em] text-bronze">
        دعاؤكم لنا
      </p>
      <p
        class="mx-auto mt-5 max-w-[380px] font-editorial text-[1.75rem] leading-[2.05] text-espresso sm:text-[2rem]"
      >
        بَارَكَ اللَّهُ لَكُمَا، وَبَارَكَ عَلَيْكُمَا، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
      </p>
    </section>

    <!-- Panel B: Minimalist Hairline Countdown under Drooping Blossoms (Reference 00:31) -->
    <section
      id="countdown"
      ref="countdownRef"
      class="scroll-reveal relative overflow-hidden bg-cream/90 px-5 pt-32 pb-16 text-center sm:px-7 sm:pt-36 sm:pb-20"
      :class="{ 'is-visible': countdownVisible }"
      aria-labelledby="countdown-heading"
    >
      <!-- Drooping watercolor blossom branches draping across top edge -->
      <img
        :src="topBlossomsImg"
        alt=""
        aria-hidden="true"
        class="watercolor-blend pointer-events-none absolute inset-x-0 top-0 w-full object-cover object-top select-none"
      />

      <div class="relative z-10">
        <h2
          id="countdown-heading"
          class="font-editorial text-xl font-bold text-bronze sm:text-2xl"
        >
          باقي على فرحتنا
        </h2>

        <!-- Four Ultra-Clean Vertical-Divider Editorial Columns (matching reference 00:31) -->
        <div
          v-if="!state.isComplete"
          class="mx-auto mt-8 grid max-w-[420px] grid-cols-4 divide-x divide-x-reverse divide-gold/45"
          role="timer"
          aria-live="off"
        >
          <div
            v-for="unit in units"
            :key="unit.key"
            class="flex flex-col items-center justify-center px-1.5 py-1 sm:px-3"
          >
            <div class="flex h-12 items-center justify-center sm:h-14">
              <Transition name="digit-roll" mode="out-in">
                <span
                  :key="unit.value"
                  class="font-editorial text-[2.25rem] leading-none font-normal text-espresso tabular-nums sm:text-[2.75rem]"
                  dir="ltr"
                >
                  {{ unit.value }}
                </span>
              </Transition>
            </div>
            <span class="mt-2.5 text-xs font-medium text-taupe sm:text-[0.82rem]">
              {{ unit.label }}
            </span>
          </div>
        </div>

        <div v-else class="mt-7">
          <p class="font-editorial text-2xl font-bold text-bronze">
            حلّ اليوم المبارك
          </p>
          <p class="mt-1 text-sm text-taupe">
            بارك الله لأشرف وميساء وجمع بينهما في خير
          </p>
        </div>

        <p class="mt-7 text-xs text-taupe/90">
          {{ event.dateDisplay }} · {{ event.timeDisplay }}
        </p>
      </div>
    </section>
  </div>
</template>
