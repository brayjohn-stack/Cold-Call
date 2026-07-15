import React, { useState } from 'react';
import { useAppStore } from '../store/AppStore';
import type { CallRecord, EstimateInfo, OutcomeType, AppSettings } from '../types';

interface Props {
  call: CallRecord;
}

type Choice =
  | 'zoom'
  | 'callback'
  | 'estimate'
  | 'email'
  | 'decisionmaker'
  | 'info'
  | 'nofit'
  | 'donotcall'
  | 'voicemail'
  | 'other'
  | null;

const ZOOM_DATE_OPTIONS = ['Today', 'Tomorrow', 'This week', 'Next week', 'Custom date'];

export const NextStepStage: React.FC<Props> = ({ call }) => {
  const { settings, updateActiveCallFn, recordPitch } = useAppStore();
  const [choice, setChoice] = useState<Choice>(null);

  const finalize = (outcome: OutcomeType, patch: Partial<CallRecord> = {}) => {
    updateActiveCallFn((c) => ({
      ...c,
      outcome,
      callQuality: { ...c.callQuality, securedNextStep: true },
      stage: 'save',
      ...patch,
    }));
  };

  const options: { key: Choice; label: string; sub: string }[] = [
    { key: 'zoom', label: 'Schedule a Zoom', sub: 'Best when you found a real reason' },
    { key: 'callback', label: 'Schedule a callback', sub: 'Specific day and time, no exceptions' },
    { key: 'estimate', label: 'Prepare an estimate', sub: 'They have a real vehicle need' },
    { key: 'email', label: 'Email + follow-up', sub: 'Only complete with a follow-up date' },
    ...(call.contactType === 'receptionist'
      ? ([{ key: 'decisionmaker', label: 'Decision-maker info', sub: 'Save contact details for later' }] as const)
      : []),
    { key: 'info', label: 'Useful info gathered', sub: 'No next step yet — that\u2019s okay' },
    { key: 'voicemail', label: 'Left a voicemail', sub: '' },
    { key: 'nofit', label: 'No fit', sub: 'Preserve the relationship anyway' },
    { key: 'donotcall', label: 'Do not call', sub: '' },
    { key: 'other', label: 'Other', sub: '' },
  ];

  if (!choice) {
    return (
      <div className="card">
        <div className="eyebrow">Step 4 · Establish a next step</div>
        <p className="muted" style={{ fontSize: 13 }}>
          "Send me an email" alone doesn't count — pair it with a follow-up date, or pick a stronger option.
        </p>
        <div className="btn-grid single">
          {options.map((o) => (
            <button key={o.key} className="role-btn" style={{ marginBottom: 0 }} onClick={() => setChoice(o.key)}>
              <span>
                <div className="role-btn-title">{o.label}</div>
                {o.sub && <div className="role-btn-sub">{o.sub}</div>}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <button className="btn-ghost" style={{ marginBottom: 4 }} onClick={() => setChoice(null)}>
        {'\u2190'} Choose a different next step
      </button>
      {choice === 'zoom' && (
        <ZoomForm
          call={call}
          settings={settings}
          onSave={(patch) => {
            recordPitch();
            finalize('zoom_scheduled', patch);
          }}
        />
      )}
      {choice === 'callback' && <CallbackForm onSave={(patch) => finalize('callback_scheduled', patch)} />}
      {choice === 'estimate' && <EstimateForm call={call} onSave={(patch) => finalize('estimate_requested', patch)} />}
      {choice === 'email' && (
        <EmailForm
          settings={settings}
          onSave={(patch) => {
            recordPitch();
            finalize('email_plus_callback', patch);
          }}
        />
      )}
      {choice === 'decisionmaker' && (
        <DecisionMakerForm call={call} onSave={(patch) => finalize('decision_maker_identified', patch)} />
      )}
      {choice === 'info' && <InfoGatheredForm onSave={(patch) => finalize('info_gathered', patch)} />}
      {choice === 'voicemail' && (
        <VoicemailPanel
          call={call}
          settings={settings}
          onSave={() => {
            recordPitch();
            finalize('voicemail');
          }}
        />
      )}
      {choice === 'nofit' && <NoFitPanel settings={settings} call={call} onSave={() => finalize('no_fit')} />}
      {choice === 'donotcall' && (
        <div>
          <p>Noted — this contact will be marked do-not-call.</p>
          <button className="btn btn-danger" onClick={() => finalize('do_not_call')}>
            Confirm
          </button>
        </div>
      )}
      {choice === 'other' && <InfoGatheredForm onSave={(patch) => finalize('other', patch)} />}
    </div>
  );
};

// ---- Sub-forms -------------------------------------------------------

const ZoomForm: React.FC<{
  call: CallRecord;
  settings: AppSettings;
  onSave: (patch: Partial<CallRecord>) => void;
}> = ({ call, settings, onSave }) => {
  const [dateOption, setDateOption] = useState('');
  const [customDate, setCustomDate] = useState('');
  const [time, setTime] = useState('');
  const [email, setEmail] = useState(call.email);
  const [attendees, setAttendees] = useState('');
  const [topic, setTopic] = useState(call.discoveryTags[call.discoveryTags.length - 1] || '');

  const issue = call.discoveryTags[call.discoveryTags.length - 1] || 'what you shared';
  const transition = settings.scripts.zoomTransition.replace('{issue}', issue);
  const canSave = (dateOption || customDate) && time && email;

  return (
    <div>
      <div className="eyebrow">Schedule a Zoom</div>
      <div className="speak-line-tag">Say this</div>
      <div className="speak-line" style={{ fontSize: 18 }}>
        {transition}
      </div>
      <div className="chip-grid" style={{ marginBottom: 12 }}>
        {ZOOM_DATE_OPTIONS.map((d) => (
          <button
            key={d}
            className={`chip ${dateOption === d ? 'selected' : ''}`}
            onClick={() => setDateOption(d)}
          >
            {d}
          </button>
        ))}
      </div>
      {dateOption === 'Custom date' && (
        <div className="field">
          <label>Custom date</label>
          <input type="date" value={customDate} onChange={(e) => setCustomDate(e.target.value)} />
        </div>
      )}
      <div className="field">
        <label>Time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <div className="field">
        <label>Email for the invite</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Other attendees (optional)</label>
        <input type="text" value={attendees} onChange={(e) => setAttendees(e.target.value)} />
      </div>
      <div className="field">
        <label>Main topic for the meeting</label>
        <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} />
      </div>
      <button
        className="btn btn-success"
        disabled={!canSave}
        onClick={() =>
          onSave({
            zoom: { date: dateOption === 'Custom date' ? customDate : dateOption, time, email, attendees, topic },
            bestOpportunity: topic,
            nextAction: 'Zoom meeting scheduled',
            email,
          })
        }
      >
        Save Zoom &amp; finish call
      </button>
    </div>
  );
};

const CallbackForm: React.FC<{ onSave: (patch: Partial<CallRecord>) => void }> = ({ onSave }) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const canSave = date && time;
  return (
    <div>
      <div className="eyebrow">Schedule a callback</div>
      <p className="muted" style={{ fontSize: 13 }}>A vague "call back later" doesn't count — get the exact day and time.</p>
      <div className="field">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="field">
        <label>Time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <button
        className="btn btn-success"
        disabled={!canSave}
        onClick={() =>
          onSave({ followUpDate: `${date}T${time}`, nextAction: 'Callback scheduled' })
        }
      >
        Save callback &amp; finish call
      </button>
    </div>
  );
};

const VEHICLE_TYPES = ['Cargo van', 'Pickup truck', 'Service truck', 'Box truck', 'Other'];

const EstimateForm: React.FC<{ call: CallRecord; onSave: (patch: Partial<CallRecord>) => void }> = ({ call, onSave }) => {
  const [est, setEst] = useState<EstimateInfo>(call.estimate || {});
  const set = (k: keyof EstimateInfo, v: string) => setEst((e) => ({ ...e, [k]: v }));
  return (
    <div>
      <div className="eyebrow">Prepare an estimate</div>
      <div className="field">
        <label>Vehicle type</label>
        <div className="chip-grid">
          {VEHICLE_TYPES.map((v) => (
            <button key={v} className={`chip ${est.vehicleType === v ? 'selected' : ''}`} onClick={() => set('vehicleType', v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label>New or used</label>
        <div className="chip-grid">
          {['new', 'used'].map((v) => (
            <button key={v} className={`chip ${est.condition === v ? 'selected' : ''}`} onClick={() => set('condition', v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label>Quantity</label>
        <input type="text" value={est.quantity || ''} onChange={(e) => set('quantity', e.target.value)} />
      </div>
      <div className="field">
        <label>Upfit needs</label>
        <input type="text" value={est.upfitNeeds || ''} onChange={(e) => set('upfitNeeds', e.target.value)} />
      </div>
      <div className="field">
        <label>Wrap needs</label>
        <input type="text" value={est.wrapNeeds || ''} onChange={(e) => set('wrapNeeds', e.target.value)} />
      </div>
      <div className="field">
        <label>Desired delivery date</label>
        <input type="text" value={est.desiredDelivery || ''} onChange={(e) => set('desiredDelivery', e.target.value)} />
      </div>
      <div className="field">
        <label>Purchase, finance, lease, or unsure</label>
        <div className="chip-grid">
          {['purchase', 'finance', 'lease', 'unsure'].map((v) => (
            <button
              key={v}
              className={`chip ${est.acquisitionPreference === v ? 'selected' : ''}`}
              onClick={() => set('acquisitionPreference', v)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <p className="muted" style={{ fontSize: 12 }}>
        Keep sensitive financial questions (like credit) for later — only note them if volunteered.
      </p>
      <button
        className="btn btn-success"
        onClick={() =>
          onSave({
            estimate: est,
            estimateRequested: true,
            nextAction: 'Estimate requested',
            bestOpportunity: est.vehicleType || 'Vehicle estimate',
          })
        }
      >
        Save estimate &amp; finish call
      </button>
    </div>
  );
};

const EmailForm: React.FC<{
  settings: AppSettings;
  onSave: (patch: Partial<CallRecord>) => void;
}> = ({ settings, onSave }) => {
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const canSave = email && date && time;
  return (
    <div>
      <div className="eyebrow">Email + follow-up</div>
      <div className="speak-line-tag">Say this</div>
      <div className="speak-line" style={{ fontSize: 18 }}>{settings.scripts.emailTransition}</div>
      <div className="field">
        <label>Email address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>What to include</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <div className="speak-line-tag">Then require</div>
      <div className="speak-line" style={{ fontSize: 16 }}>
        {settings.scripts.emailFollowUp.replace('{when}', 'a specific day and time')}
      </div>
      <div className="field">
        <label>Follow-up date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="field">
        <label>Follow-up time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <button
        className="btn btn-success"
        disabled={!canSave}
        onClick={() =>
          onSave({
            email,
            notes: content,
            followUpDate: `${date}T${time}`,
            nextAction: 'Email sent, callback scheduled',
          })
        }
      >
        Save &amp; finish call
      </button>
    </div>
  );
};

const DecisionMakerForm: React.FC<{ call: CallRecord; onSave: (patch: Partial<CallRecord>) => void }> = ({ call, onSave }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState(call.phone);
  const [email, setEmail] = useState(call.email);
  const [bestTime, setBestTime] = useState(call.futureNeed);
  return (
    <div>
      <div className="eyebrow">Decision-maker info</div>
      <div className="field">
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label>Direct number</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div className="field">
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Best time to reach them</label>
        <input type="text" value={bestTime} onChange={(e) => setBestTime(e.target.value)} />
      </div>
      <button
        className="btn btn-success"
        onClick={() =>
          onSave({ phone, email, futureNeed: bestTime, nextAction: `Decision-maker identified: ${name || 'unnamed'}` })
        }
      >
        Save &amp; finish call
      </button>
    </div>
  );
};

const InfoGatheredForm: React.FC<{ onSave: (patch: Partial<CallRecord>) => void }> = ({ onSave }) => {
  const [notes, setNotes] = useState('');
  return (
    <div>
      <div className="eyebrow">Useful info gathered</div>
      <p className="muted" style={{ fontSize: 13 }}>
        No next step yet — that's a fine outcome. Save what you learned so it's useful later.
      </p>
      <div className="field">
        <label>What did you learn?</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <button className="btn btn-success" onClick={() => onSave({ notes, nextAction: 'Info saved for later' })}>
        Save &amp; finish call
      </button>
    </div>
  );
};

const VoicemailPanel: React.FC<{
  call: CallRecord;
  settings: AppSettings;
  onSave: () => void;
}> = ({ call, settings, onSave }) => (
  <div>
    <div className="eyebrow">Voicemail script</div>
    <div className="speak-line" style={{ fontSize: 17 }}>
      {settings.scripts.voicemail.replace('{name}', call.contactName || 'there').replace('{when}', 'in a few days')}
    </div>
    <button className="btn btn-success" onClick={onSave}>
      Left it &amp; finish call
    </button>
  </div>
);

const NoFitPanel: React.FC<{
  call: CallRecord;
  settings: AppSettings;
  onSave: () => void;
}> = ({ call, settings, onSave }) => (
  <div>
    <div className="eyebrow">Exit respectfully</div>
    <div className="speak-line" style={{ fontSize: 17 }}>
      {settings.scripts.respectfulExit.replace('{name}', call.contactName || 'there')}
    </div>
    <button className="btn btn-success" onClick={onSave}>
      Used it &amp; finish call
    </button>
  </div>
);
