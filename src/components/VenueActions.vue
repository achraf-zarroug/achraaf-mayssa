<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import cornerBouquetImg from '@/assets/corner-bouquet.jpg';
import EmbossedFrame from '@/components/EmbossedFrame.vue';
import { useScrollReveal } from '@/composables/useScrollReveal';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

const props = defineProps<Props>();

const venueRef = ref<HTMLElement | null>(null);
const notesRef = ref<HTMLElement | null>(null);

const { isVisible: venueVisible } = useScrollReveal(venueRef);
const { isVisible: notesVisible } = useScrollReveal(notesRef);

const copyFeedback = ref<boolean>(false);
const statusAnnouncement = ref<string>('');

let copyTimer: number | undefined;

async function copyVenueAddress(): Promise<void> {
  const address = props.event.venueName;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const textarea = document.createElement('textarea');
    textarea.value = address;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      copied = true;
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (copied) {
    copyFeedback.value = true;
    statusAnnouncement.value = 'تم نسخ عنوان قاعة بلدية جرجيس وسط المدينة';
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyFeedback.value = false;
    }, 2800);
  }
}

onUnmounted(() => {
  window.clearTimeout(copyTimer);
});
</script>

<template>
  <div>
    <!-- Panel A: Ornate Framed Venue & Directions Card (Reference 00:23 - 00:25) -->
    <section
      id="venue"
      ref="venueRef"
      class="scroll-reveal relative overflow-hidden bg-cream/70 px-5 py-14 sm:px-7 sm:py-16"
      :class="{ 'is-visible': venueVisible }"
      aria-labelledby="venue-heading"
    >
      <EmbossedFrame compact :show-corners="false">
        <div class="relative flex flex-col items-center pb-32 text-center sm:pb-36">
          <p class="text-xs font-medium tracking-[0.14em] text-bronze">
            الموقع والخريطة
          </p>

          <h2
            id="venue-heading"
            class="mt-4 font-editorial text-[1.9rem] leading-snug font-bold text-espresso sm:text-[2.15rem]"
          >
            {{ event.venueName }}
          </h2>

          <p class="mt-2 text-sm text-taupe">
            {{ event.venueCity }} · {{ event.dateDisplay }}
          </p>

          <!-- Signature Underlined Google Maps Link (matching reference 00:24) -->
          <a
            :href="event.googleMapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-7 inline-flex items-center gap-2 border-b border-bronze/75 pb-1.5 text-sm font-medium text-espresso transition hover:border-gold-dark hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span>عرض الموقع على الخريطة</span>
            <span aria-hidden="true">↗</span>
          </a>

          <!-- Copy Address Action -->
          <div class="mt-6 flex justify-center">
            <button
              type="button"
              class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/55 bg-paper/95 px-5 py-2.5 text-xs font-medium text-espresso transition hover:border-gold-dark hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              @click="copyVenueAddress"
            >
              <svg
                v-if="!copyFeedback"
                class="h-3.5 w-3.5 text-bronze"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke-linecap="round" />
              </svg>
              <svg
                v-else
                class="h-3.5 w-3.5 text-sage-dark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                aria-hidden="true"
              >
                <path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ copyFeedback ? 'تم نسخ العنوان' : 'نسخ العنوان' }}</span>
            </button>
          </div>

          <!-- Lush Watercolor Roses Bouquet tucked cleanly at bottom-left -->
          <img
            :src="cornerBouquetImg"
            alt=""
            aria-hidden="true"
            class="watercolor-blend pointer-events-none absolute -bottom-10 -left-7 w-52 select-none sm:-bottom-12 sm:-left-9 sm:w-60"
          />
        </div>

        <p class="sr-only" role="status" aria-live="polite">
          {{ statusAnnouncement }}
        </p>
      </EmbossedFrame>
    </section>

    <!-- Panel B: Calm Botanical Sage Guest Details Band (Reference 00:28 - 00:29) -->
    <section
      ref="notesRef"
      class="scroll-reveal relative overflow-hidden bg-sage px-7 py-16 text-center text-ivory sm:px-10 sm:py-20"
      :class="{ 'is-visible': notesVisible }"
      aria-label="ملاحظات لضيوفنا"
    >
      <!-- Subtle translucent top botanical silhouette -->
      <img
        :src="cornerBouquetImg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-8 -left-6 w-56 -scale-y-100 opacity-[0.12] invert select-none sm:w-64"
      />

      <div class="relative z-10 mx-auto max-w-[390px]">
        <div class="border-t border-ivory/25 pt-8">
          <p class="text-xs font-medium tracking-[0.14em] text-gold-light">
            لضيوفنا
          </p>
          <h3 class="mt-2 font-editorial text-2xl font-bold text-ivory sm:text-[1.7rem]">
            تفاصيل صغيرة لراحة أكبر
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-ivory/90 sm:text-[0.95rem]">
            نرجو التكرم بالحضور قبل موعد عقد القران بربع ساعة لمشاركتنا هذه اللحظة المباركة في
            {{ event.venueName }}.
          </p>
        </div>

        <div class="mt-10 border-t border-ivory/25 pt-9">
          <p class="text-xs font-medium tracking-[0.14em] text-gold-light">
            كلمة من القلب
          </p>
          <h3 class="mt-2 font-editorial text-2xl font-bold text-ivory sm:text-[1.7rem]">
            حضوركم أجمل هدية
          </h3>
          <p class="mt-3 font-editorial text-lg leading-relaxed text-ivory/95 sm:text-xl">
            {{ event.closingBlessing }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
