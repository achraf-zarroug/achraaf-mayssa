import type { EventDetails } from '@/types/invitation';

export const EVENT_DETAILS: EventDetails = {
  invocation: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  introLine: 'تتشرف عائلتا',
  familyOne: 'محمد وربيعة زروق',
  familySeparator: '✦',
  familyTwo: 'منذر وابتسام ضو',
  invitationLine: 'بدعوتكم لعقد قران ابنيهما',
  groomName: 'أشرف',
  brideName: 'ميساء',
  coupleDisplay: 'أشرف & ميساء',
  dayNumber: '30',
  dateDisplay: 'يوم الأربعاء 30 ديسمبر 2026',
  timeDisplay: 'الساعة 14:00 بعد الزوال',
  venueName: 'قاعة بلدية جرجيس وسط المدينة',
  venueCity: 'جرجيس، تونس',
  closingBlessing: 'حضوركم يشرفنا و دامت أفراحنا و أفراحكم ان شاء الله',
  // Tunisia (Africa/Tunis) observes UTC+1 year-round
  startIso: '2026-12-30T14:00:00+01:00',
  endIso: '2026-12-30T16:00:00+01:00',
  timezone: 'Africa/Tunis',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=قاعة+بلدية+جرجيس+وسط+المدينة',
  schedule: [
    {
      order: '01',
      time: '13:45',
      title: 'استقبال الضيوف والترحيب بالعائلتين',
    },
    {
      order: '02',
      time: '14:00',
      title: 'عقد القران وقراءة الفاتحة',
    },
    {
      order: '03',
      time: '15:00',
      title: 'التهاني والتبريكات والتقاط الصور',
    },
  ],
};
