export interface ScheduleStep {
  readonly order: string;
  readonly time: string;
  readonly title: string;
}

export interface EventDetails {
  readonly invocation: string;
  readonly introLine: string;
  readonly familyOne: string;
  readonly familySeparator: string;
  readonly familyTwo: string;
  readonly invitationLine: string;
  readonly groomName: string;
  readonly brideName: string;
  readonly coupleDisplay: string;
  readonly dayNumber: string;
  readonly dateDisplay: string;
  readonly timeDisplay: string;
  readonly venueName: string;
  readonly venueCity: string;
  readonly closingBlessing: string;
  readonly startIso: string;
  readonly endIso: string;
  readonly timezone: string;
  readonly googleMapsUrl: string;
  readonly schedule: readonly ScheduleStep[];
}

export interface CountdownUnit {
  readonly key: 'days' | 'hours' | 'minutes' | 'seconds';
  readonly value: string;
  readonly label: string;
}

export interface CountdownState {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly isComplete: boolean;
}
