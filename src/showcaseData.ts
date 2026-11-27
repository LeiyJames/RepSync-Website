export interface BranchTelemetry {
  id: string;
  shortName: string;
  name: string;
  address: string;
  checkedIn: number;
  capacity: number;
  statusLabel: 'QUIET' | 'MODERATE' | 'BUSY';
  splits: {
    label: string;
    count: number;
    colorClass: string;
    dotColor: string;
  }[];
}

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
const webAppEnv = import.meta.env.VITE_WEB_APP_URL?.trim();

export const REPO_URLS = {
  appRepo: 'https://github.com/LeiyJames/RepSync-App',
  appReleases: apkEnv || 'https://github.com/LeiyJames/RepSync-App/releases',
  websiteRepo: 'https://github.com/LeiyJames/RepSync-Website',
  webPlatformRepo: webAppEnv || 'https://github.com/LeiyJames/RepSync',
  hasLiveWebAppUrl: Boolean(webAppEnv),
} as const;

export const APP_STATS = [
  { value: '30s', label: 'Rotating TOTP QR Pass', detail: 'Screenshot-proof entry' },
  { value: '13', label: 'Muscle Groups Tracked', detail: '467-mesh 3D anatomy map' },
  { value: '< 2s', label: 'Kiosk Check-In Sync', detail: 'QR & RFID floor updates' },
  { value: '100%', label: 'Offline Ready', detail: 'Local log & check-in queue' },
] as const;

export const BRANCH_PREVIEWS: BranchTelemetry[] = [
  {
    id: 'gym-001',
    shortName: 'Makati',
    name: 'RepSync Metro Fitness',
    address: 'Level 2, Ayala Center, Makati City',
    checkedIn: 24,
    capacity: 50,
    statusLabel: 'MODERATE',
    splits: [
      { label: 'Push', count: 8, colorClass: 'bg-rose-500', dotColor: '#ef4444' },
      { label: 'Pull', count: 6, colorClass: 'bg-sky-500', dotColor: '#38bdf8' },
      { label: 'Legs', count: 6, colorClass: 'bg-amber-500', dotColor: '#f59e0b' },
      { label: 'Cardio', count: 4, colorClass: 'bg-emerald-500', dotColor: '#10b981' },
    ],
  },
  {
    id: 'gym-002',
    shortName: 'Mandaluyong',
    name: 'RepSync Iron Temple',
    address: '45 Pioneer Street, Mandaluyong',
    checkedIn: 14,
    capacity: 40,
    statusLabel: 'QUIET',
    splits: [
      { label: 'Push', count: 5, colorClass: 'bg-rose-500', dotColor: '#ef4444' },
      { label: 'Pull', count: 4, colorClass: 'bg-sky-500', dotColor: '#38bdf8' },
      { label: 'Legs', count: 3, colorClass: 'bg-amber-500', dotColor: '#f59e0b' },
      { label: 'Cardio', count: 2, colorClass: 'bg-emerald-500', dotColor: '#10b981' },
    ],
  },
  {
    id: 'gym-003',
    shortName: 'BGC',
    name: 'RepSync Downtown Athletic',
    address: '8th Ave, Bonifacio Global City',
    checkedIn: 45,
    capacity: 60,
    statusLabel: 'BUSY',
    splits: [
      { label: 'Push', count: 14, colorClass: 'bg-rose-500', dotColor: '#ef4444' },
      { label: 'Pull', count: 12, colorClass: 'bg-sky-500', dotColor: '#38bdf8' },
      { label: 'Legs', count: 13, colorClass: 'bg-amber-500', dotColor: '#f59e0b' },
      { label: 'Cardio', count: 6, colorClass: 'bg-emerald-500', dotColor: '#10b981' },
    ],
  },
];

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
  { name: 'Chest (Pectorals)', readiness: 34, status: 'Fatigued', side: 'Front', note: 'Heavy bench volume 18h ago' },
  { name: 'Triceps & Front Delts', readiness: 48, status: 'Recovering', side: 'Front', note: 'Secondary push fatigue' },
  { name: 'Lats & Upper Back', readiness: 96, status: 'Fresh', side: 'Back', note: 'Optimal for Pull session' },
  { name: 'Quads & Glutes', readiness: 91, status: 'Fresh', side: 'Front / Back', note: 'Fully recovered' },
  { name: 'Biceps & Rear Delts', readiness: 89, status: 'Fresh', side: 'Front / Back', note: 'Ready for high intensity' },
  { name: 'Core & Calves', readiness: 84, status: 'Ready', side: 'Front / Back', note: 'Good for accessory work' },
] as const;

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-1m',
    name: 'Monthly Flex',
    durationLabel: '1 Month Pass',
    pricePhp: 1499,
    monthlyEquivalent: 1499,
    description: 'Full IRON ACTIVE gym access and RepSync mobile companion with flexible month-to-month renewal.',
    features: [
      'RepSync Companion App included free (Android, iOS PWA & Web)',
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
    title: 'Download the RepSync Beta APK',
    detail:
      'Tap "Download Android APK" above to open the official GitHub Releases page and download the latest `.apk` package onto your phone (Android 6.0 / API 23 or higher).',
    note: 'Package ID: com.repsync.repsync_mobile',
  },
  {
    step: '02',
    title: 'Open the APK & Enable "Install Unknown Apps"',
    detail:
      'Tap the downloaded `.apk` from your browser notification or Files app. When Android warns that your browser/Files app isn’t allowed to install unknown apps, tap Settings → toggle on "Allow from this source" → navigate back.',
    note: 'You can turn this toggle off again right after installing.',
  },
  {
    step: '03',
    title: 'Confirm Installation (Play Protect Prompt)',
    detail:
      'Tap Install. Because RepSync is not published on Google Play yet, Play Protect may show an "Unknown app" check—tap "More details" → "Install anyway" (or allow scanning).',
    note: 'App only requests Internet & Camera permissions (used for kiosk QR scanning).',
  },
  {
    step: '04',
    title: 'Launch RepSync & Tap "Demo Sign-In"',
    detail:
      'Open RepSync from your app drawer. Don’t have a participating gym account yet? Tap "Demo Sign-In" on the login screen to explore every feature immediately—including the 3D recovery map and workout tracker.',
  },
];

export const IOS_PWA_STEPS: InstallStep[] = [
  {
    step: '01',
    title: 'Open the RepSync Web App in Safari',
    detail:
      'On your iPhone or iPad, launch Safari (important: Apple restricts Home Screen PWA installs to Safari, not in-app social browsers) and open the RepSync Member Web App.',
  },
  {
    step: '02',
    title: 'Tap the Safari Share Button',
    detail:
      'Tap the Share icon (the square with an upward arrow) along the bottom toolbar on iPhone or top bar on iPad.',
  },
  {
    step: '03',
    title: 'Select "Add to Home Screen"',
    detail:
      'Scroll down the share sheet, tap "Add to Home Screen", confirm the name "RepSync", and tap Add in the upper-right corner.',
  },
  {
    step: '04',
    title: 'Launch Full-Screen Like a Native App',
    detail:
      'Tap the new RepSync icon on your Home Screen. It opens standalone without Safari bars, supports offline workout logging, and works immediately in Demo Mode.',
    note: 'Native iOS (.ipa / TestFlight) beta invites will be posted on GitHub Releases once Apple Developer review opens.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-safe',
    question: 'Why isn’t RepSync on Google Play or the Apple App Store yet?',
    answer:
      'RepSync is currently in active beta across pilot gyms before full store submission. Android users can install the open-source APK directly, and iPhone users can install the full-screen Safari Web App (PWA) or run the Flutter source build via Xcode.',
  },
  {
    id: 'faq-permissions',
    question: 'Is the Android APK safe to sideload, and what permissions does it use?',
    answer:
      'Yes—the full Flutter source code is public at LeiyJames/RepSync-App. In AndroidManifest.xml, the app only requests INTERNET (for live floor sync) and CAMERA (only when you open the QR scanner at a gym kiosk). There are no background ad SDKs or trackers.',
  },
  {
    id: 'faq-demo',
    question: 'Can I test the app without an active gym membership?',
    answer:
      'Yes! Both the Flutter Mobile App and the Web Member App include one-tap Demo Sign-In with offline fallback data. You can switch branches, generate rotating 30s QR passes, inspect the 3D muscle recovery map, log sets, and test mock GCash renewals without an account.',
  },
  {
    id: 'faq-pricing',
    question: 'Do gym members have to pay extra to use the RepSync app?',
    answer:
      'No. The RepSync Member Companion App is completely free (₱0) for members. The ₱1,499 / ₱4,047 / ₱7,645 pricing shown in the app reflects sample IRON ACTIVE gym membership passes renewed inside participating branches via GCash, Maya, or PayMongo.',
  },
  {
    id: 'faq-offline',
    question: 'What happens if gym Wi-Fi or mobile data drops mid-workout?',
    answer:
      'RepSync saves your active workout sets, personal records, preferences, and pending check-ins locally on your device, and automatically syncs queued activity once connectivity returns.',
  },
];
