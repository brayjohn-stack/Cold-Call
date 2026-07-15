import React, { useState } from 'react';
import { useAppStore } from '../store/AppStore';
import type { CallRecord } from '../types';
import { AskQuestion } from '../components/AskQuestion';
import { OWNER_DISCOVERY_TOPICS, FLEETMANAGER_DISCOVERY_TOPICS, CLOSING_QUESTION, VEHICLE_TYPE_OPTIONS, type DiscoveryTopic } from '../data/discovery';

interface Props {
  call: CallRecord;
}

type SubStep = 'primary' | 'deeper';

export const ExploreStage: React.FC<Props> = ({ call }) => {
  const { updateActiveCallFn } = useAppStore();
  const [activeTopic, setActiveTopic] = useState<DiscoveryTopic | null>(null);
  const [subStep, setSubStep] = useState<SubStep>('primary');
  const [deeperIdx, setDeeperIdx] = useState(0);
  const [showClosing, setShowClosing] = useState(false);

  const topics = call.contactType === 'owner' ? OWNER_DISCOVERY_TOPICS : FLEETMANAGER_DISCOVERY_TOPICS;
  const exploredCount = call.discoveryTags.length;
  const zoomWorthyExplored = topics.some(
    (t) => t.zoomWorthy && t.primary.tag && call.discoveryTags.includes(t.primary.tag),
  );

  const addTag = (tag?: string) => {
    if (!tag) return;
    updateActiveCallFn((c) => (c.discoveryTags.includes(tag) ? c : { ...c, discoveryTags: [...c.discoveryTags, tag] }));
  };

  const goNextStep = () => {
    updateActiveCallFn((c) => ({ ...c, stage: 'nextstep' }));
  };

  if (call.contactType === 'receptionist') {
    const chosen = call.vehicleTypes[0];
    return (
      <div className="card">
        <div className="eyebrow">Step 3 · Gather useful information</div>
        {!chosen ? (
          <AskQuestion
            tag="Optional — easy question"
            text="Do you know what kind of vehicles the company mainly uses?"
            onFinished={() => {}}
          />
        ) : null}
        {!chosen && (
          <div className="chip-grid" style={{ marginTop: 12 }}>
            {VEHICLE_TYPE_OPTIONS.map((v) => (
              <button
                key={v}
                className="chip"
                onClick={() => updateActiveCallFn((c) => ({ ...c, vehicleTypes: [v] }))}
              >
                {v}
              </button>
            ))}
          </div>
        )}
        {chosen && (
          <>
            <p>
              Noted: <span className="tag-pill">{chosen}</span>
            </p>
            <button className="btn btn-primary" onClick={goNextStep}>
              Continue to Next Step
            </button>
          </>
        )}
        <div className="divider" />
        <button className="btn-ghost" onClick={goNextStep}>
          Skip — go straight to Next Step
        </button>
      </div>
    );
  }

  // Owner / fleet manager discovery
  if (activeTopic) {
    if (subStep === 'primary') {
      return (
        <div className="card">
          <div className="eyebrow">{activeTopic.label}</div>
          <AskQuestion
            tag="Recommended question"
            text={activeTopic.primary.text}
            onFinished={() => {
              addTag(activeTopic.primary.tag);
              if (activeTopic.deeper && activeTopic.deeper.length > 0) {
                setSubStep('deeper');
                setDeeperIdx(0);
              } else {
                setActiveTopic(null);
              }
            }}
          />
        </div>
      );
    }
    const deeper = activeTopic.deeper?.[deeperIdx];
    if (!deeper) {
      return null; // edge case: no more deeper questions queued
    }
    return (
      <div className="card">
        <div className="eyebrow">{activeTopic.label} · going deeper</div>
        <AskQuestion
          tag={deeperIdx === 0 ? 'Optional follow-up' : 'One more, if it fits'}
          text={deeper.text}
          onFinished={() => {
            addTag(deeper.tag);
            const next = deeperIdx + 1;
            if (activeTopic.deeper && next < activeTopic.deeper.length) {
              setDeeperIdx(next);
            } else {
              setActiveTopic(null);
            }
          }}
        />
        <button
          className="btn-ghost"
          style={{ marginTop: 10 }}
          onClick={() => setActiveTopic(null)}
        >
          That's enough on this topic
        </button>
      </div>
    );
  }

  if (showClosing) {
    return (
      <div className="card">
        <div className="eyebrow">Wrapping up discovery</div>
        <AskQuestion tag="Good closing question" text={CLOSING_QUESTION.text} onFinished={goNextStep} />
        <button className="btn-ghost" style={{ marginTop: 10 }} onClick={goNextStep}>
          Skip — go straight to Next Step
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="eyebrow">Step 3 · Explore — what did they mention?</div>
      <p className="muted" style={{ fontSize: 13 }}>
        Tap whatever they've brought up so far. Call Coach will suggest the strongest next question — you don't
        need to ask all of these.
      </p>
      <div className="chip-grid">
        {topics.map((t) => {
          const done = t.primary.tag ? call.discoveryTags.includes(t.primary.tag) : false;
          return (
            <button
              key={t.id}
              className={`chip ${done ? 'selected' : ''}`}
              onClick={() => {
                setActiveTopic(t);
                setSubStep('primary');
              }}
            >
              {done ? '\u2713 ' : ''}
              {t.label}
            </button>
          );
        })}
      </div>

      {exploredCount > 0 && (
        <div className="divider" />
      )}
      {exploredCount > 0 && (
        <div>
          <div className="eyebrow">What you've learned</div>
          {call.discoveryTags.map((t) => (
            <span key={t} className="tag-pill">
              {t}
            </span>
          ))}
        </div>
      )}

      {exploredCount > 0 && zoomWorthyExplored && (
        <div className="listen-block" style={{ background: 'var(--amber-tint)', borderColor: '#e7cfa4' }}>
          <div className="listen-reminder" style={{ color: 'var(--amber-deep)' }}>
            You've found a real reason for a Zoom. Ready to suggest it?
          </div>
        </div>
      )}

      <div className="btn-row" style={{ marginTop: 16 }}>
        {exploredCount > 0 && exploredCount < 3 && (
          <button className="btn btn-outline" onClick={() => setShowClosing(true)}>
            One more closing question
          </button>
        )}
        <button className="btn btn-primary" disabled={exploredCount === 0} onClick={goNextStep}>
          Continue to Next Step
        </button>
      </div>
      {exploredCount === 0 && (
        <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
          Explore at least one topic before moving on — it's how you find a next step worth having.
        </p>
      )}
    </div>
  );
};
