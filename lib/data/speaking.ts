export type SpeakingEvent = {
  event: string;
  organizer: string;
  topic: string;
  date: string;
  platform: string;
  role: string;
  image?: string;
  /** CSS object-position for the 16:10 crop, so tall posters keep their title and faces. */
  imagePosition?: string;
};

export const speakingEvents: SpeakingEvent[] = [
  {
    event: 'The Navon Klub — 2nd Cohort',
    organizer: 'The Navon Klub',
    topic: 'Problem Selection (Pain vs Vibes)',
    date: '27 June 2026',
    platform: 'Google Meet',
    role: 'Facilitator',
    image: '/speaking/navonklub.jpg',
  },
  {
    event: 'PennyWise',
    organizer: 'Pennyvest',
    topic: 'Is Hardwork Enough to Become Wealthy Today?',
    date: '19 March 2026',
    platform: 'X Spaces',
    role: 'Speaker',
    image: '/speaking/pennywise.jpg',
    imagePosition: '50% 35%',
  },
  {
    event: 'The OpenUp Series',
    organizer: 'The Productant',
    topic: 'Humans Behind the Tech: What it Really Takes to Build with AI, AR/VR and IoT',
    date: '26 April 2025',
    platform: 'X Spaces',
    role: 'Speaker',
    image: '/speaking/openup.jpg',
    imagePosition: '50% 30%',
  },
  {
    event: 'Cabalversity',
    organizer: 'FoundersCabal',
    topic: 'Securing Your Startup Software Infrastructure',
    date: '01 July 2023',
    platform: 'X Spaces',
    role: 'Speaker',
    image: '/speaking/cabalversity.jpg',
    imagePosition: '50% 40%',
  },
];
