<script setup lang="ts">
import { ref } from 'vue';
import ClosingBlessing from '@/components/ClosingBlessing.vue';
import CountdownSection from '@/components/CountdownSection.vue';
import HeroInvitation from '@/components/HeroInvitation.vue';
import OpeningCurtain from '@/components/OpeningCurtain.vue';
import ScheduleMonolithSection from '@/components/ScheduleMonolithSection.vue';
import VenueActions from '@/components/VenueActions.vue';
import VerseAndFamiliesSection from '@/components/VerseAndFamiliesSection.vue';
import { EVENT_DETAILS } from '@/data/event';

const navLinks = [
  { href: '#invitation', label: 'الدعوة' },
  { href: '#schedule', label: 'الموعد' },
  { href: '#venue', label: 'المكان' },
  { href: '#countdown', label: 'العد التنازلي' },
] as const;

const showCurtain = ref<boolean>(true);
const curtainKey = ref<number>(0);
const heroRevealKey = ref<number>(0);

function handleCurtainComplete(): void {
  showCurtain.value = false;
  heroRevealKey.value += 1;
}

function handleReplayIntro(): void {
  window.scrollTo({ top: 0, behavior: 'instant' });
  curtainKey.value += 1;
  showCurtain.value = true;
}
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip sm:py-6">
    <!-- Wax-Seal Twin-Door Opening & Arched Welcome Curtain -->
    <Transition name="curtain-dissolve">
      <OpeningCurtain
        v-if="showCurtain"
        :key="curtainKey"
        :event="EVENT_DETAILS"
        @complete="handleCurtainComplete"
      />
    </Transition>

    <!-- Floating Minimalist Pill Navigation (shown smoothly after opening curtain) -->
    <Transition name="toast-fade">
      <header
        v-if="!showCurtain"
        class="pointer-events-none fixed inset-x-0 top-3 z-40 px-3"
      >
        <nav
          aria-label="التنقل السريع"
          class="pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-0.5 rounded-full border border-gold/35 bg-paper/88 px-2 py-1.5 shadow-[0_12px_30px_-14px_rgba(46,36,29,0.22)] backdrop-blur-md sm:gap-1.5 sm:px-3"
        >
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-espresso/85 transition hover:bg-cream hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-3 sm:text-xs"
          >
            {{ link.label }}
          </a>
        </nav>
      </header>
    </Transition>

    <!-- Centered Vertical Editorial Invitation Folio (full-bleed on mobile, framed folio on desktop) -->
    <div
      class="invitation-folio relative mx-auto w-full max-w-[540px] overflow-hidden sm:rounded-[2rem] sm:border sm:border-gold/30"
    >
      <main>
        <HeroInvitation :key="heroRevealKey" :event="EVENT_DETAILS" />
        <VerseAndFamiliesSection :event="EVENT_DETAILS" />
        <ScheduleMonolithSection :event="EVENT_DETAILS" />
        <VenueActions :event="EVENT_DETAILS" />
        <CountdownSection :event="EVENT_DETAILS" />
      </main>

      <ClosingBlessing
        :event="EVENT_DETAILS"
        @replay-intro="handleReplayIntro"
      />
    </div>
  </div>
</template>
