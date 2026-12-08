<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import archWreathImg from '@/assets/arch-wreath.jpg';
import type { EventDetails } from '@/types/invitation';

interface Props {
  event: EventDetails;
}

defineProps<Props>();

const emit = defineEmits<{
  complete: [];
}>();

type CurtainPhase = 'sealed' | 'arch';

const phase = ref<CurtainPhase>('sealed');
const doorsParted = ref<boolean>(false);
const showArchCopy = ref<boolean>(false);

let copyTimer: number | undefined;
let autoFinishTimer: number | undefined;
let touchStartY: number | null = null;

function clearTimers(): void {
  window.clearTimeout(copyTimer);
  window.clearTimeout(autoFinishTimer);
}

function lockScroll(): void {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function unlockScroll(): void {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

function openEnvelope(): void {
  if (phase.value !== 'sealed') {
    return;
  }

  phase.value = 'arch';
  doorsParted.value = true;

  copyTimer = window.setTimeout(() => {
    showArchCopy.value = true;
  }, 380);

  autoFinishTimer = window.setTimeout(() => {
    enterInvitation();
  }, 2900);
}

function enterInvitation(): void {
  clearTimers();
  unlockScroll();
  emit('complete');
}

function handleArchWheel(event: WheelEvent): void {
  if (phase.value === 'arch' && event.deltaY > 10) {
    enterInvitation();
  }
}

function handleArchTouchStart(event: TouchEvent): void {
  if (phase.value === 'arch' && event.touches[0]) {
    touchStartY = event.touches[0].clientY;
  }
}

function handleArchTouchMove(event: TouchEvent): void {
  if (phase.value === 'arch' && touchStartY !== null && event.touches[0]) {
    const deltaY = touchStartY - event.touches[0].clientY;
    if (deltaY > 24) {
      touchStartY = null;
      enterInvitation();
    }
  }
}

onMounted(() => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    emit('complete');
    return;
  }

  lockScroll();
});

onUnmounted(() => {
  clearTimers();
  unlockScroll();
});
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-studio/95 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-label="مقدمة دعوة عقد القران"
  >
    <!-- Centered Folio Frame matching main invitation proportions -->
    <div
      class="relative h-full w-full max-w-[540px] overflow-hidden bg-paper shadow-[0_32px_90px_-28px_rgba(46,36,29,0.28)] sm:border-x sm:border-gold/30"
    >
      <!-- LAYER 1 (Underneath): Arched Botanical Welcome Screen (00:01 -> 00:06) -->
      <div
        class="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#fdfaf6] via-[#faf4ec] to-[#f7efe4] px-6 py-10 text-center sm:py-12"
        @click="phase === 'arch' ? enterInvitation() : undefined"
        @wheel.passive="handleArchWheel"
        @touchstart.passive="handleArchTouchStart"
        @touchmove.passive="handleArchTouchMove"
      >
        <!-- Soft watercolor background washes in corners -->
        <div
          class="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#ead9c3]/45 blur-3xl"
          aria-hidden="true"
        />
        <div
          class="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#e8d6be]/45 blur-3xl"
          aria-hidden="true"
        />

        <!-- Top Bismillah -->
        <p
          class="relative z-10 font-editorial text-xl text-bronze transition duration-700 sm:text-2xl"
          :class="showArchCopy ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'"
        >
          {{ event.invocation }}
        </p>

        <!-- Center Arched Halo + Welcome Typography + Blooming Crescent Wreath -->
        <div class="relative z-10 my-auto flex w-full flex-col items-center">
          <div
            class="relative flex w-[84%] max-w-[330px] flex-col items-center rounded-t-[180px] rounded-b-[48px] bg-gradient-to-b from-[#f3e7d8]/92 via-[#f7eee2]/72 to-transparent px-6 pt-14 pb-28 sm:pt-16 sm:pb-32"
          >
            <p
              class="text-xs font-medium tracking-[0.14em] text-bronze/85 transition delay-100 duration-700"
              :class="showArchCopy ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'"
            >
              {{ event.coupleDisplay }}
            </p>

            <h2
              class="mt-4 font-calligraphy text-[2.75rem] leading-tight text-espresso transition delay-200 duration-700 sm:text-[3.2rem]"
              :class="showArchCopy ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            >
              أنتم مدعوون
            </h2>

            <p
              class="mt-10 font-editorial text-lg text-bronze transition delay-300 duration-700 sm:text-xl"
              :class="showArchCopy ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'"
            >
              لمشاركتنا فرحة العمر
            </p>
          </div>

          <!-- Blooming Crescent Watercolor Wreath overlapping arch base -->
          <img
            :src="archWreathImg"
            alt=""
            aria-hidden="true"
            class="watercolor-blend pointer-events-none -mt-36 w-[88%] max-w-[350px] select-none transition duration-1000"
            :class="doorsParted ? 'translate-y-0 scale-100 opacity-95' : 'translate-y-8 scale-90 opacity-0'"
          />
        </div>

        <!-- Bottom poetic invitation text + Enter CTA -->
        <div
          class="relative z-10 flex flex-col items-center transition delay-500 duration-700"
          :class="showArchCopy ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
        >
          <p class="text-xs text-taupe sm:text-sm">
            بكل الحب، نفتح لكم أبواب فرحتنا
          </p>
          <p class="mt-1 font-editorial text-xl font-bold text-espresso sm:text-2xl">
            ننتظركم لنحتفل معاً
          </p>
          <p class="mt-0.5 text-xs text-taupe">
            بحضوركم تكتمل الحكاية
          </p>

          <button
            type="button"
            class="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/55 bg-paper/90 px-6 py-2.5 text-xs font-medium text-bronze shadow-xs transition hover:border-gold-dark hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm"
            @click.stop="enterInvitation"
          >
            <span>دخول إلى بطاقة الدعوة</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      <!-- LAYER 2 (Foreground): Twin Embossed Envelope Doors + Wax Seal (00:00) -->
      <div
        dir="ltr"
        class="absolute inset-0 z-20 flex"
        :class="phase === 'sealed' ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'"
        @click="openEnvelope"
      >
        <!-- Left Door -->
        <div
          class="envelope-door-surface relative h-full w-1/2 border-r border-gold/30 shadow-[inset_-14px_0_32px_rgba(110,78,46,0.08)] transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          :class="doorsParted ? '-translate-x-[106%]' : 'translate-x-0'"
        >
          <div class="paper-grain absolute inset-0 opacity-75" aria-hidden="true" />
        </div>

        <!-- Right Door -->
        <div
          class="envelope-door-surface relative h-full w-1/2 border-l border-white/60 shadow-[inset_14px_0_32px_rgba(110,78,46,0.08)] transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          :class="doorsParted ? 'translate-x-[106%]' : 'translate-x-0'"
        >
          <div class="paper-grain absolute inset-0 opacity-75" aria-hidden="true" />
        </div>

        <!-- Interactive Wax Seal centered on seam -->
        <div
          dir="rtl"
          class="absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ease-out"
          :class="doorsParted ? 'pointer-events-none scale-90 opacity-0' : 'opacity-100'"
        >
          <button
            type="button"
            class="group flex cursor-pointer flex-col items-center focus-visible:outline-none"
            aria-label="اضغط لفتح بطاقة دعوة عقد قران أشرف وميساء"
            @click.stop="openEnvelope"
          >
            <!-- Sculpted Wax Seal Medallion -->
            <span
              class="wax-seal-surface seal-pulse relative flex h-32 w-32 items-center justify-center rounded-[47%_53%_49%_51%/51%_48%_52%_49%] transition duration-300 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-gold/50 sm:h-36 sm:w-36"
            >
              <!-- Outer embossed wax rim -->
              <span
                class="pointer-events-none absolute inset-2.5 rounded-full border border-bronze/25 shadow-[inset_0_2px_4px_rgba(46,36,29,0.16),0_1px_1px_rgba(255,255,255,0.65)]"
                aria-hidden="true"
              />
              <!-- Inner fine ring -->
              <span
                class="pointer-events-none absolute inset-4 rounded-full border border-white/45"
                aria-hidden="true"
              />

              <!-- Embossed Arabic Monogram inside seal -->
              <span class="relative z-10 flex flex-col items-center text-bronze/90 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
                <span class="font-calligraphy text-2xl leading-none sm:text-[1.75rem]">
                  أ &amp; م
                </span>
                <span class="mt-1.5 text-[10px] font-medium tracking-[0.16em] text-bronze/75">
                  30 · 12 · 2026
                </span>
              </span>
            </span>

            <span
              class="mt-7 rounded-full border border-gold/45 bg-paper/80 px-5 py-2 text-xs font-medium text-bronze shadow-xs backdrop-blur-xs transition group-hover:bg-paper sm:text-sm"
            >
              اضغط على الختم لفتح الدعوة
            </span>
          </button>

          <!-- Discreet Skip option -->
          <button
            type="button"
            class="absolute bottom-8 cursor-pointer text-xs text-taupe/85 underline decoration-gold/60 underline-offset-4 transition hover:text-espresso"
            @click.stop="enterInvitation"
          >
            تخطي المقدمة
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
