export interface HiddenWish {
  id: string;
  label: string;
  icon: 'star' | 'heart';
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  message: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  note: string;
  stage: string;
}

export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  note: string;
  objectPosition: string;
  isCameo?: boolean;
  tilt: number;
}

export const FEATURED_MEMORIES: MemoryPhoto[] = [
  {
    id: 'mem-1',
    src: '/images/memories/jaspreet-01.jpg',
    title: 'Quiet Grace',
    subtitle: 'Frame 01 · Keepsake',
    note: 'A calm, warm smile that lights up the quietest moments.',
    objectPosition: '50% 22%',
    tilt: -2.2,
  },
  {
    id: 'mem-2',
    src: '/images/memories/jaspreet-02.jpg',
    title: 'Radiant Joy',
    subtitle: 'Frame 02 · Keepsake',
    note: 'Effortless brightness and laughter worth keeping close.',
    objectPosition: '50% 20%',
    tilt: 1.6,
  },
  {
    id: 'mem-3',
    src: '/images/memories/jaspreet-03.jpg',
    title: 'Rose & Charm',
    subtitle: 'Frame 03 · Keepsake',
    note: 'Soft colors, red blooms, and timeless poise.',
    objectPosition: '50% 56%',
    isCameo: true,
    tilt: -1.4,
  },
  {
    id: 'mem-4',
    src: '/images/memories/jaspreet-04.jpg',
    title: 'Cherished Moment',
    subtitle: 'Frame 04 · Keepsake',
    note: 'A favorite snapshot saved for your special day.',
    objectPosition: '50% 18%',
    tilt: 2.1,
  },
];

export const SEALED_LETTER = {
  salutation: 'Dearest Jaspreet,',
  dateLabel: 'A Birthday Keepsake',
  paragraphs: [
    'Today is a quiet celebration of the warmth, grace, and light you bring into the spaces around you.',
    'May this new year unfold like cherry blossoms after dusk — softly, generously, and in its own unhurried rhythm. May it hand you mornings filled with calm, conversations that make time disappear, and dreams that arrive even brighter than you pictured them.',
    'Never doubt how deeply meaningful the little things you do are, or how effortless your presence makes it for others to feel seen and encouraged.',
    'Here is to new chapters worth savoring, laughter that echoes past midnight, and every gentle wonder waiting just ahead of you.',
  ],
  closing: 'Wishing you the very happiest birthday,',
  signature: 'With warmth & starlight',
};

export const GIFT_KEEPSAKE = {
  badge: 'Unwrapped for Jaspreet',
  title: 'A Little Box of Wishes',
  message:
    'Inside this ribboned box are four things you can never have too much of: quiet joy on ordinary days, courage for every bold leap, people who celebrate your heart as loudly as your milestones, and soft moments of peace whenever you need them.',
  footnote: 'Keep this glow close all year long.',
};

export const HIDDEN_WISHES: HiddenWish[] = [
  {
    id: 'w1',
    label: 'North Star',
    icon: 'star',
    x: 16,
    y: 26,
    title: 'Steady Light',
    message: 'May you always trust the quiet compass inside you — it knows the way to what truly belongs to you.',
  },
  {
    id: 'w2',
    label: 'Sakura Heart',
    icon: 'heart',
    x: 34,
    y: 52,
    title: 'Soft Strength',
    message: 'There is a rare beauty in staying gentle while staying strong. Never trade that kindness away.',
  },
  {
    id: 'w3',
    label: 'Golden Spark',
    icon: 'star',
    x: 48,
    y: 22,
    title: 'Unexpected Joy',
    message: 'May this year surprise you with small, unmistakable reminders that good things are already on their way.',
  },
  {
    id: 'w4',
    label: 'Evening Glow',
    icon: 'heart',
    x: 63,
    y: 44,
    title: 'Room to Breathe',
    message: 'I hope you always find unhurried evenings, warm playlists, and moments where nothing is asked of you.',
  },
  {
    id: 'w5',
    label: 'Crescent Wish',
    icon: 'star',
    x: 80,
    y: 24,
    title: 'Bold Horizons',
    message: 'May every goal you have quietly whispered to yourself begin to open like a wide, golden sky.',
  },
  {
    id: 'w6',
    label: 'Lavender Drift',
    icon: 'heart',
    x: 24,
    y: 74,
    title: 'Genuine Laughter',
    message: 'Here is to the kind of laughter that leaves your cheeks aching and makes any room feel like home.',
  },
  {
    id: 'w7',
    label: 'Velvet Star',
    icon: 'star',
    x: 54,
    y: 76,
    title: 'Deep Peace',
    message: 'May you sleep peacefully knowing you are doing more than enough, and that your best chapters are still ahead.',
  },
  {
    id: 'w8',
    label: 'Dawn Heart',
    icon: 'heart',
    x: 82,
    y: 66,
    title: 'Endless Bloom',
    message: 'Just like sakura in spring, may you always keep blooming — beautifully, bravely, and entirely as yourself.',
  },
];

export const FINAL_UNLOCKED_MESSAGE = {
  eyebrow: 'The Final Star',
  title: 'For Everything You Are, Jaspreet',
  message:
    'You found every hidden star in this little night sky. If there is one wish that rises above all the rest today, it is this: may your coming year be gentler, brighter, and fuller of love than every year before it. Happy Birthday, Jaspreet — you deserve the magic.',
};

export const SURPRISE_WISHES: string[] = [
  'May your coffee be warm, your evenings be peaceful, and your heart always feel at home.',
  'Here is to a year where the right doors open effortlessly and the right people stay close.',
  'May you laugh softly at yesterday’s worries and smile wide at tomorrow’s promises.',
  'Every great chapter begins with a single spark — may this birthday be yours.',
  'Wishing you golden-hour light on every ordinary afternoon this year.',
  'May you always feel celebrated — not just on your birthday, but in the quiet days between.',
  'Here is to soft music, clear skies, brave choices, and unforgettable serenity.',
  'May the kindness you put into the world find its way back to you tenfold.',
  'Take a deep breath and look how far you have come — you have so much to be proud of.',
  'May your dreams never feel too big, and your quiet moments never feel too small.',
  'Wishing you fresh beginnings wrapped in lavender skies and champagne light.',
  'Happy Birthday, Jaspreet — may every wish you make tonight bloom right on time.',
];

export const SAKURA_ART_FRAMES: GalleryFrame[] = [
  {
    id: 'sakura-1',
    src: '/images/sakura-buds.jpg',
    title: 'Quiet Promise',
    subtitle: 'Chapter I · Twilight Buds',
    note: 'Before every blossom opens, there is a gentle season of quiet gathering. May this year honor every seed you have planted.',
    stage: 'Botanical Study 01',
  },
  {
    id: 'sakura-2',
    src: '/images/sakura-lantern.jpg',
    title: 'Warm Lantern Light',
    subtitle: 'Chapter II · Golden Dusk',
    note: 'Soft golden light against midnight plum — a wish for warmth, comfort, and radiant evenings throughout the year.',
    stage: 'Botanical Study 02',
  },
  {
    id: 'sakura-3',
    src: '/images/sakura-moonlit.jpg',
    title: 'Under the Crescent Moon',
    subtitle: 'Chapter III · Full Bloom',
    note: 'Fully open under a starry sky — celebrating your courage to grow, dream, and shine in your own unmistakable way.',
    stage: 'Botanical Study 03',
  },
  {
    id: 'sakura-4',
    src: '/images/keepsake-bouquet.jpg',
    title: 'Ribboned Keepsake',
    subtitle: 'Chapter IV · Lavender & Rose',
    note: 'Tied with champagne silk — a gentle reminder that beauty lives in the small, thoughtful details of every day.',
    stage: 'Keepsake Study 04',
  },
];

export const CHAPTERS = [
  { id: 'hero', label: 'Celebration' },
  { id: 'letter', label: 'The Letter' },
  { id: 'gift', label: 'The Gift' },
  { id: 'wishes', label: 'Hidden Stars' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'cake', label: 'Make a Wish' },
  { id: 'finale', label: 'Dedication' },
] as const;
