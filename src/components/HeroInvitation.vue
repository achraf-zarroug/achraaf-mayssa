<script setup lang="ts">
import heroFloralFrameImg from '@/assets/hero-floral-frame.jpg';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

defineProps<Props>();
</script>

<template>
  <section
    id="invitation"
    class="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-ivory px-6 pt-24 pb-9 text-center sm:min-h-[820px] sm:px-8 sm:pt-28 sm:pb-11"
  >
    <!-- Full-bleed painterly watercolor floral frame -->
    <img
      :src="heroFloralFrameImg"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
    />

    <!-- Soft central luminous ivory vignette so Arabic typography stays razor-sharp -->
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_82%_58%_at_50%_47%,rgba(253,251,248,0.92)_0%,rgba(250,246,240,0.52)_64%,transparent_100%)]"
      aria-hidden="true"
    />

    <!-- Top-to-Center Editorial Typography -->
    <div class="relative z-10 my-auto flex w-full max-w-[380px] flex-col items-center">
      <!-- Exact Opening Invocation -->
      <p
        class="hero-reveal font-editorial text-lg text-bronze sm:text-xl"
        style="--delay: 80ms"
      >
        {{ event.invocation }}
      </p>

      <!-- Proper Arabic Invitation Order: تتشرف عائلتا -> محمد وربيعة زروق ✦ منذر وابتسام ضو -> بدعوتكم لعقد قران ابنيهما -->
      <div
        class="hero-reveal mt-4 flex flex-col items-center"
        style="--delay: 170ms"
      >
        <p class="text-xs font-medium tracking-wide text-taupe sm:text-sm">
          {{ event.introLine }}
        </p>

        <div class="mt-1.5 flex flex-col items-center gap-0.5 font-editorial text-lg leading-snug font-bold text-espresso sm:text-[1.28rem]">
          <span>{{ event.familyOne }}</span>
          <span class="py-0.5 text-xs leading-none text-gold" aria-hidden="true">{{
            event.familySeparator
          }}</span>
          <span>{{ event.familyTwo }}</span>
        </div>

        <p class="mt-2.5 text-sm font-medium text-bronze sm:text-[0.95rem]">
          {{ event.invitationLine }}
        </p>
      </div>

      <!-- Monumental Calligraphic Couple Names (exact: أشرف & ميساء) -->
      <h1
        class="hero-reveal mt-5 flex items-baseline justify-center gap-3 font-calligraphy text-[2.95rem] leading-[1.25] font-normal text-espresso sm:gap-4 sm:text-[3.75rem]"
        style="--delay: 280ms"
      >
        <span>{{ event.groomName }}</span>
        <span
          class="gold-shimmer-text font-editorial text-[2.2rem] italic sm:text-[2.75rem]"
          >{{ ' ' }}&amp;{{ ' ' }}</span
        >
        <span>{{ event.brideName }}</span>
      </h1>

      <!-- Minimalist Hairline + Diamond Ornament -->
      <div
        class="hero-reveal my-5 flex w-44 items-center justify-center gap-3 text-gold"
        style="--delay: 360ms"
        aria-hidden="true"
      >
        <span class="h-px flex-1 bg-gradient-to-l from-gold/70 to-transparent" />
        <span class="text-xs text-bronze">✦</span>
        <span class="h-px flex-1 bg-gradient-to-r from-gold/70 to-transparent" />
      </div>

      <!-- Frosted Translucent Event Details Card -->
      <div
        class="hero-reveal frosted-ivory-card w-full rounded-[1.5rem] px-5 py-4.5 text-center sm:px-6 sm:py-5"
        style="--delay: 460ms"
      >
        <p class="font-editorial text-lg font-bold text-espresso sm:text-[1.2rem]">
          {{ event.dateDisplay }}
        </p>
        <p class="mt-1 text-sm font-medium text-bronze">
          {{ event.timeDisplay }}
        </p>

        <div class="mx-auto my-2.5 h-px w-20 bg-gold/35" aria-hidden="true" />

        <p class="text-sm font-medium text-espresso/90">
          {{ event.venueName }}
        </p>
      </div>
    </div>

    <!-- Bottom Frosted Pill Scroll CTA -->
    <a
      href="#verse"
      class="hero-reveal frosted-ivory-card relative z-10 mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium text-espresso transition duration-200 hover:-translate-y-0.5 hover:border-gold-dark hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm"
      style="--delay: 560ms"
    >
      <span>اكتشفوا التفاصيل</span>
      <span class="text-bronze" aria-hidden="true">↓</span>
    </a>
  </section>
</template>
