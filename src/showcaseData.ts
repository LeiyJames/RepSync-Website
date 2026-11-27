export interface FeatureHighlight {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  badge: string;
  accent: 'emerald' | 'sky' | 'amber' | 'rose' | 'violet';
  iconName:
    | 'activity'
    | 'qr'
    | 'cpu'
    | 'dumbbell'
    | 'calendar'
    | 'trophy';
}

export interface MembershipPlan {
  id: string;
  name: string;
  durationLabel: string;
  pricePhp: number;
  monthlyEquivalent: number;
  badge?: string;
  highlighted?: boolean;
  description: string;
  features: string[];
}

export interface InstallStep {
  step: string;
  title: string;
  detail: string;
  note?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const apkEnv = import.meta.env.VITE_APK_DOWNLOAD_URL?.trim();
export const APK_DOWNLOAD_PATH = apkEnv || '/downloads/RepSync.apk';
export const APK_FILE_NAME = 'RepSync.apk';

export const APP_STATS = [
  { value: '30s', label: 'Rotating TOTP QR Pass', detail: 'Screenshot-proof entry' },
  { value: '13', label: 'Muscle Groups Tracked', detail: '467-mesh 3D anatomy map' },
  { value: '< 2s', label: 'Kiosk Check-In Sync', detail: 'QR & RFID floor updates' },
  { value: '100%', label: 'Offline Ready', detail: 'Local log & check-in queue' },
] as const;

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'floor-telemetry',
    eyebrow: 'LIVE FLOOR INTELLIGENCE',
    title: 'Occupancy & Quiet-Time Forecasts',
    description:
      'Check how crowded your gym is before you lace up. See active lifters by split, hourly congestion windows, and real-time machine availability.',
    bullets: [
      'Live branch headcount & Low / Moderate / Busy / Full tags',
      'Equipment directory with operational status & smart swaps',
      'Hourly crowd curves to time squat racks & benches',
    ],
    badge: 'TAB 1 & 2',
    accent: 'emerald',
    iconName: 'activity',
  },
  {
    id: 'dynamic-qr',
    eyebrow: 'ANTI-SCREENSHOT ENTRY',
    title: '30-Second Rotating QR Pass',
    description:
      'Left your RFID keyfob at home? Flash your RFC 6238 TOTP QR pass at the front desk kiosk—refreshes every 30 seconds for zero-fraud entry.',
    bullets: [
      'Cryptographic 6-digit TOTP code synced with kiosk',
      '1-tap split declaration (Push, Pull, Legs, Cardio, Full Body)',
      'Offline check-in queue syncs automatically once back online',
    ],
    badge: 'TOTP AUTH',
    accent: 'sky',
    iconName: 'qr',
  },
  {
    id: 'muscle-recovery',
    eyebrow: 'BIOMETRIC TELEMETRY',
    title: 'Interactive 3D Muscle Recovery Map',
    description:
      'Built with a 467-mesh 3D anatomical model mapped to 13 muscle groups. Automatically scores fatigue from your logged sessions and suggests your freshest split.',
    bullets: [
      'Rotate & inspect Front/Back muscle heat or split zones',
      'Per-muscle readiness score with manual soreness override',
      'Recommends optimal next session (e.g., Pull/Legs when Chest is fatigued)',
    ],
    badge: '3D ANATOMY',
    accent: 'rose',
    iconName: 'cpu',
  },
  {
    id: 'workout-logger',
    eyebrow: 'ACTIVE SESSION ENGINE',
    title: 'Workout Logger, Rest Timer & PRs',
    description:
      'Log sets, reps, and weights in kg or lb with automatic rest countdowns, form safety cues, and a PR Trophy Case tracking estimated 1RM.',
    bullets: [
      'Preset & custom split templates with instant rest timer',
      'Exercise library with form checklists & machine alternatives',
      'PR Trophy Case with progression badges & history notes',
    ],
    badge: 'KG / LB',
    accent: 'amber',
    iconName: 'dumbbell',
  },
  {
    id: 'calendar-coach',
    eyebrow: 'PLANNING & FLOOR GUIDANCE',
    title: 'Training Calendar & Coach Blueprint',
    description:
      'Map out your month with routine presets that preserve completed sessions, swap occupied equipment live, and trigger a 1-tap spotter beacon.',
    bullets: [
      'Month & Agenda habit calendar with split-color badges',
      'Traffic-aware exercise swaps when racks are full',
      'One-tap floor Spotter Beacon & form check prompts',
    ],
    badge: 'PLANNER',
    accent: 'violet',
    iconName: 'calendar',
  },
  {
    id: 'community-pass',
    eyebrow: 'COMMUNITY & BILLING',
    title: 'Leaderboard, Events & IRON Pass',
    description:
      'Climb consistency streaks and Big 3 (500kg Club) rankings, RSVP to 5K Fun Runs and clinics, and manage renewals with GCash, Maya, or PayMongo.',
    bullets: [
      'Consistency streaks, Big 3 standings & monthly challenges',
      'Event QR passes for Fun Runs, lifting meets & clinics',
      'Instant pass renewal receipts & JSON/CSV data export',
    ],
    badge: 'IRON ACTIVE',
    accent: 'emerald',
    iconName: 'trophy',
  },
];

export const RECOVERY_MUSCLES = [
  { name: 'Chest (Pectorals)', readiness: 34, status: 'Fatigued', note: 'Heavy bench volume 18h ago' },
  { name: 'Triceps & Front Delts', readiness: 48, status: 'Recovering', note: 'Secondary push fatigue' },
  { name: 'Lats & Upper Back', readiness: 96, status: 'Fresh', note: 'Optimal for Pull session' },
  { name: 'Quads & Glutes', readiness: 91, status: 'Fresh', note: 'Fully recovered' },
  { name: 'Biceps & Rear Delts', readiness: 89, status: 'Fresh', note: 'Ready for high intensity' },
  { name: 'Core & Calves', readiness: 84, status: 'Ready', note: 'Good for accessory work' },
] as const;

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-1m',
    name: 'Monthly Flex',
    durationLabel: '1 Month Pass',
    pricePhp: 1499,
    monthlyEquivalent: 1499,
    description: 'Full IRON ACTIVE gym access and RepSync mobile app with flexible month-to-month renewal.',
    features: [
      'RepSync Android Companion App included free',
      'Dynamic 30-second QR pass + RFID keyfob sync',
      'Live floor occupancy, 3D recovery map & PR tracking',
      'Pay via GCash, Maya, PayMongo Card, or Front Desk Cash',
    ],
  },
  {
    id: 'plan-3m',
    name: 'Quarterly Grind',
    durationLabel: '3 Months Bundle',
    pricePhp: 4047,
    monthlyEquivalent: 1349,
    badge: 'SAVE 10%',
    highlighted: true,
    description: 'Our most popular member pass for consistent lifters locking in a 12-week training block.',
    features: [
      'Everything in Monthly Flex across participating branches',
      '₱150/mo effective savings vs standard monthly renewal',
      'Up to 14 freeze days per cycle via Member Profile',
      'Stackable with ₱200 monthly challenge & WELCOME200 credits',
    ],
  },
  {
    id: 'plan-6m',
    name: 'Half-Year Iron',
    durationLabel: '6 Months Bundle',
    pricePhp: 7645,
    monthlyEquivalent: 1274,
    badge: 'SAVE 15%',
    description: 'Maximum savings for year-round athletes with multi-branch access and official e-receipts.',
    features: [
      'Everything in Quarterly Grind with 15% bundled discount',
      'Multi-branch check-ins (Makati, Mandaluyong & BGC)',
      'Priority RSVP for free workshops & 5K Fun Run events',
      'Downloadable JSON/CSV workout logs & official receipts',
    ],
  },
];

export const ANDROID_INSTALL_STEPS: InstallStep[] = [
  {
    step: '01',
    title: 'Tap "Download RepSync APK"',
    detail:
      'Tap the download button to save RepSync.apk directly onto your Android phone (Android 6.0 / API 23 or higher).',
    note: 'Direct APK download — no Play Store account required.',
  },
  {
    step: '02',
    title: 'Open the Downloaded APK',
    detail:
      'When the download finishes, tap "Open" in your browser notification—or open RepSync.apk from your phone’s Files / Downloads folder.',
    note: 'Android prompts an automatic installer dialog once tapped.',
  },
  {
    step: '03',
    title: 'Allow Installation & Confirm',
    detail:
      'If Android asks about "Install unknown apps", tap Settings, turn on "Allow from this source", go back, and tap Install (tap "More details -> Install anyway" if Play Protect checks it).',
    note: 'You can turn this toggle off again right after installing.',
  },
  {
    step: '04',
    title: 'Launch RepSync & Try Demo Mode',
    detail:
      'Open RepSync from your app drawer. Grant Camera access when prompted for QR scanning, and tap "Demo Sign-In" to explore every feature immediately.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-stores',
    question: 'Why isn’t RepSync on Google Play or the Apple App Store yet?',
    answer:
      'RepSync is currently in pre-store beta testing across pilot gyms before full store submission. Android users can download and install the APK directly from this page. The iOS version is currently unavailable while Apple App Store / TestFlight distribution is being prepared.',
  },
  {
    id: 'faq-permissions',
    question: 'Is the Android APK safe to install, and what permissions does it request?',
    answer:
      'Yes. RepSync only requests Internet access (for live floor occupancy and pass syncing) and Camera access (only used when you scan a gym kiosk QR code). No background ad SDKs or invasive trackers are included.',
  },
  {
    id: 'faq-demo',
    question: 'Can I try the app without an active gym membership?',
    answer:
      'Yes. Tap "Demo Sign-In" on the login screen to test live branch occupancy, 30-second QR passes, the 3D muscle recovery map, workout set logging, and mock GCash pass renewals offline.',
  },
  {
    id: 'faq-pricing',
    question: 'Do gym members have to pay extra to download or use the app?',
    answer:
      'No. Downloading and using the RepSync Member App is completely free (₱0). The ₱1,499 / ₱4,047 / ₱7,645 pricing shown represents sample IRON ACTIVE gym membership passes available inside participating branches.',
  },
  {
    id: 'faq-offline',
    question: 'What happens if gym Wi-Fi or mobile data drops mid-workout?',
    answer:
      'RepSync stores your active workout sets, personal records, preferences, and pending check-ins locally on your device, and automatically syncs queued activity once connectivity returns.',
  },
];
