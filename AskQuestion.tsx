import React from 'react';
import type { CallRecord, CallStage } from '../types';
import { listeningScore } from '../types';
import { Gauge } from './Gauge';

const STAGES: { key: CallStage; label: string }[] = [
  { key: 'identify', label: 'Identify' },
  { key: 'understand', label: 'Understand' },
  { key: 'explore', label: 'Explore' },
  { key: 'nextstep', label: 'Next Step' },
  { key: 'save', label: 'Save' },
];

interface Props {
  call: CallRecord;
  onEndCall: () => void;
}

export const CallTopBar: React.FC<Props> = ({ call, onEndCall }) => {
  const currentIdx = STAGES.findIndex((s) => s.key === call.stage);
  const score = listeningScore(call.listening);
  const roleLabel =
    call.contactType === 'receptionist'
      ? 'Receptionist'
      : call.contactType === 'owner'
      ? 'Owner'
      : call.contactType === 'fleetmanager'
      ? 'Fleet Manager'
      : '';

  return (
    <div className="call-topbar">
      <div className="call-topbar-row">
        <div className="call-topbar-identity">
          <div className="call-topbar-name">{call.contactName || 'New call'}</div>
          <div className="call-topbar-sub">
            {[roleLabel, call.company].filter(Boolean).join(' · ') || 'Getting started'}
          </div>
        </div>
        <Gauge value={score} />
        <button className="end-call-btn" onClick={onEndCall}>
          End Call
        </button>
      </div>
      <div className="stage-track">
        {STAGES.map((s, i) => (
          <div className="stage-dot-wrap" key={s.key}>
            <div className={`stage-dot ${i < currentIdx ? 'done' : ''} ${i === currentIdx ? 'current' : ''}`} />
            <div className={`stage-label ${i === currentIdx ? 'current' : ''}`}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
