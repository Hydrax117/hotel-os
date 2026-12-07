export type QuestionType = 'short' | 'text' | 'number' | 'radio' | 'checkbox' | 'split';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options?: string[];
  splitFields?: { id: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  help?: string;
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export const surveySections: Section[] = [
  {
    id: 'about',
    title: 'About your hotel',
    questions: [
      {
        id: 'propertyType',
        label: 'What type of property do you run?',
        type: 'radio',
        options: ['Budget hotel / guest house', 'Mid-range hotel', 'Serviced apartments', 'Resort / lodge', 'Other'],
        required: true,
      },
      { id: 'roomCount', label: 'How many rooms do you have?', type: 'number', placeholder: 'e.g. 24' },
      {
        id: 'role',
        label: 'What is your role?',
        type: 'radio',
        options: ['Owner', 'Manager', 'Front desk / reception', 'Other'],
        required: true,
      },
    ],
  },
  {
    id: 'front-desk',
    title: 'How you run the front desk today',
    questions: [
      {
        id: 'currentSystem',
        label: 'What do you use to manage bookings and room status today?',
        type: 'radio',
        options: ['Paper register / handwritten', 'Spreadsheet (Excel, Google Sheets)', 'Hotel software', 'WhatsApp / phone notes', 'A combination of the above'],
        required: true,
      },
      { id: 'softwareName', label: 'If you use software, which one?', type: 'short', placeholder: 'Name of the system' },
      { id: 'stillOnPaper', label: 'What do you still do on paper, even though you have a system?', type: 'text' },
      { id: 'roomStatus', label: 'How do you know which rooms are free right now?', type: 'text', placeholder: 'Walk us through it' },
      { id: 'doubleBooking', label: 'When was the last time you had a double booking or gave out an occupied room? What happened?', type: 'text' },
    ],
  },
  {
    id: 'pain',
    title: 'Daily pain points',
    questions: [
      { id: 'powerFailure', label: 'When the internet or power fails during a shift, what do you do?', type: 'text' },
      { id: 'dispute', label: 'How do you handle a guest who disputes a charge or asks for an old receipt?', type: 'text' },
      { id: 'cashUp', label: 'How do you do end-of-day cash reconciliation? How long does it take?', type: 'text' },
      {
        id: 'moneyMissing',
        label: 'Has money ever gone missing or failed to reconcile at end of day in the last year?',
        type: 'radio',
        options: ['Yes, more than once', 'Yes, once', 'No', 'Prefer not to say'],
      },
      { id: 'annoying', label: 'What is the single most annoying part of running the front desk, for you personally?', type: 'text' },
    ],
  },
  {
    id: 'bookings',
    title: 'Where your bookings come from',
    questions: [
      {
        id: 'channelSplit',
        label: 'Roughly what share of your guests comes from each channel? (estimates are fine)',
        type: 'split',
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
      },
      { id: 'pendingTransfer', label: 'What happens when a guest says they have sent a transfer but it has not landed?', type: 'text' },
      {
        id: 'otaCommissionKnown',
        label: 'Do you know how much you paid in OTA (Booking.com etc.) commission last month?',
        type: 'radio',
        options: ['Yes (enter amount below)', 'No idea'],
      },
      { id: 'otaCommissionAmount', label: 'If yes, roughly how much was the commission?', type: 'number', placeholder: 'Amount in Naira' },
    ],
  },
  {
    id: 'money',
    title: 'Money and reporting',
    questions: [
      { id: 'goodMonthNumbers', label: 'What numbers do you look at to know if the month went well? Where do they come from?', type: 'text' },
      { id: 'reports', label: 'Does an owner or head office ask you for reports? How do you produce them, and how long does it take?', type: 'text' },
      { id: 'cashLeak', label: 'What is the biggest cash leak in the hotel that you know about but cannot fix?', type: 'text' },
    ],
  },
  {
    id: 'spending',
    title: 'Tools and spending',
    questions: [
      { id: 'monthlySpend', label: 'What do you pay for monthly besides salaries and utilities (software, security, subscriptions)? Roughly how much?', type: 'text' },
      { id: 'worthPerMonth', label: 'If a tool made your front desk noticeably faster, what would it be worth per month?', type: 'number', placeholder: 'Amount in Naira' },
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
    questions: [
      {
        id: 'oneFix',
        label: 'If you could fix ONE thing about how you run this place tomorrow, what would it be?',
        type: 'text',
        required: true,
      },
      { id: 'contact', label: 'May we contact you to talk further? Leave a phone number or email if yes.', type: 'short', placeholder: 'Phone or email (optional)' },
    ],
  },
];
