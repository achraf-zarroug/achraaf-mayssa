<script setup lang="ts">
import { ref } from 'vue';
import cornerBouquetImg from '@/assets/corner-bouquet.jpg';
import { useScrollReveal } from '@/composables/useScrollReveal';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

defineProps<Props>();

const verseRef = ref<HTMLElement | null>(null);
const familyBandRef = ref<HTMLElement | null>(null);

const { isVisible: verseVisible } = useScrollReveal(verseRef);
const { isVisible: familyVisible } = useScrollReveal(familyBandRef);
</script>

<template>
  <div>
    <!-- Panel A: Quranic Verse Editorial Panel (Reference 00:11 - 00:13) -->
    <section
      id="verse"
      ref="verseRef"
      class="scroll-reveal relative overflow-hidden bg-paper px-7 pt-16 pb-44 text-center sm:px-10 sm:pt-20 sm:pb-48"
      :class="{ 'is-visible': verseVisible }"
      aria-label="آية قرآنية كريمة"
    >
      <div class="relative z-10 mx-auto max-w-[390px]">
        <p class="text-xs font-medium tracking-[0.14em] text-bronze">
          ومن آياته
        </p>

        <blockquote
          class="mt-6 font-editorial text-[1.72rem] leading-[2.05] text-espresso sm:text-[1.95rem]"
        >
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا
          وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً
        </blockquote>

        <p class="mt-6 text-xs font-medium tracking-wide text-taupe">
          سورة الروم · الآية 21
        </p>
      </div>

      <!-- Watercolor floral corner bouquet emerging from bottom-left -->
      <img
        :src="cornerBouquetImg"
        alt=""
        aria-hidden="true"
        class="watercolor-blend botanical-float pointer-events-none absolute -bottom-3 -left-3 w-56 select-none sm:w-64"
      />
    </section>

    <!-- Panel B: Deep Espresso-Bronze Family Announcement Band (Reference 00:14 - 00:16) -->
    <section
      ref="familyBandRef"
      class="scroll-reveal relative overflow-hidden bg-bronze-deep p-5 text-ivory sm:p-6"
      :class="{ 'is-visible': familyVisible }"
      aria-labelledby="families-heading"
    >
      <!-- Subtle translucent botanical watermark on deep espresso-bronze -->
      <img
        :src="cornerBouquetImg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-6 -right-8 w-64 -scale-y-100 opacity-[0.09] invert select-none sm:w-72"
      />

      <!-- Crisp Editorial Inner Border Frame -->
      <div
        class="relative z-10 flex flex-col items-center border border-gold-light/30 px-6 py-16 text-center sm:px-9 sm:py-20"
      >
        <p class="text-xs font-medium tracking-[0.16em] text-gold-light">
          {{ event.introLine }}
        </p>

        <h2
          id="families-heading"
          class="mt-5 flex flex-col items-center gap-1 font-editorial text-[1.65rem] leading-snug font-normal text-ivory sm:text-[1.85rem]"
        >
          <span>{{ event.familyOne }}</span>
          <span class="text-sm text-gold-light" aria-hidden="true">{{
            event.familySeparator
          }}</span>
          <span>{{ event.familyTwo }}</span>
        </h2>

        <p class="mt-4 font-editorial text-xl leading-relaxed text-ivory/92 sm:text-2xl">
          {{ event.invitationLine }}
        </p>

        <p class="mt-4 font-calligraphy text-4xl text-gold-light sm:text-[2.75rem]">
          {{ event.coupleDisplay }}
        </p>

        <!-- Fine family signature row -->
        <div
          class="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-gold-light/25 pt-5 text-xs text-ivory/80 sm:text-sm"
        >
          <span>{{ event.familyOne }}</span>
          <span class="text-gold-light" aria-hidden="true">{{ event.familySeparator }}</span>
          <span>{{ event.familyTwo }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
