'use client';

import { useCallback } from 'react';
import TuiPane from './TuiPane';
import SectionHead from './SectionHead';

type Card = {
  id: string;
  mode: string;
  glyph: string;
  title: string;
  line: string;
  detail: string;
};

const CARDS: Card[] = [
  {
    id: '01',
    mode: 'CHAT',
    glyph: '◇',
    title: 'Understand the problem',
    line: 'Ask before assuming.',
    detail:
      'I start by mapping the real constraint, not the demo. Clear questions up front prevent expensive rewrites later.',
  },
  {
    id: '02',
    mode: 'BUILD',
    glyph: '▣',
    title: 'Ship the smallest system',
    line: 'Make it run, then harden it.',
    detail:
      'I build a working slice first: measurable behavior, clear interfaces, and failure paths handled before polish.',
  },
  {
    id: '03',
    mode: 'PROVE',
    glyph: '◈',
    title: 'Verify with evidence',
    line: 'Claims need receipts.',
    detail:
      'Tests, traces, and metrics decide whether it works. If I cannot verify it, I do not call it done.',
  },
];

export default function Approach() {
  const onCardClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    const touch = window.matchMedia('(hover: none)').matches;
    if (touch || e.detail === 0) {
      const pressed = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!pressed));
    }
  }, []);

  const onHangEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hang = e.currentTarget;
    if (hang.dataset.pushing === '1') return;
    hang.dataset.pushing = '1';
    const anim = hang.animate(
      { rotate: ['0deg', '5deg', '-3.5deg', '2deg', '-1deg', '0deg'] },
      { duration: 1600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', composite: 'add' },
    );
    anim.onfinish = () => {
      delete hang.dataset.pushing;
    };
  }, []);

  return (
    <section id="approach" className="tuiSection" aria-labelledby="approach-title">
      <div className="tuiSection__inner tuiSection__inner--wide">
        <SectionHead
          index="04"
          id="approach-title"
          title="How I work."
          note="Three habits behind every build: clarify the constraint, ship the smallest working system, then prove it with evidence."
        />

        <TuiPane title="~/approach/" status="3 modes" command="cat approach.md">
          <div className="tuiFlipRow">
            {CARDS.map((card, i) => (
              <div
                key={card.id}
                className="tuiFlipHang"
                style={
                  {
                    '--tilt': `${i === 0 ? 1 : i === 1 ? 2 : -1.5}deg`,
                    '--drop': `${i === 0 ? 0 : i === 1 ? 28 : 8}px`,
                    '--speed': `${3.2 + i * 0.3}s`,
                    '--delay': `${-1 - i * 1.4}s`,
                  } as React.CSSProperties
                }
                onPointerEnter={onHangEnter}
              >
                <button
                  type="button"
                  className="tuiFlipCard"
                  aria-pressed="false"
                  aria-label={`${card.title}. Activate to flip.`}
                  onClick={onCardClick}
                >
                  <span className="tuiFlipInner">
                    <span className="tuiFlipFace tuiFlipFront">
                      <span className="tuiFlipTop">
                        <span>{card.mode}</span>
                        <span>{card.id}</span>
                      </span>
                      <span className="tuiFlipArt" aria-hidden="true">
                        <span className="tuiFlipGlyph">{card.glyph}</span>
                      </span>
                      <span className="tuiFlipTitle">{card.title}</span>
                      <span className="tuiFlipLine">{card.line}</span>
                      <span className="tuiFlipFoot">
                        <span>FLIP TO READ</span>
                        <span className="tuiFlipBtn" aria-hidden="true">⟳</span>
                      </span>
                    </span>
                    <span className="tuiFlipFace tuiFlipBack">
                      <span className="tuiFlipTop">
                        <span>{card.mode}</span>
                        <span>{card.id}</span>
                      </span>
                      <p className="tuiFlipDetail">{card.detail}</p>
                      <span className="tuiFlipFoot">
                        <span>{card.mode}</span>
                        <span className="tuiFlipBtn" aria-hidden="true">⟲</span>
                      </span>
                    </span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </TuiPane>
      </div>
    </section>
  );
}
