import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/AppStore';
import type { CallRecord, CallQualityChecklist, ConfidenceLevel } from '../types';
import { listeningScore } from '../types';
import { Gauge } from '../components/Gauge';

interface Props {
  call: CallRecord;
}

const QUALITY_ITEMS: { key: keyof CallQualityChecklist; label: string }[] = [
  { key: 'gotName', label: 'Did I get their name?' },
  { key: 'confirmedRole', label: 'Did I confirm their role?' },
  { key: 'askedBeforePitching', label: 'Did I ask questions before pitching?' },
  { key: 'letThemFinish', label: 'Did I let them finish?' },
  { key: 'followUpBeforeObjection', label: 'Did I ask one follow-up before accepting the objection?' },
  { key: 'securedNextStep', label: 'Did I secure a specific next step?' },
  { key: 'stayedCalmRespectful', label: 'Did I stay calm and respectful?' },
  { key: 'learnedSomethingUseful', label: 'Did I learn something useful?' },
];

const OUTCOME_LABELS: Record<string, string> = {
  zoom_scheduled: 'Zoom scheduled',
  callback_scheduled: 'Callback scheduled',
  estimate_requested: 'Estimate requested',
  email_plus_callback: 'Email + callback scheduled',
  decision_maker_identified: 'Decision-maker identified',
  info_gathered: 'Useful information gathered',
  no_fit: 'No fit',
  do_not_call: 'Do not call',
  no_answer: 'No answer',
  voicemail: 'Voicemail',
  other: 'Other',
};

function encouragement(call: CallRecord): string[] {
  const lines: string[] = [];
  if (call.callQuality.askedBeforePitching) lines.push('You asked and listened before explaining.');
  if (call.outcome && call.outcome !== 'no_fit' && call.outcome !== 'do_not_call')
    lines.push('You found a real next step.');
  if (call.callQuality.stayedCalmRespectful !== false) lines.push('You kept the call respectful.');
  if (call.discoveryTags.length > 0 || call.notes) lines.push('You gathered useful information for the next conversation.');
  if (call.contactName) lines.push(`You used ${call.contactName.split(' ')[0]}'s name and stayed focused.`);
  return lines.length > 0 ? lines : ['You showed up and made the call — that counts.'];
}

export const SaveStage: React.FC<Props> = ({ call }) => {
  const { updateActiveCallFn, finishActiveCall } = useAppStore();
  const navigate = useNavigate();
  const score = listeningScore(call.listening);

  const setQuality = (key: keyof CallQualityChecklist, value: boolean) => {
    updateActiveCallFn((c) => ({ ...c, callQuality: { ...c.callQuality, [key]: value } }));
  };

  const setOutcome = (outcome: string) => {
    updateActiveCallFn((c) => ({ ...c, outcome: outcome as CallRecord['outcome'] }));
  };

  const setConfidence = (level: ConfidenceLevel) => {
    updateActiveCallFn((c) => ({ ...c, confidence: level }));
  };

  const finish = () => {
    finishActiveCall();
    navigate('/dashboard');
  };

  return (
    <div>
      <div className="card center">
        <div className="eyebrow">Call complete</div>
        <Gauge value={score} large caption="Estimated listening score (not a real audio measurement)" />
      </div>

      <div className="card">
        <div className="eyebrow">Outcome</div>
        <div className="chip-grid">
          {Object.entries(OUTCOME_LABELS).map(([key, label]) => (
            <button
              key={key}
              className={`chip ${call.outcome === key ? 'selected' : ''}`}
              onClick={() => setOutcome(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="eyebrow">Call quality</div>
        {QUALITY_ITEMS.map((item) => (
          <div className="qa-row" key={item.key}>
            <div className="qa-text">{item.label}</div>
            <div className="tri-toggle">
              <button
                className={`tri-btn yes ${call.callQuality[item.key] === true ? 'on' : ''}`}
                onClick={() => setQuality(item.key, true)}
                aria-label="Yes"
              >
                {'\u2713'}
              </button>
              <button
                className={`tri-btn no ${call.callQuality[item.key] === false ? 'on' : ''}`}
                onClick={() => setQuality(item.key, false)}
                aria-label="No"
              >
                {'\u2717'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="eyebrow">Confidence</div>
        <div className="btn-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          {(['confident', 'somewhat', 'not_confident'] as ConfidenceLevel[]).map((c) => (
            <button
              key={c}
              className={`btn ${call.confidence === c ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setConfidence(c)}
            >
              {c === 'confident' ? 'Confident' : c === 'somewhat' ? 'Somewhat' : 'Not confident'}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="eyebrow">Company details</div>
        <p className="muted" style={{ fontSize: 13 }}>
          Optional — whatever you already know. Low effort, just for next time.
        </p>
        <div className="field">
          <label>Company</label>
          <input
            type="text"
            value={call.company}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, company: e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Industry</label>
          <input
            type="text"
            value={call.industry}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, industry: e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Fleet size</label>
          <input
            type="text"
            value={call.fleetSize}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, fleetSize: e.target.value }))}
          />
        </div>
        <div className="field">
          <label>Main pain point</label>
          <input
            type="text"
            value={call.painPoint}
            onChange={(e) => updateActiveCallFn((c) => ({ ...c, painPoint: e.target.value }))}
          />
        </div>
      </div>

      <div className="card">
        <div className="eyebrow">Notes</div>
        <textarea
          value={call.notes}
          placeholder="Anything else worth remembering for next time"
          onChange={(e) => updateActiveCallFn((c) => ({ ...c, notes: e.target.value }))}
          style={{
            width: '100%',
            minHeight: 90,
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: 12,
            fontFamily: 'inherit',
            fontSize: 15,
          }}
        />
      </div>

      <div className="card" style={{ background: 'var(--green-tint)', border: 'none' }}>
        {encouragement(call).map((line) => (
          <p key={line} style={{ margin: '4px 0', color: 'var(--green)', fontWeight: 700, fontSize: 14 }}>
            {line}
          </p>
        ))}
      </div>

      <button className="btn btn-primary" onClick={finish} style={{ marginTop: 4 }}>
        Finish call
      </button>
    </div>
  );
};
