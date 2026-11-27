import { useEffect, useState } from 'react';
import { Activity, QrCode, ShieldCheck, Sparkles } from 'lucide-react';
import { BRANCH_PREVIEWS, RECOVERY_MUSCLES } from './showcaseData';

type MockupTab = 'floor' | 'qr' | 'recovery';

const QR_MATRIX = [
  1, 1, 1, 0, 1, 0, 1, 1, 1,
  1, 0, 1, 1, 0, 1, 1, 0, 1,
  1, 1, 1, 0, 1, 1, 1, 1, 1,
  0, 1, 0, 1, 0, 1, 0, 0, 1,
  1, 0, 1, 1, 1, 0, 1, 1, 0,
  0, 1, 0, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 1, 1, 0, 1, 0, 1, 0,
  1, 1, 1, 0, 1, 1, 1, 0, 1,
];

export function PhoneShowcaseMockup() {
  const [activeTab, setActiveTab] = useState<MockupTab>('floor');
  const [branchIdx, setBranchIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(24);
  const [totpCycle, setTotpCycle] = useState(0);
  const [heatMode, setHeatMode] = useState<'fatigue' | 'split'>('fatigue');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTotpCycle((c) => c + 1);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const branch = BRANCH_PREVIEWS[branchIdx];
  const occupancyPct = Math.round((branch.checkedIn / branch.capacity) * 100);
  const statusBadgeClasses =
    branch.statusLabel === 'QUIET'
      ? 'text-[var(--status-success)] border-[var(--status-success)]/40 bg-[var(--status-success)]/10'
      : branch.statusLabel === 'MODERATE'
        ? 'text-[var(--status-info)] border-[var(--status-info)]/40 bg-[var(--status-info)]/10'
        : 'text-[var(--status-warning)] border-[var(--status-warning)]/40 bg-[var(--status-warning)]/10';

  const totpCodes = ['492 817', '831 046', '619 254', '307 982'];
  const currentTotp = totpCodes[totpCycle % totpCodes.length];

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[44px] bg-gradient-to-b from-emerald-500/15 via-sky-500/5 to-transparent blur-2xl"
      />

      <div className="relative rounded-[36px] border border-[var(--border-main)] bg-[var(--bg-card)] p-3 shadow-2xl">
        <div className="mb-2.5 flex items-center justify-between px-4 pt-1">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--text-dim)]">
            09:41
          </span>
          <div className="h-4 w-20 rounded-full border border-[var(--border-main)] bg-[var(--bg-canvas)]" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--status-success)]">
            LIVE
          </span>
        </div>

        <div className="overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
            <div>
              <p className="font-mono text-[9px] font-bold tracking-[0.18em] text-[var(--text-dim)] uppercase">
                REPSYNC MOBILE
              </p>
              <p className="text-xs font-extrabold tracking-tight text-[var(--text-main)]">
                IRON ACTIVE · 0492-MK
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--status-success)]/40 bg-[var(--status-success)]/10 px-2 py-0.5 font-mono text-[9px] font-bold text-[var(--status-success)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--status-success)]" />
              SYNCED
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5">
            {(
              [
                { id: 'floor', label: 'Floor Live' },
                { id: 'qr', label: '30s QR Pass' },
                { id: 'recovery', label: '3D Recovery' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-2 py-1.5 font-mono text-[10px] font-bold tracking-wide transition-all ${
                  activeTab === tab.id
                    ? 'bg-[var(--btn-bg)] text-[var(--btn-text)] shadow-sm'
                    : 'text-[var(--text-dim)] hover:text-[var(--text-main)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[348px] p-4">
            {activeTab === 'floor' && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {BRANCH_PREVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBranchIdx(idx)}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                        branchIdx === idx
                          ? 'border-[var(--text-main)] bg-[var(--text-main)] text-[var(--bg-canvas)]'
                          : 'border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {item.shortName}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[9px] font-bold tracking-widest text-[var(--text-dim)] uppercase">
                        {branch.name}
                      </p>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="tabular-nums text-3xl font-black tracking-tight text-[var(--text-main)]">
                          {branch.checkedIn}
                        </span>
                        <span className="tabular-nums font-mono text-xs text-[var(--text-dim)]">
                          / {branch.capacity} lifters
                        </span>
                      </div>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold ${statusBadgeClasses}`}
                    >
                      {branch.statusLabel} · {occupancyPct}%
                    </span>
                  </div>

                  <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
                    {branch.splits.map((s) => (
                      <div
                        key={s.label}
                        className={`${s.colorClass} transition-all duration-300`}
                        style={{ width: `${(s.count / branch.checkedIn) * 100}%` }}
                        title={`${s.label}: ${s.count}`}
                      />
                    ))}
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {branch.splits.map((s) => (
                      <div
                        key={s.label}
                        className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5"
                      >
                        <span className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: s.dotColor }}
                          />
                          {s.label}
                        </span>
                        <span className="tabular-nums font-mono text-[11px] font-bold text-[var(--text-main)]">
                          {s.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[var(--status-success)]" />
                    <div>
                      <p className="text-[11px] font-bold text-[var(--text-main)]">
                        Squat Racks Open
                      </p>
                      <p className="text-[10px] text-[var(--text-dim)]">
                        Optimal window · ~0 min wait
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-[var(--btn-bg)] px-2 py-1 font-mono text-[9px] font-bold text-[var(--btn-text)]">
                    CHECK IN
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'qr' && (
              <div className="flex flex-col items-center justify-between space-y-3 pt-1 text-center">
                <div>
                  <p className="font-mono text-[9px] font-bold tracking-[0.18em] text-[var(--text-dim)] uppercase">
                    DYNAMIC TOTP ENTRANCE PASS
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[var(--text-main)]">
                    Mark Reyes · #0492-MK
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-main)] bg-white p-3.5 shadow-inner">
                  <div className="grid grid-cols-9 gap-1">
                    {QR_MATRIX.map((cell, i) => {
                      const flipped =
                        totpCycle % 2 === 1 && (i === 13 || i === 31 || i === 49 || i === 67)
                          ? cell === 0
                            ? 1
                            : 0
                          : cell;
                      return (
                        <div
                          key={i}
                          className={`h-3 w-3 rounded-[2px] transition-colors duration-200 ${
                            flipped ? 'bg-zinc-950' : 'bg-transparent'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="w-full rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--status-success)]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      ANTI-SCREENSHOT
                    </span>
                    <span className="tabular-nums font-mono text-xs font-bold text-[var(--text-main)]">
                      {secondsLeft}s
                    </span>
                  </div>
                  <p className="tabular-nums mt-1.5 font-mono text-lg font-black tracking-[0.22em] text-[var(--text-main)]">
                    {currentTotp}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
                    <div
                      className="h-full bg-[var(--status-success)] transition-all duration-1000 ease-linear"
                      style={{ width: `${(secondsLeft / 30) * 100}%` }}
                    />
                  </div>
                </div>

                <p className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-dim)]">
                  <QrCode className="h-3 w-3" />
                  Tap kiosk scanner or enter 6-digit token
                </p>
              </div>
            )}

            {activeTab === 'recovery' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[9px] font-bold tracking-widest text-[var(--text-dim)] uppercase">
                      467-MESH 3D ANATOMY
                    </p>
                    <p className="text-xs font-extrabold text-[var(--text-main)]">
                      Overall Readiness: 84%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setHeatMode((m) => (m === 'fatigue' ? 'split' : 'fatigue'))
                    }
                    className="rounded-lg border border-[var(--border-main)] bg-[var(--bg-card)] px-2 py-1 font-mono text-[9px] font-bold text-[var(--text-main)] hover:border-[var(--text-muted)]"
                  >
                    {heatMode === 'fatigue' ? 'HEAT MODE' : 'SPLIT MODE'}
                  </button>
                </div>

                <div className="rounded-xl border border-[var(--status-success)]/40 bg-[var(--status-success)]/10 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-[var(--status-success)] uppercase">
                    <Sparkles className="h-3 w-3" />
                    Recommended Next Split
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-[var(--text-main)]">
                    PULL DAY (Back & Biceps · 94% Ready)
                  </p>
                </div>

                <div className="space-y-2">
                  {RECOVERY_MUSCLES.slice(0, 4).map((muscle) => {
                    const barColor =
                      heatMode === 'split'
                        ? muscle.name.includes('Chest') || muscle.name.includes('Triceps')
                          ? 'bg-rose-500'
                          : muscle.name.includes('Lats')
                            ? 'bg-sky-500'
                            : 'bg-amber-500'
                        : muscle.readiness >= 80
                          ? 'bg-[var(--status-success)]'
                          : muscle.readiness >= 55
                            ? 'bg-[var(--status-warning)]'
                            : 'bg-[var(--status-danger)]';
                    return (
                      <div
                        key={muscle.name}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[var(--text-main)]">
                            {muscle.name}
                          </span>
                          <span className="tabular-nums font-mono text-[10px] font-bold text-[var(--text-muted)]">
                            {muscle.readiness}% · {muscle.status}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${muscle.readiness}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
