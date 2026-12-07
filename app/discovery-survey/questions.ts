export type QuestionType = 'short' | 'text' | 'number' | 'radio' | 'checkbox' | 'split';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options?: string[];
  splitFields?: { id: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  /** Short helper shown under the label — explains *why* we ask. */
  why?: string;
}

export interface Section {
  id: string;
  title: string;
  /** Explains the purpose of this section to the respondent. */
  purpose: string;
  questions: Question[];
}

export const surveySections: Section[] = [
  {
    id: 'about',
    title: 'About your hotel',
    purpose:
      'First, the basics. This helps us understand who we are building for — a 60-room city hotel and a 8-room guest house have very different daily realities.',
    questions: [
      {
        id: 'propertyType',
        label: 'What type of property do you run?',
        type: 'radio',
        options: ['Budget hotel / guest house', 'Mid-range hotel', 'Serviced apartments', 'Resort / lodge', 'Other'],
        required: true,
      },
      {
        id: 'roomCount',
        label: 'How many rooms do you have?',
        type: 'number',
        placeholder: 'e.g. 24',
        why: 'An estimate is fine.',
      },
      {
        id: 'role',
        label: 'What is your role?',
        type: 'radio',
        options: ['Owner', 'Manager', 'Front desk / reception', 'Other'],
        required: true,
        why: 'So we know whose perspective we are hearing.',
      },
    ],
  },
  {
    id: 'front-desk',
    title: 'How you run the front desk today',
    purpose:
      'We want to understand how things actually work right now — not how they should work in theory. Walk us through a normal day.',
    questions: [
      {
        id: 'currentSystem',
        label: 'What do you use to manage bookings and room status today?',
        type: 'radio',
        options: ['Paper register / handwritten', 'Spreadsheet (Excel, Google Sheets)', 'Hotel software', 'WhatsApp / phone notes', 'A combination of the above'],
        required: true,
      },
      {
        id: 'softwareName',
        label: 'If you use software, which one?',
        type: 'short',
        placeholder: 'Name of the system',
        why: 'And what made you choose it, if you remember.',
      },
      {
        id: 'stillOnPaper',
        label: 'What do you still do on paper, even though you have a system?',
        type: 'text',
        why: 'The paper is usually where the real problems hide.',
      },
      {
        id: 'roomStatus',
        label: 'How do you know which rooms are free right now?',
        type: 'text',
        placeholder: 'Walk us through it',
      },
      {
        id: 'doubleBooking',
        label: 'When was the last time you had a double booking or gave out an occupied room? What happened?',
        type: 'text',
        why: 'If it has never happened, tell us that too — it is useful to know.',
      },
    ],
  },
  {
    id: 'pain',
    title: 'Daily pain points',
    purpose:
      'This is the most important section. What breaks, what frustrates, what keeps you up. Honest answers here shape what we build first.',
    questions: [
      {
        id: 'powerFailure',
        label: 'When the internet or power fails during a shift, what do you do?',
        type: 'text',
      },
      {
        id: 'dispute',
        label: 'How do you handle a guest who disputes a charge or asks for an old receipt?',
        type: 'text',
      },
      {
        id: 'cashUp',
        label: 'How do you do end-of-day cash reconciliation? How long does it take?',
        type: 'text',
      },
      {
        id: 'moneyMissing',
        label: 'Has money ever gone missing or failed to reconcile at end of day in the last year?',
        type: 'radio',
        options: ['Yes, more than once', 'Yes, once', 'No', 'Prefer not to say'],
        why: 'We ask because this is one of the problems we most want to solve.',
      },
      {
        id: 'annoying',
        label: 'What is the single most annoying part of running the front desk, for you personally?',
        type: 'text',
        placeholder: 'The thing you sigh about every day',
      },
    ],
  },
  {
    id: 'bookings',
    title: 'Where your bookings come from',
    purpose:
      'Guests arrive through different doors. Where yours come from tells us which door to make easier first.',
    questions: [
      {
        id: 'channelSplit',
        label: 'Roughly what share of your guests comes from each channel?',
        type: 'split',
        why: 'Rough numbers are fine — nothing has to add up perfectly.',
        splitFields: [
          { id: 'walkIn', label: 'Walk-in (%)' },
          { id: 'phoneWhatsapp', label: 'Phone / WhatsApp (%)' },
          { id: 'ota', label: 'Booking.com / OTA (%)' },
          { id: 'repeat', label: 'Repeat guests (%)' },
        ],
      },
      {
        id: 'whatsappGoneWrong',
        label: 'Have you ever had a booking taken on WhatsApp or Instagram go wrong (no-show, date confusion)?',
        type: 'radio',
        options: ['Yes, often', 'Yes, sometimes', 'Rarely', 'Never'],
      },
      {
        id: 'paymentMethods',
        label: 'How do most guests pay?',
        type: 'checkbox',
        options: ['Cash', 'Bank transfer', 'Card / POS', 'Online payment link'],
        why: 'Select all that apply.',
      },
      {
        id: 'pendingTransfer',
        label: 'What happens when a guest says they have sent a transfer but it has not landed?',
        type: 'text',
      },
      {
        id: 'otaCommissionKnown',
        label: 'Do you know how much you paid in OTA (Booking.com etc.) commission last month?',
        type: 'radio',
        options: ['Yes (enter amount below)', 'No idea'],
      },
      {
        id: 'otaCommissionAmount',
        label: 'If yes, roughly how much was the commission?',
        type: 'number',
        placeholder: 'Amount in Naira',
      },
    ],
  },
  {
    id: 'money',
    title: 'Money and reporting',
    purpose:
      'Numbers tell you if the month went well. We want to know which numbers matter to you, and how hard they are to get.',
    questions: [
      {
        id: 'goodMonthNumbers',
        label: 'What numbers do you look at to know if the month went well? Where do they come from?',
        type: 'text',
      },
      {
        id: 'reports',
        label: 'Does an owner or head office ask you for reports? How do you produce them, and how long does it take?',
        type: 'text',
      },
      {
        id: 'cashLeak',
        label: 'What is the biggest cash leak in the hotel that you know about but cannot fix?',
        type: 'text',
        why: 'You can stay anonymous in this answer if you prefer.',
      },
    ],
  },
  {
    id: 'spending',
    title: 'Tools and spending',
    purpose:
      'We are trying to price this honestly. What you already pay, and what a real fix is worth to you, is the most useful data we can get.',
    questions: [
      {
        id: 'monthlySpend',
        label: 'What do you pay for monthly besides salaries and utilities (software, security, subscriptions)? Roughly how much?',
        type: 'text',
      },
      {
        id: 'worthPerMonth',
        label: 'If a tool made your front desk noticeably faster, what would it be worth per month?',
        type: 'number',
        placeholder: 'Amount in Naira',
        why: 'There is no right answer. A rough figure is more useful to us than a polite one.',
      },
      {
        id: 'approver',
        label: 'Who would have to approve buying a new system for the hotel?',
        type: 'radio',
        options: ['Me (I own / I decide)', 'The owner, not me', 'Head office / group', 'Multiple people'],
      },
    ],
  },
  {
    id: 'closing',
    title: 'Last one — the important one',
    purpose:
      'If we could only build one thing, this answer decides what it is. Then you are done.',
    questions: [
      {
        id: 'oneFix',
        label: 'If you could fix ONE thing about how you run this place tomorrow, what would it be?',
        type: 'text',
        required: true,
        placeholder: 'Anything at all — the messier the answer, the more useful it is',
      },
      {
        id: 'contact',
        label: 'May we contact you to talk further?',
        type: 'short',
        placeholder: 'Phone or email (optional)',
        why: 'Completely optional. Leave it blank and your response stays anonymous.',
      },
    ],
  },
];
