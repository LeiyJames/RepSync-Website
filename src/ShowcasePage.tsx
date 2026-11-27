import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Download,
  Dumbbell,
  ExternalLink,
  Globe,
  Menu,
  Moon,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import { useTheme } from './theme';
import { PhoneShowcaseMockup } from './PhoneShowcaseMockup';
import {
  ANDROID_INSTALL_STEPS,
  APP_STATS,
  FAQ_ITEMS,
  FEATURE_HIGHLIGHTS,
  IOS_PWA_STEPS,
  MEMBERSHIP_PLANS,
  RECOVERY_MUSCLES,
  REPO_URLS,
  type FeatureHighlight,
} from './showcaseData';

type DownloadTab = 'android' | 'ios' | 'web';

function FeatureIcon({
  name,
  className,
}: {
  name: FeatureHighlight['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'activity':
      return <Activity className={className} />;
    case 'qr':
      return <QrCode className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'dumbbell':
      return <Dumbbell className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
  }
}

function accentBadgeStyle(accent: FeatureHighlight['accent']) {
  switch (accent) {
    case 'emerald':
      return 'text-[var(--status-success)] border-[var(--status-success)]/35 bg-[var(--status-success)]/10';
    case 'sky':
      return 'text-[var(--status-info)] border-[var(--status-info)]/35 bg-[var(--status-info)]/10';
    case 'amber':
      return 'text-[var(--status-warning)] border-[var(--status-warning)]/35 bg-[var(--status-warning)]/10';
    case 'rose':
      return 'text-[var(--status-danger)] border-[var(--status-danger)]/35 bg-[var(--status-danger)]/10';
    case 'violet':
      return 'text-violet-400 border-violet-500/35 bg-violet-500/10';
  }
}

export function ShowcasePage() {
  const { theme, toggleTheme } = useTheme();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [downloadTab, setDownloadTab] = useState<DownloadTab>('android');
  const [promoApplied, setPromoApplied] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedCommand(label);
      window.setTimeout(() => setCopiedCommand(null), 1800);
    } catch {
      setCopiedCommand(null);
    }
  };

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#recovery', label: '3D Recovery' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#download', label: 'Download & Steps' },
    { href: '#faq', label: 'FAQ' },
  ];

  const androidBuildCmd = `git clone ${REPO_URLS.appRepo}.git\ncd RepSync-App\nflutter pub get\nflutter build apk --release`;
  const flutterWebCmd = `git clone ${REPO_URLS.appRepo}.git\ncd RepSync-App\nflutter pub get\nflutter run -d chrome`;
  const webPwaRunCmd = `git clone https://github.com/LeiyJames/RepSync.git\ncd RepSync\nnpm install\nnpm run dev`;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] selection:bg-[var(--text-main)] selection:text-[var(--bg-canvas)]">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-main)] bg-[var(--header-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--status-success)]/50 bg-[#09090b] font-mono text-sm font-black text-[var(--status-success)]">
              R
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black tracking-tight text-[var(--text-main)]">
                REPSYNC
              </span>
              <span className="hidden rounded border border-[var(--border-main)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[var(--text-dim)] sm:inline-block">
                MEMBER APP
              </span>
            </div>
          </a>

          <nav aria-label="Primary sections" className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={REPO_URLS.appRepo}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] px-3 py-2 text-xs font-bold text-[var(--text-main)] transition-colors hover:border-[var(--text-muted)] sm:inline-flex"
            >
              GitHub App
              <ExternalLink className="h-3 w-3" />
            </a>

            <a
              href="#download"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-bg)] px-3.5 py-2 text-xs font-extrabold text-[var(--btn-text)] transition-transform active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Get App</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-main)] md:hidden"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-semibold text-[var(--text-main)]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={REPO_URLS.appRepo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-bold text-[var(--text-main)]"
              >
                <span>GitHub: RepSync-App</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-main)] bg-[var(--bg-card)] px-3 py-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--status-success)]" />
                <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  PRE-STORE BETA · ANDROID APK &amp; IOS PWA READY
                </span>
              </div>

              <h1 className="text-4xl font-black tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                Know the gym floor before you pack your bag.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                RepSync is your smart gym companion—check live floor occupancy, scan in with a
                30-second anti-screenshot QR pass, track muscle fatigue on a 3D anatomy map, and
                log PRs offline.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#download"
                  onClick={() => setDownloadTab('android')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[var(--btn-bg)] px-5 py-3.5 text-sm font-extrabold text-[var(--btn-text)] transition-transform active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  Download Android (.apk)
                </a>

                <a
                  href="#download"
                  onClick={() => setDownloadTab('ios')}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-bold text-[var(--text-main)] transition-colors hover:border-[var(--text-muted)]"
                >
                  <Smartphone className="h-4 w-4" />
                  Install on iPhone (iOS)
                </a>

                <a
                  href="#download"
                  onClick={() => setDownloadTab('web')}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-bold text-[var(--status-success)] transition-opacity hover:opacity-80"
                >
                  Run in Browser
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-3.5 text-xs text-[var(--text-muted)]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-success)]" />
                <p>
                  <strong className="font-semibold text-[var(--text-main)]">
                    Not on Play Store or App Store yet:
                  </strong>{' '}
                  Follow our 4-step guide below to sideload the Android APK or install the instant
                  iOS Safari Web App—complete with offline Demo Sign-In.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PhoneShowcaseMockup />
            </div>
          </div>
        </section>

        {/* KEY TELEMETRY METRICS BAR */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/60">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {APP_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-4"
              >
                <p className="tabular-nums font-mono text-2xl font-black text-[var(--text-main)] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold text-[var(--text-main)]">{stat.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-dim)]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES SHOWCASE */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[var(--status-success)] uppercase">
              BUILT FOR EVERY SESSION
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-main)] sm:text-4xl">
              Everything inside the RepSync Member App
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Five integrated tabs plus companion tools built around how lifters actually train—from
              pre-arrival floor checks to recovery tracking.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_HIGHLIGHTS.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--text-dim)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-main)] bg-[var(--bg-canvas)] text-[var(--text-main)]">
                      <FeatureIcon name={feature.iconName} className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${accentBadgeStyle(
                        feature.accent,
                      )}`}
                    >
                      {feature.badge}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[10px] font-bold tracking-[0.16em] text-[var(--text-dim)] uppercase">
                    {feature.eyebrow}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text-main)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {feature.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {feature.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-success)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 3D MUSCLE RECOVERY SPOTLIGHT */}
        <section
          id="recovery"
          className="border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/50 py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-danger)]/35 bg-[var(--status-danger)]/10 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[var(--status-danger)] uppercase">
                <Sparkles className="h-3 w-3" />
                NEW IN MOBILE BETA
              </span>
              <h2 className="text-3xl font-black tracking-tight text-[var(--text-main)] sm:text-4xl">
                Interactive 3D Muscle Recovery &amp; Fatigue Map
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Stop guessing which muscle groups are ready for heavy volume. RepSync maps your
                completed workout history across 13 major muscle groups onto a rotatable 3D
                anatomical model, surfaces readiness scores, and lets you log manual soreness
                overrides.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-3.5">
                  <p className="font-mono text-[10px] font-bold text-[var(--text-dim)] uppercase">
                    VISUAL MODES
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-main)]">
                    Fatigue Heat &amp; Split Zones
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-3.5">
                  <p className="font-mono text-[10px] font-bold text-[var(--text-dim)] uppercase">
                    MESH DETAIL
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-main)]">
                    467 Named Muscle Meshes
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-widest text-[var(--text-dim)] uppercase">
                      BIOMETRIC SNAPSHOT · DEMO PROFILE
                    </p>
                    <p className="text-base font-extrabold text-[var(--text-main)]">
                      Muscle Readiness Breakdown
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--status-success)]/40 bg-[var(--status-success)]/10 px-3 py-1 font-mono text-xs font-bold text-[var(--status-success)]">
                    84% OVERALL READY
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {RECOVERY_MUSCLES.map((m) => {
                    const barColor =
                      m.readiness >= 80
                        ? 'bg-[var(--status-success)]'
                        : m.readiness >= 55
                          ? 'bg-[var(--status-warning)]'
                          : 'bg-[var(--status-danger)]';
                    const textColor =
                      m.readiness >= 80
                        ? 'text-[var(--status-success)]'
                        : m.readiness >= 55
                          ? 'text-[var(--status-warning)]'
                          : 'text-[var(--status-danger)]';

                    return (
                      <div
                        key={m.name}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--text-main)]">{m.name}</span>
                          <span className={`tabular-nums font-mono text-xs font-bold ${textColor}`}>
                            {m.readiness}%
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
                          <div
                            className={`h-full rounded-full ${barColor}`}
                            style={{ width: `${m.readiness}%` }}
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-dim)]">
                          <span>{m.note}</span>
                          <span className="font-mono uppercase">{m.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION (GYM MEMBERS) */}
        <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[var(--status-success)] uppercase">
                MEMBER ACCESS &amp; GYM PASSES
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-main)] sm:text-4xl">
                Free app download. Transparent gym pass rates.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                The RepSync Companion App is <strong className="text-[var(--text-main)]">₱0</strong>{' '}
                to download and explore in Demo Mode. Participating branches offer flexible{' '}
                <span className="font-mono text-xs font-bold text-[var(--text-main)]">
                  IRON ACTIVE
                </span>{' '}
                pass renewals right inside the app.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPromoApplied((p) => !p)}
              className={`inline-flex items-center gap-2 self-start rounded-2xl border px-4 py-2.5 font-mono text-xs font-bold transition-colors ${
                promoApplied
                  ? 'border-[var(--status-success)] bg-[var(--status-success)]/15 text-[var(--status-success)]'
                  : 'border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {promoApplied ? 'WELCOME200 Applied (-₱200)' : 'Preview WELCOME200 (-₱200)'}
              </span>
            </button>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => {
              const displayPrice = promoApplied ? Math.max(0, plan.pricePhp - 200) : plan.pricePhp;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-3xl border p-6 ${
                    plan.highlighted
                      ? 'border-[var(--text-main)] bg-[var(--bg-card)] shadow-xl'
                      : 'border-[var(--border-main)] bg-[var(--bg-card)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[var(--text-dim)] uppercase">
                        {plan.durationLabel}
                      </span>
                      {plan.badge && (
                        <span className="rounded-full border border-[var(--status-success)]/40 bg-[var(--status-success)]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[var(--status-success)]">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-xl font-black text-[var(--text-main)]">{plan.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {plan.description}
                    </p>

                    <div className="mt-5 flex items-baseline gap-2 border-y border-[var(--border-subtle)] py-4">
                      <span className="tabular-nums text-3xl font-black tracking-tight text-[var(--text-main)]">
                        ₱{displayPrice.toLocaleString()}
                      </span>
                      {promoApplied && (
                        <span className="tabular-nums font-mono text-xs text-[var(--text-dim)] line-through">
                          ₱{plan.pricePhp.toLocaleString()}
                        </span>
                      )}
                      <span className="font-mono text-xs text-[var(--text-dim)]">
                        (≈ ₱{plan.monthlyEquivalent.toLocaleString()}/mo)
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-success)]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href="#download"
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-extrabold transition-transform active:scale-95 ${
                        plan.highlighted
                          ? 'bg-[var(--btn-bg)] text-[var(--btn-text)]'
                          : 'border border-[var(--border-main)] bg-[var(--bg-canvas)] text-[var(--text-main)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      Get Free App &amp; Try Demo
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] px-5 py-4 text-xs text-[var(--text-muted)]">
            <span>
              Supported renewal channels inside RepSync:{' '}
              <strong className="text-[var(--text-main)]">
                GCash · Maya · Visa / Mastercard (PayMongo) · Front Desk Cash
              </strong>
            </span>
            <span className="font-mono text-[11px] text-[var(--text-dim)]">
              Sample participating-gym pricing shown in app
            </span>
          </div>
        </section>

        {/* DOWNLOAD & STEP-BY-STEP INSTALLATION GUIDE */}
        <section
          id="download"
          className="border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/40 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--status-warning)]/40 bg-[var(--status-warning)]/10 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[var(--status-warning)] uppercase">
                PRE-STORE BETA · NOT YET ON PLAY STORE OR APP STORE
              </div>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-main)] sm:text-4xl">
                Download RepSync &amp; Install in 2 Minutes
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Because RepSync isn’t listed on Google Play or the Apple App Store yet, choose your
                device below for direct download links and step-by-step installation instructions.
              </p>
            </div>

            <div className="mt-8 inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-1.5">
              {(
                [
                  { id: 'android', label: 'Android (.apk Sideload)', icon: Download },
                  { id: 'ios', label: 'iPhone / iPad (iOS)', icon: Smartphone },
                  { id: 'web', label: 'Browser / Run Locally', icon: Globe },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = downloadTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDownloadTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[var(--btn-bg)] text-[var(--btn-text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {downloadTab === 'android' && (
              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-3xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--status-success)] uppercase">
                        ANDROID PACKAGE (.APK)
                      </span>
                      <span className="rounded-md border border-[var(--border-main)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--text-muted)]">
                        v1.0.0-beta
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-black text-[var(--text-main)]">
                      RepSync for Android
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      Compatible with Android 6.0 (API 23) and above. Includes live floor telemetry,
                      rotating QR pass, 3D muscle recovery map, and offline Demo Mode.
                    </p>

                    <div className="mt-5 space-y-2.5">
                      <a
                        href={REPO_URLS.appReleases}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--btn-bg)] px-5 py-3.5 text-sm font-extrabold text-[var(--btn-text)] transition-transform active:scale-95"
                      >
                        <Download className="h-4 w-4" />
                        Download APK on GitHub Releases
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={REPO_URLS.appRepo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] px-5 py-3 text-xs font-bold text-[var(--text-main)] transition-colors hover:border-[var(--text-muted)]"
                      >
                        View Flutter Source Code (RepSync-App)
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px]">
                      <div>
                        <p className="text-[var(--text-dim)]">MIN ANDROID</p>
                        <p className="font-bold text-[var(--text-main)]">6.0+ (SDK 23)</p>
                      </div>
                      <div>
                        <p className="text-[var(--text-dim)]">PERMISSIONS</p>
                        <p className="font-bold text-[var(--text-main)]">Internet, Camera</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--text-dim)] uppercase">
                        <Terminal className="h-3.5 w-3.5" />
                        Or build APK directly from source
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText('apk', androidBuildCmd)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] px-2 py-1 font-mono text-[10px] font-bold text-[var(--text-main)]"
                      >
                        {copiedCommand === 'apk' ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--status-success)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[var(--bg-card)] p-3 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {androidBuildCmd}
                    </pre>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                  {ANDROID_INSTALL_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-5"
                    >
                      <div>
                        <span className="inline-flex h-7 w-9 items-center justify-center rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] font-mono text-xs font-black text-[var(--status-success)]">
                          {item.step}
                        </span>
                        <h4 className="mt-3 text-base font-extrabold text-[var(--text-main)]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </div>
                      {item.note && (
                        <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-[10px] text-[var(--text-dim)]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {downloadTab === 'ios' && (
              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-3xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-6">
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--status-info)] uppercase">
                      IOS PRE-APP STORE ACCESS
                    </span>
                    <h3 className="mt-3 text-2xl font-black text-[var(--text-main)]">
                      RepSync on iPhone &amp; iPad
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      Apple does not permit direct browser APK/IPA installs without App Store or
                      TestFlight signing. Use the instant Safari Web App (PWA) today—zero computer
                      required—or check TestFlight / Xcode beta availability.
                    </p>

                    <div className="mt-5 space-y-2.5">
                      <a
                        href={REPO_URLS.webPlatformRepo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--btn-bg)] px-5 py-3.5 text-sm font-extrabold text-[var(--btn-text)] transition-transform active:scale-95"
                      >
                        <Globe className="h-4 w-4" />
                        {REPO_URLS.hasLiveWebAppUrl
                          ? 'Open Member Web App (Add to Home Screen)'
                          : 'Open RepSync Web PWA Repo'}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={REPO_URLS.appReleases}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] px-5 py-3 text-xs font-bold text-[var(--text-main)]"
                      >
                        Check TestFlight / iOS Release Notes
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                  {IOS_PWA_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-5"
                    >
                      <div>
                        <span className="inline-flex h-7 w-9 items-center justify-center rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] font-mono text-xs font-black text-[var(--status-info)]">
                          {item.step}
                        </span>
                        <h4 className="mt-3 text-base font-extrabold text-[var(--text-main)]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </div>
                      {item.note && (
                        <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-[10px] text-[var(--text-dim)]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {downloadTab === 'web' && (
              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <div className="rounded-3xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-6 lg:col-span-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--status-success)] uppercase">
                      <Terminal className="h-3.5 w-3.5" />
                      Run Member Web PWA in Browser
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('pwa', webPwaRunCmd)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--text-main)]"
                    >
                      {copiedCommand === 'pwa' ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--status-success)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-2xl bg-[var(--bg-card)] p-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {webPwaRunCmd}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={REPO_URLS.webPlatformRepo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl bg-[var(--btn-bg)] px-4 py-2.5 text-xs font-extrabold text-[var(--btn-text)]"
                    >
                      {REPO_URLS.hasLiveWebAppUrl ? 'Open Live Web App' : 'Open RepSync Web Repo'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="rounded-3xl border border-[var(--border-main)] bg-[var(--bg-canvas)] p-6 lg:col-span-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--text-dim)] uppercase">
                      <Terminal className="h-3.5 w-3.5" />
                      Run Flutter Mobile App in Chrome
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('web', flutterWebCmd)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--text-main)]"
                    >
                      {copiedCommand === 'web' ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--status-success)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-2xl bg-[var(--bg-card)] p-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {flutterWebCmd}
                  </pre>
                  <p className="mt-3 text-xs text-[var(--text-dim)]">
                    Runs in automatic offline/demo fallback mode out of the box, with all 5 tabs and
                    the 3D muscle recovery map enabled.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="text-center">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[var(--status-success)] uppercase">
              QUESTIONS &amp; SAFETY
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-main)]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[var(--text-main)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-dim)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--text-main)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border-main)] bg-[var(--bg-card)]/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--status-success)]/50 bg-[#09090b] font-mono text-xs font-black text-[var(--status-success)]">
                R
              </div>
              <span className="text-sm font-black tracking-tight text-[var(--text-main)]">
                REPSYNC
              </span>
            </div>
            <p className="mt-2 text-xs text-[var(--text-dim)]">
              Real-time Gym Floor Intelligence, 3D Muscle Recovery &amp; Smart Member Companion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--text-muted)]">
            <a href="#features" className="hover:text-[var(--text-main)]">
              Features
            </a>
            <a href="#pricing" className="hover:text-[var(--text-main)]">
              Pricing
            </a>
            <a href="#download" className="hover:text-[var(--text-main)]">
              Download
            </a>
            <a
              href={REPO_URLS.appRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-main)]"
            >
              RepSync-App
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={REPO_URLS.websiteRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-main)]"
            >
              RepSync-Website
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
