export interface Objection {
  key: string;
  label: string;
  acknowledge: string;
  followUp: string;
  deeperFollowUp?: string;
  note?: string; // guidance for the rep, not read aloud
}

export const OBJECTIONS: Objection[] = [
  {
    key: 'not_interested',
    label: 'Not interested',
    acknowledge: 'Understood.',
    followUp: 'Before I let you go, how do you currently handle vehicles when a need does come up?',
    deeperFollowUp:
      'Fair enough. Is that because you already have a process you like, or because there is simply no need right now?',
  },
  {
    key: 'all_set',
    label: 'We are all set',
    acknowledge: 'Good to hear.',
    followUp: 'What does that setup look like for you today?',
  },
  {
    key: 'too_small',
    label: 'We are too small',
    acknowledge: "That's completely fine.",
    followUp: 'How many vehicles are you currently running?',
    deeperFollowUp: 'When you eventually need another one, who handles the process?',
  },
  {
    key: 'send_email',
    label: 'Send me an email',
    acknowledge: 'Absolutely.',
    followUp: 'What would be most useful for me to include?',
    note: 'Gather name, email, vehicle type, current process, timing, main concern. Then secure a specific follow-up day/time — email alone is not a complete next step.',
  },
  {
    key: 'pay_cash',
    label: 'We pay cash',
    acknowledge: 'That makes sense.',
    followUp: 'What makes cash the best fit for the business?',
    deeperFollowUp: 'Would it ever be useful to compare the cash purchase against keeping more of that cash available?',
    note: 'Do not claim financing automatically saves money.',
  },
  {
    key: 'use_bank',
    label: 'We use our bank',
    acknowledge: 'Makes sense.',
    followUp: 'What do you like about how your bank handles it?',
    deeperFollowUp: 'Does that process move fast enough when you need a vehicle quickly?',
  },
  {
    key: 'have_vendor',
    label: 'We already have a vendor',
    acknowledge: 'That makes sense.',
    followUp: 'What do you value most about them?',
    deeperFollowUp: 'Would having a backup source be useful when availability or timing becomes an issue?',
  },
  {
    key: 'already_lease',
    label: 'We already lease',
    acknowledge: 'Good to know.',
    followUp: 'What do you like most about the current program?',
    deeperFollowUp: 'Is there anything you wish worked differently?',
  },
  {
    key: 'just_bought',
    label: 'We just bought one',
    acknowledge: 'Nice.',
    followUp: 'What did you buy?',
    deeperFollowUp: 'When do you think the next one could come up?',
  },
  {
    key: 'no_need_now',
    label: 'We do not need anything right now',
    acknowledge: 'Understood.',
    followUp: 'When do you think that could realistically change?',
  },
  {
    key: 'call_later',
    label: 'Call back later',
    acknowledge: 'No problem.',
    followUp: 'What day and time usually works best?',
    note: 'Do not accept a vague callback — save the exact date and time.',
  },
  {
    key: 'busy',
    label: 'I am busy',
    acknowledge: 'No problem.',
    followUp: 'When would be a better time for a five-minute call?',
    note: 'Require a specific day and time.',
  },
  {
    key: 'selling',
    label: 'We are selling the business',
    acknowledge: 'Got it.',
    followUp: 'Are you still planning to operate the current fleet until the sale?',
    note: 'Do not make unsupported claims about a lease increasing business value or being transferable.',
  },
  {
    key: 'price_only',
    label: 'Price is all that matters',
    acknowledge: 'That is fair — price matters.',
    followUp: 'What else has mattered in past vehicle decisions, even if price was the deciding factor?',
  },
  {
    key: 'only_used',
    label: 'We only buy used',
    acknowledge: 'Got it.',
    followUp: 'What do you look for to know a used unit is a safe buy?',
  },
  {
    key: 'keep_forever',
    label: 'We keep vehicles forever',
    acknowledge: 'Makes sense.',
    followUp: 'What finally tells you it is time to let one go?',
  },
  {
    key: 'not_right_person',
    label: 'I am not the right person',
    acknowledge: 'No problem.',
    followUp: 'Who normally handles that, and is there a good way to reach them?',
  },
  {
    key: 'other',
    label: 'Other',
    acknowledge: 'Understood.',
    followUp: "What's on your mind about it?",
  },
];

export function getObjection(key: string): Objection | undefined {
  return OBJECTIONS.find((o) => o.key === key);
}
