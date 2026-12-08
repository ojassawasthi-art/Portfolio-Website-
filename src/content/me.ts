export type SpeakerIndex = 0 | 1 | 2;

export type BubbleStickerKey =
  | 'pasta'
  | 'kites'
  | 'shutter-half'
  | 'phone-burst'
  | 'locked-hanger'
  | 'shirt-rack'
  | 'message-petals'
  | 'tool-belt'
  | 'shutter-down'
  | 'overflowing-boxes'
  | 'paper-cranes'
  | 'seedling'
  | 'maze-brain'
  | 'two-books'
  | 'echo-rings'
  | 'sealed-envelope'
  | 'footprints'
  | 'lit-window'
  | 'receipt'
  | 'shirt-hanger'
  | 'checklist'
  | 'laptop-brackets'
  | 'megaphone'
  | 'balance-scale'
  | 'school-bell'
  | 'textbook-stack'
  | 'pencil-ruler'
  | 'speech-balloons';

export interface GossipBubble {
  id: string;
  speaker: SpeakerIndex;
  text: string;
  sticker?: BubbleStickerKey;
  isQuote?: boolean;
  isSecret?: boolean;
  sourceTag?: boolean;
  hasPortfolioDoor?: boolean;
  scrollToId?: string;
  chapter?: number;
}

export interface BookLink {
  label: string;
  url: string;
}

export interface BookItem {
  id: string;
  title: string;
  platform: string;
  releaseDate?: string;
  description: string;
  buyUrl?: string;
  links: BookLink[];
  palette: {
    cover: string;
    accent: string;
    ink: string;
    arch: string;
  };
}

export interface CertificatePatch {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
  credentialId?: string;
  color: string;
  textColor: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  kind: 'external' | 'portfolio' | 'email';
  copyValue?: string;
  signColor: string;
  signText: string;
}

export const me = {
  siteUrl: 'https://ojas-nukkad.vercel.app',
  seo: {
    title: 'Ojas Awasthi | Personal Website',
    description:
      'The personal website of Ojas Awasthi from Lucknow: his story, books, interests and ways to reach him.',
    ogImage: '/og-image.png',
  },
  name: 'Ojas Awasthi',
  firstName: 'Ojas',
  lastName: 'Awasthi',
  hindiName: 'ओजस अवस्थी',
  location: 'Lucknow, India',
  tagline: 'Builder, writer and student from Lucknow.',
  heroLine: 'Chai pe aao, kahani suno.',
  roles: [
    'web developer',
    'digital marketer',
    'published author',
    'investor',
    'B.Com student',
    'Company Secretary (CS) aspirant',
  ],
  photo: '/images/ojas.jpg',
  photoAlt: 'Ojas Awasthi',
  photoFallback: 'OA',

  opening: {
    devanagariTop: 'स्वागत',
    markerMid: 'Nahi Karoge',
    devanagariBottom: 'हमारा',
    questionMark: '?',
    afterWelcome: 'Swagat hai, aao andar!',
    buttonLabel: 'Swagat hai!',
    buttonAriaLabel: 'Enter the site',
    skipAriaLabel: 'Skip intro',
  },

  chugliHeading: {
    latin: 'Aao Chugli Karein',
    devanagari: 'आओ चुगली करें',
  },

  sectionTitles: {
    kahani: 'Kahani',
    kaam: 'Kaam',
    padhai: 'Padhai',
    kitaabein: 'Kitaabein',
    tamge: 'Tamge',
    playlist: 'Dil ki Playlist',
    pasand: 'Jo Pasand Hai',
    khidki: 'Khuli Khidki',
    raaste: 'Raaste',
  },

  navSections: [
    { id: 'hero', label: 'Ojas Awasthi' },
    { id: 'chugli', label: 'Aao Chugli Karein' },
    { id: 'kahani', label: 'Kahani' },
    { id: 'kaam', label: 'Kaam' },
    { id: 'padhai', label: 'Padhai' },
    { id: 'kitaabein', label: 'Kitaabein' },
    { id: 'tamge', label: 'Tamge' },
    { id: 'playlist', label: 'Dil ki Playlist' },
    { id: 'pasand', label: 'Jo Pasand Hai' },
    { id: 'khidki', label: 'Khuli Khidki' },
    { id: 'raaste', label: 'Raaste' },
  ],

  linksSlogan: 'Aaye ho toh kahani sunke jaana.',

  stickerWords: [
    'Shh!',
    'Arre waah',
    'Aur sun',
    'Sach mein?',
    'Chai break',
    'Bas itna hi?',
    'Nahi nahi, aur hai',
    'Kisi ko mat batana',
    'Take 2',
    'Page turn',
    'Volume up',
    'Dheere dheere',
    'Seedha dil se',
    'Leave a mark',
    "Don't rush",
    'Go with the flow',
    'Ruko zara',
    'Ab batao',
    'Paas aao',
    'Kya baat hai',
    'Mast',
    'Sahi hai',
    'Pehle chai',
    'Source: khud Ojas',
  ] as const,

  ticker: [
    'Pehle chai',
    'Phir kahani',
    'Shh, raaz hai',
    'Aur sun',
    'Seedha dil se',
    'Dheere dheere',
    'Take 2',
    'Volume up',
  ],

  quotes: [
    "This isn't the end of me building things. Just the end of this one.",
    "Don't rush. Go with the flow. Leave a mark.",
  ],

  kahani: [
    {
      id: 'K1',
      speaker: 1,
      text: 'Arre sunn, ye Ojas hai na? School fest mein pasta ka stall lagaya tha. Aur bech bhi diya!',
      sticker: 'pasta',
      sourceTag: true,
      chapter: 1,
    },
    {
      id: 'K2',
      speaker: 0,
      text: 'Phir class 10 mein hi school ke ek dost ke saath dukaan kholne ka plan bana liya.',
      sticker: 'kites',
    },
    {
      id: 'K3',
      speaker: 2,
      text: 'Pehle naam rakha Shutter&Co. Baad mein ban gaya VAXN.',
      sticker: 'shutter-half',
    },
    {
      id: 'K4',
      speaker: 1,
      text: 'Pehle orders kahan se aaye? Instagram se. ₹1,500 ke ads chalaye, DM mein orders aaye, aur phir bhej diye.',
      sticker: 'phone-burst',
      sourceTag: true,
    },
    {
      id: 'K5',
      speaker: 0,
      text: 'Kyun shuru kiya? Kyunki luxury kapde mehngi keematon ke peeche band the. Bhai ko ye bilkul pasand nahi aaya.',
      sticker: 'locked-hanger',
      chapter: 2,
    },
    {
      id: 'K6',
      speaker: 2,
      text: 'Plan simple tha: dropshipping aur thrifted luxury pieces ka mix. Premium shirts, tees, menswear. Phir bas grinding.',
      sticker: 'shirt-rack',
    },
    {
      id: 'K7',
      speaker: 1,
      text: 'Hazaaron sales hui. Har taraf se log DM karke batate, kapde kitne pasand aaye. Usse aaj bhi yakeen nahi hota.',
      sticker: 'message-petals',
      sourceTag: true,
    },
    {
      id: 'K8',
      speaker: 0,
      text: 'SEO, hosting, promotions: sab usne khud sambhala.',
      sticker: 'tool-belt',
    },
    {
      id: 'K9',
      speaker: 2,
      text: 'Aur phir ek din usne khud dukaan band kar di. Flop nahi hui, bhai.',
      sticker: 'shutter-down',
      chapter: 3,
    },
    {
      id: 'K10',
      speaker: 1,
      text: 'Godown ki jagah kam padne lagi, aur kuch retailers aur thrift suppliers ki quality girne lagi.',
      sticker: 'overflowing-boxes',
    },
    {
      id: 'K11',
      speaker: 0,
      text: "I'd rather close it myself than watch it turn into something I'm not proud of.",
      isQuote: true,
      sourceTag: true,
    },
    {
      id: 'K12',
      speaker: 2,
      text: 'Aasaan nahi tha. Par usse pata tha ki sahi hai. Jaate jaate bola: To everybody who supported VAXN since day one, thank you. You made these four years worth something.',
      sticker: 'paper-cranes',
    },
    {
      id: 'K13',
      speaker: 1,
      text: "Aur ye bhi: This isn't the end of me building things. Just the end of this one.",
      sticker: 'seedling',
    },
    {
      id: 'K14',
      speaker: 0,
      text: 'Ab uska naya keeda: psychology aur human behaviour. Researchers, research papers, authors, sabse seekha.',
      sticker: 'maze-brain',
      chapter: 4,
    },
    {
      id: 'K15',
      speaker: 2,
      text: 'Usi se do kitaabein nikal aayi.',
      sticker: 'two-books',
    },
    {
      id: 'K16',
      speaker: 1,
      text: "Echoes of Love ka naam kaise aaya? Bas random. Some things in life don't have a meaning. They just happen, within the mind or through your willingness.",
      sticker: 'echo-rings',
      sourceTag: true,
    },
    {
      id: 'K17',
      speaker: 0,
      text: 'Ek raaz: ek dream dukaan ya cafe. Kya hai, kaisa hai? Kisi ko nahi batana!',
      sticker: 'sealed-envelope',
      isSecret: true,
      chapter: 5,
    },
    {
      id: 'K18',
      speaker: 2,
      text: "Zindagi ka funda: Don't rush. Go with the flow. Leave a mark.",
      sticker: 'footprints',
    },
    {
      id: 'K19',
      speaker: 1,
      text: 'Aakhir mein sapna simple hai: settle hona, jeena, aur pyaar karna. Apne liye, apne parivaar ke liye, future ke liye.',
      sticker: 'lit-window',
      sourceTag: true,
    },
  ] as GossipBubble[],

  kaam: [
    {
      id: 'W1',
      speaker: 0,
      text: 'Job title? Founder. VAXN Fashion, The Vaxn Store. Sep 2020 se Apr 2024 tak, yaani 3 saal 8 mahine, Lucknow mein.',
      sticker: 'receipt',
    },
    {
      id: 'W2',
      speaker: 1,
      text: 'Kaam: premium shirts, tees aur menswear, dropshipping aur thrifted luxury pieces ke saath.',
      sticker: 'shirt-hanger',
    },
    {
      id: 'W3',
      speaker: 2,
      text: 'Skills ki list: startups, research, SEO, hosting aur promotions.',
      sticker: 'checklist',
    },
    {
      id: 'W4',
      speaker: 0,
      text: 'Ab? Freelance web developer. Websites banata hai.',
      sticker: 'laptop-brackets',
    },
    {
      id: 'W5',
      speaker: 1,
      text: 'Digital marketing mein bhi haath saaf kar raha hai. HubSpot Academy certified.',
      sticker: 'megaphone',
    },
    {
      id: 'W6',
      speaker: 2,
      text: 'Finance side? NISM Series XXI-A Securities Market Foundation certificate bhi hai.',
      sticker: 'balance-scale',
    },
    {
      id: 'W7',
      speaker: 0,
      text: 'Kaam dekhna hai? Portfolio khula hai.',
      hasPortfolioDoor: true,
    },
  ] as GossipBubble[],

  padhai: [
    {
      id: 'P1',
      speaker: 0,
      text: "School: St. Xavier's High School. Apr 2017 se Mar 2026, 12th tak.",
      sticker: 'school-bell',
    },
    {
      id: 'P2',
      speaker: 1,
      text: 'Ab University of Lucknow mein B.Com: Accounting and Finance and E-commerce. Aug 2026 se.',
      sticker: 'textbook-stack',
    },
    {
      id: 'P3',
      speaker: 2,
      text: 'Saath mein Company Secretary (CS) exams ki taiyaari bhi chal rahi hai. Abhi CS aspirant hai.',
      sticker: 'pencil-ruler',
    },
    {
      id: 'P4',
      speaker: 0,
      text: 'Certificates: HubSpot (Apr 2026), HP LIFE Data Science and Analytics (Jul 2026), NISM Series XXI-A (Apr 2026). Neeche tamge dekho.',
      scrollToId: 'tamge',
    },
    {
      id: 'P5',
      speaker: 1,
      text: 'Languages: English aur French, full professional.',
      sticker: 'speech-balloons',
    },
  ] as GossipBubble[],

  books: [
    {
      id: 'manipulation',
      title: 'Mastering the Art of Manipulation: Psychology behind Manipulation',
      platform: 'Amazon Kindle',
      releaseDate: '27 March 2026',
      description:
        'A comprehensive study of how psychological frameworks can be used to navigate professional challenges, build authority and master the nuances of persuasion.',
      buyUrl: 'https://a.co/d/0c7YPkxV',
      links: [{ label: 'Amazon Kindle', url: 'https://a.co/d/0c7YPkxV' }],
      palette: {
        cover: '#17205E',
        accent: '#FFC800',
        ink: '#F6EBD3',
        arch: '#00A6A6',
      },
    },
    {
      id: 'echoes',
      title: 'The Echoes of Love',
      platform: 'Amazon and Google Play Books',
      description: 'A book by Ojas Awasthi.',
      buyUrl: '',
      links: [
        {
          label: 'Amazon',
          url: 'https://www.amazon.in/s?k=The+Echoes+of+Love+Ojas+Awasthi',
        },
        {
          label: 'Google Play Books',
          url: 'https://play.google.com/store/search?q=The%20Echoes%20of%20Love%20Ojas%20Awasthi&c=books',
        },
      ],
      palette: {
        cover: '#7A1534',
        accent: '#FF8A00',
        ink: '#F6EBD3',
        arch: '#D7A92C',
      },
    },
  ] as BookItem[],

  certificates: [
    {
      id: 'hubspot',
      title: 'Digital Marketing',
      issuer: 'HubSpot Academy',
      date: 'Apr 2026',
      url: 'https://app-na2.hubspot.com/academy/achievements/5czcf8hb/en/1/ojas-awasthi/digital-marketing',
      color: '#E8401C',
      textColor: '#F6EBD3',
    },
    {
      id: 'hplife',
      title: 'Data Science and Analytics',
      issuer: 'HP LIFE',
      date: 'Jul 2026',
      url: 'https://www.life-global.org/certificate/aac4e2bf-629f-454d-aae2-36d3f8e7b3ae',
      color: '#17205E',
      textColor: '#F6EBD3',
    },
    {
      id: 'nism',
      title: 'Securities Market Foundation',
      issuer: 'NISM Series XXI-A',
      date: 'Apr 2026',
      credentialId: 'NISM20260000393507-001',
      color: '#1D5C45',
      textColor: '#F6EBD3',
    },
  ] as CertificatePatch[],

  playlistCopy: 'I love music. I love movies.',

  interests: [
    'corporate governance',
    'digital strategy',
    'human psychology',
    'law',
    'finance',
    'marketing',
    'web development',
    'music',
    'movies',
    'Company Secretary exam preparation',
  ],

  languages: [
    { name: 'English', level: 'full professional' },
    { name: 'French', level: 'full professional' },
  ],

  extraStories: [] as GossipBubble[],

  portfolio: {
    label: 'My portfolio',
    blurb: 'Kaam dekhna hai? Mera portfolio khula hai.',
    url: 'https://ojasawasthii.vercel.app',
  },

  email: 'ojassawasthi@gmail.com',

  links: [
    {
      id: 'portfolio',
      label: 'My portfolio',
      url: 'https://ojasawasthii.vercel.app',
      kind: 'portfolio',
      signColor: '#FFC800',
      signText: '#1B1220',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ojassawasthi',
      kind: 'external',
      signColor: '#52C7FF',
      signText: '#1B1220',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/_ojas0001_',
      kind: 'external',
      signColor: '#FF2E93',
      signText: '#F6EBD3',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      url: 'https://t.me/ojasawasthiiii',
      kind: 'external',
      signColor: '#7BE0B5',
      signText: '#1B1220',
    },
    {
      id: 'newsletter',
      label: 'Newsletter',
      url: 'https://ojas-newsletter.beehiiv.com/subscribe',
      kind: 'external',
      signColor: '#FF8A00',
      signText: '#1B1220',
    },
    {
      id: 'email',
      label: 'ojassawasthi@gmail.com',
      url: 'mailto:ojassawasthi@gmail.com',
      kind: 'email',
      copyValue: 'ojassawasthi@gmail.com',
      signColor: '#F6EBD3',
      signText: '#1B1220',
    },
  ] as SocialLinkItem[],

  footerNote: 'No cookies. No tracking.',

  ui: {
    skipToContent: 'Skip to content',
    copiedToast: 'Copied!',
    copyLabel: 'Copy',
    copyEmailAria: 'Copy email address',
    copyCredentialAria: 'Copy credential ID',
    openNavAria: 'Open destination board',
    closeNavAria: 'Close destination board',
    backToTopAria: 'Back to top',
    backToTopLabel: 'Top',
    soundOnLabel: 'Volume up',
    soundOffLabel: 'Mute',
    cycleColorAria: 'Cycle colours',
    clapBoardAria: 'Clap Take 2',
    portraitCycleAria: 'Tap to change frame colour',
    viewCertificateLabel: 'View',
    tamgeJumpLabel: 'Tamge',
    notFoundTitle: '404',
    notFoundHome: 'Ojas Awasthi',
    lucknowTimeLabel: 'Lucknow, India',
  },
} as const;
