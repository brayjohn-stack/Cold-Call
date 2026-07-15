import React, { useState } from 'react';
import { useAppStore } from '../store/AppStore';
import type { CallRecord } from '../types';
import { AskQuestion } from '../components/AskQuestion';
import { VEHICLE_TYPE_OPTIONS } from '../data/discovery';

interface Props {
  call: CallRecord;
}

export const UnderstandStage: React.FC<Props> = ({ call }) => {
  const { settings, updateActiveCallFn, recordPitch } = useAppStore();
  const [saidReason, setSaidReason] = useState(false);

  const goExplore = () => {
    updateActiveCallFn((c) => ({
      ...c,
      stage: 'explore',
      callQuality: { ...c.callQuality, askedBeforePitching: true },
    }));
  };

  if (call.contactType === 'receptionist') {
    // Optional routing follow-ups. Not every one is required — capture whatever's useful.
    return (
      <div className="card">
        <div className="eyebrow">Optional follow-ups</div>
        <p className="muted" style={{ fontSize: 13 }}>
          Ask whichever of these actually helps — none are required.
        </p>
        <div className="field">
          <label>Is there a decision-maker name to note?</label>
          <input
            type="text"
            placeholder="e.g. Sarah in Fleet"
            value={call.role.startsWith('decision:') ? call.role.slice(9) : ''}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, role: 'decision:' + e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Best time to catch them</label>
          <input
            type="text"
            placeholder='"Usually mornings" or a specific day/time'
            value={call.futureNeed}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, futureNeed: e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Direct number or extension</label>
          <input
            type="tel"
            placeholder="Optional"
            value={call.phone}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, phone: e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Email for the decision-maker</label>
          <input
            type="email"
            placeholder="Optional"
            value={call.email}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, email: e.target.value }))}
          />
        </div>
        <button className="btn btn-primary" onClick={goExplore}>
          Continue
        </button>
      </div>
    );
  }

  if (!saidReason) {
    const reasonLine = call.contactType === 'owner' ? settings.scripts.ownerReason : settings.scripts.fleetPrimary;
    return (
      <div className="card">
        <div className="eyebrow">Step 1 · One-sentence reason</div>
        <div className="speak-line-tag">Say this — one sentence, then stop</div>
        <div className="speak-line">{reasonLine}</div>
        <button className="btn btn-primary" onClick={() => { recordPitch(); setSaidReason(true); }}>
          Said it — ask the question
        </button>
      </div>
    );
  }

  const primaryQuestion =
    call.contactType === 'owner'
      ? 'When you need another vehicle, what does that process usually look like?'
      : 'What does your current vehicle acquisition process look like?';

  return (
    <div className="card">
      <div className="eyebrow">Step 2 · Primary question</div>
      <AskQuestion tag="Ask — then stop talking" text={primaryQuestion} onFinished={goExplore} />
    </div>
  );
};

export const RECEPTIONIST_VEHICLE_OPTIONS = VEHICLE_TYPE_OPTIONS;
