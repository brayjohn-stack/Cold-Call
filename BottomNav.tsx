import React, { useState } from 'react';
import { useAppStore } from '../store/AppStore';
import type { CallRecord } from '../types';
import { AskQuestion } from '../components/AskQuestion';

interface Props {
  call: CallRecord;
}

const GATEKEEPER_HANDLERS = [
  'The owner',
  'Fleet manager',
  'Office manager',
  'Operations manager',
  'Purchasing',
  'The person answering',
  'Not sure',
  'We do not have company vehicles',
];

export const IdentifyStage: React.FC<Props> = ({ call }) => {
  const { updateActiveCallFn, settings, recordPitch } = useAppStore();
  const [nameInput, setNameInput] = useState(call.contactName);
  const [confirmedIntro, setConfirmedIntro] = useState(false);

  const nameSaved = call.contactName.trim().length > 0;

  const saveName = () => {
    updateActiveCallFn((c) => ({
      ...c,
      contactName: nameInput.trim(),
      callQuality: { ...c.callQuality, gotName: true },
      openingApproach: c.openingApproach || `${c.contactType ?? 'unknown'} opening`,
    }));
  };

  if (!nameSaved) {
    return (
      <div className="card">
        <div className="eyebrow">Step 1 · Identify</div>
        <div className="speak-line-tag">Open with</div>
        <div className="speak-line">Hey, who am I speaking with?</div>
        <div className="field">
          <label>Their name</label>
          <input
            type="text"
            autoFocus
            placeholder="Type the name as they say it"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && nameInput.trim() && saveName()}
          />
        </div>
        <button className="btn btn-primary" disabled={!nameInput.trim()} onClick={saveName}>
          Save name &amp; continue
        </button>
      </div>
    );
  }

  const introLine =
    call.contactType === 'fleetmanager'
      ? `${call.contactName}, are you the person who handles the vehicles?`
      : call.contactType === 'owner'
      ? settings.scripts.ownerConfirm.replace('{name}', call.contactName)
      : settings.scripts.receptionistIntro.replace('{name}', call.contactName);

  if (call.contactType === 'receptionist') {
    if (!confirmedIntro) {
      return (
        <div className="card">
          <div className="eyebrow">Step 1 · Identify</div>
          <div className="speak-line-tag">Say this</div>
          <div className="speak-line">{introLine}</div>
          <button className="btn btn-primary" onClick={() => { recordPitch(); setConfirmedIntro(true); }}>
            Said it — continue
          </button>
        </div>
      );
    }
    return (
      <div className="card">
        <div className="eyebrow">Step 2 · Identify the decision-maker</div>
        <AskQuestion
          tag="Primary question"
          text="Who normally handles your company vehicles?"
          onFinished={() => {}}
        />
        <div className="divider" />
        <div className="muted" style={{ fontSize: 13, marginBottom: 8, fontWeight: 700 }}>
          What did they say?
        </div>
        <div className="chip-grid">
          {GATEKEEPER_HANDLERS.map((h) => (
            <button
              key={h}
              className={`chip ${call.role === h ? 'selected' : ''}`}
              onClick={() =>
                updateActiveCallFn((c) => ({
                  ...c,
                  role: h,
                  callQuality: { ...c.callQuality, confirmedRole: true },
                  stage: 'understand',
                }))
              }
            >
              {h}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Owner / fleet manager confirm-role step
  const roleOptions =
    call.contactType === 'owner'
      ? ['Yes', 'No', 'Part owner', 'I handle vehicles', 'Someone else handles vehicles']
      : ['Yes', 'No — someone else handles it'];

  const handleRolePick = (opt: string) => {
    const isRightPerson =
      opt === 'Yes' || opt === 'Part owner' || opt === 'I handle vehicles';
    updateActiveCallFn((c) => ({
      ...c,
      role: opt,
      callQuality: { ...c.callQuality, confirmedRole: true },
      stage: isRightPerson ? 'understand' : 'identify',
      contactType: isRightPerson ? c.contactType : 'receptionist',
    }));
  };

  return (
    <div className="card">
      <div className="eyebrow">Step 2 · Confirm role</div>
      <div className="speak-line-tag">Ask</div>
      <div className="speak-line">{introLine}</div>
      <div className="btn-grid">
        {roleOptions.map((opt) => (
          <button key={opt} className="btn btn-outline" onClick={() => handleRolePick(opt)}>
            {opt}
          </button>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>
        If they're not the right person, Call Coach will switch to a quick redirect — without restarting the
        whole call.
      </p>
    </div>
  );
};
