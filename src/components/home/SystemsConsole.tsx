/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';

type Tone = 'note' | 'code' | 'run' | 'ok' | 'hold' | 'deny';

interface Scene {
  caseId: string;
  system: string;
  pattern: string;
  lines: { tone: Tone; text: string }[];
}

// Each scene is the core pattern of a shipped system, reduced to a few lines.
const SCENES: Scene[] = [
  {
    caseId: 'regwatch',
    system: 'RegWatch',
    pattern: 'Tenant isolation in Postgres',
    lines: [
      { tone: 'note', text: '-- isolation is a database policy, not an app filter' },
      { tone: 'code', text: 'create policy client_isolation on filings' },
      { tone: 'code', text: '  for select using (client_id = current_client());' },
      { tone: 'run', text: '$ client_a asks about CBK capital adequacy' },
      { tone: 'ok', text: '  ✓ answered with cited clauses' },
      { tone: 'run', text: '$ client_b reads client_a filings' },
      { tone: 'deny', text: '  ✕ 0 rows. Refused by policy.' },
    ],
  },
  {
    caseId: 'oreos',
    system: 'OREoS',
    pattern: 'Server enforced human approval',
    lines: [
      { tone: 'note', text: '// the agent drafts. only a person can publish.' },
      { tone: 'code', text: 'if (!approval.grantedBy)' },
      { tone: 'code', text: '  throw new ApprovalRequired(post.id);' },
      { tone: 'run', text: 'agent   draft ready for Instagram' },
      { tone: 'hold', text: 'server  ⏸ held for human review' },
      { tone: 'ok', text: 'owner   ✓ approved' },
      { tone: 'ok', text: 'server  ✓ dispatched through OAuth gateway' },
    ],
  },
  {
    caseId: 'vertical-agents',
    system: 'Agents',
    pattern: 'Evals gate every prompt change',
    lines: [
      { tone: 'note', text: '# failure modes are tests, run before a prompt ships' },
      { tone: 'run', text: '$ run evals --suite clinic-triage' },
      { tone: 'ok', text: '  ✓ invented pricing is refused' },
      { tone: 'ok', text: '  ✓ medical advice hands off to staff' },
      { tone: 'ok', text: '  ✓ low confidence escalates with context' },
      { tone: 'ok', text: '  ✓ suite green. Deploy allowed.' },
    ],
  },
];

const TONE_CLASS: Record<Tone, string> = {
  note: 'text-white/45',
  code: 'text-white/90',
  run: 'text-[#9DC0E6]',
  ok: 'text-[#A5D6A7]',
  hold: 'text-[#D9AD7C]',
  deny: 'text-[#F2998A]',
};

const MAX_LINES = Math.max(...SCENES.map((s) => s.lines.length));
const LINE_MS = 520;
const HOLD_MS = 2600;

export default function SystemsConsole({ running }: { running: boolean }) {
  const { openCaseStudy } = useUI();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [shown, setShown] = useState(running ? 0 : SCENES[0].lines.length);

  const scene = SCENES[sceneIdx];
  const done = shown >= scene.lines.length;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => {
        if (done) {
          setSceneIdx((sceneIdx + 1) % SCENES.length);
          setShown(0);
        } else {
          setShown(shown + 1);
        }
      },
      done ? HOLD_MS : LINE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [running, shown, done, sceneIdx]);

  const jump = (i: number) => {
    setSceneIdx(i);
    setShown(running ? 0 : SCENES[i].lines.length);
  };

  return (
    <div className="w-full overflow-hidden rounded-lg border border-white/15 bg-black/60 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 border-b border-white/12 px-4 py-2.5">
        <div className="flex items-center gap-1" role="tablist" aria-label="Systems patterns">
          {SCENES.map((s, i) => (
            <button
              key={s.caseId}
              type="button"
              role="tab"
              aria-selected={i === sceneIdx}
              onClick={() => jump(i)}
              className={`cursor-pointer rounded px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors ${
                i === sceneIdx ? 'bg-white/14 text-white' : 'text-white/50 hover:text-white/85'
              }`}
            >
              {s.system}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => openCaseStudy(scene.caseId)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-white"
        >
          <span>Case study</span>
          <ArrowUpRight size={12} />
        </button>
      </div>

      <div className="px-4 pb-3.5 pt-3">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/55">
          {scene.pattern}
        </p>
        {/* Screen readers get the whole scene at once; the typing is visual only */}
        <p className="sr-only">{scene.lines.map((l) => l.text.trim()).join('. ')}</p>
        <pre
          aria-hidden="true"
          className="overflow-hidden font-mono text-[11.5px] leading-[1.7] sm:text-[12.5px]"
          style={{ height: `${MAX_LINES * 1.7}em` }}
        >
          {scene.lines.slice(0, shown).map((line, i) => (
            <span key={`${scene.caseId}-${i}`} className={`block truncate ${TONE_CLASS[line.tone]}`}>
              {line.text}
            </span>
          ))}
          {running && !done && <span className="block animate-pulse text-white/80">▍</span>}
        </pre>
      </div>
    </div>
  );
}
