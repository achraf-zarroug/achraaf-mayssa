import { computed, onMounted, onUnmounted, ref } from 'vue';
import type { CountdownState, CountdownUnit } from '@/types/invitation';

function computeRemaining(targetTimestamp: number, nowTimestamp: number): CountdownState {
  const diff = Math.max(0, targetTimestamp - nowTimestamp);

  if (diff === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function formatArabicUnit(
  count: number,
  forms: { singular: string; dual: string; plural: string; many: string },
): string {
  if (count === 1) {
    return forms.singular;
  }
  if (count === 2) {
    return forms.dual;
  }
  if (count >= 3 && count <= 10) {
    return forms.plural;
  }
  return forms.many;
}

export function useCountdown(targetIso: string) {
  const targetTimestamp = Date.parse(targetIso);
  const nowTimestamp = ref<number>(Date.now());
  let intervalId: number | undefined;

  const state = computed<CountdownState>(() =>
    computeRemaining(targetTimestamp, nowTimestamp.value),
  );

  const units = computed<readonly CountdownUnit[]>(() => [
    {
      key: 'days',
      value: String(state.value.days),
      label: formatArabicUnit(state.value.days, {
        singular: 'يوم',
        dual: 'يومان',
        plural: 'أيام',
        many: 'يوماً',
      }),
    },
    {
      key: 'hours',
      value: padTwo(state.value.hours),
      label: formatArabicUnit(state.value.hours, {
        singular: 'ساعة',
        dual: 'ساعتان',
        plural: 'ساعات',
        many: 'ساعة',
      }),
    },
    {
      key: 'minutes',
      value: padTwo(state.value.minutes),
      label: formatArabicUnit(state.value.minutes, {
        singular: 'دقيقة',
        dual: 'دقيقتان',
        plural: 'دقائق',
        many: 'دقيقة',
      }),
    },
    {
      key: 'seconds',
      value: padTwo(state.value.seconds),
      label: formatArabicUnit(state.value.seconds, {
        singular: 'ثانية',
        dual: 'ثانيتان',
        plural: 'ثوانٍ',
        many: 'ثانية',
      }),
    },
  ]);

  onMounted(() => {
    nowTimestamp.value = Date.now();
    intervalId = window.setInterval(() => {
      nowTimestamp.value = Date.now();
    }, 1000);
  });

  onUnmounted(() => {
    if (intervalId !== undefined) {
      window.clearInterval(intervalId);
    }
  });

  return {
    state,
    units,
  };
}
