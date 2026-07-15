import React, { useMemo, useState } from 'react';
import { useAppStore } from '../store/AppStore';
import type { CallRecord } from '../types';
import { listeningScore } from '../types';

function isToday(iso: string): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

export const Dashboard: React.FC = () => {
  const { calls, deleteCall } = useAppStore();
  const completed = calls.filter((c) => c.completed);
  const [filter, setFilter] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = completed.length;
    const decisionMakers = completed.filter(
      (c) => c.outcome === 'decision_maker_identified' || c.callQuality.confirmedRole === true,
    ).length;
    const zooms = completed.filter((c) => c.outcome === 'zoom_scheduled').length;
    const callbacks = completed.filter((c) => c.outcome === 'callback_scheduled').length;
    const estimates = completed.filter((c) => c.estimateRequested).length;
    const emails = completed.filter((c) => c.outcome === 'email_plus_callback').length;
    const qualified = completed.filter((c) =>
      ['zoom_scheduled', 'estimate_requested', 'email_plus_callback', 'callback_scheduled'].includes(c.outcome || ''),
    ).length;
    const noFit = completed.filter((c) => c.outcome === 'no_fit' || c.outcome === 'do_not_call').length;
    const confidenceMap: Record<string, number> = { confident: 3, somewhat: 2, not_confident: 1 };
    const confidenceVals = completed.filter((c) => c.confidence).map((c) => confidenceMap[c.confidence!]);
    const avgConfidence =
      confidenceVals.length > 0 ? confidenceVals.reduce((a, b) => a + b, 0) / confidenceVals.length : 0;
    const avgListening =
      total > 0 ? Math.round(completed.reduce((a, c) => a + listeningScore(c.listening), 0) / total) : 0;
    const withNextStep = completed.filter((c) => c.callQuality.securedNextStep).length;
    const pctNextStep = total > 0 ? Math.round((withNextStep / total) * 100) : 0;

    const objectionCounts: Record<string, { total: number; converted: number }> = {};
    completed.forEach((c) => {
      c.objections.forEach((o) => {
        objectionCounts[o.label] = objectionCounts[o.label] || { total: 0, converted: 0 };
        objectionCounts[o.label].total += 1;
        if (o.resolvedNextStep) objectionCounts[o.label].converted += 1;
      });
    });

    const byOpening: Record<string, number> = {};
    completed.forEach((c) => {
      const k = c.openingApproach || 'Default';
      byOpening[k] = (byOpening[k] || 0) + 1;
    });

    const byContactType: Record<string, number> = {};
    completed.forEach((c) => {
      const k = c.contactType || 'Unknown';
      byContactType[k] = (byContactType[k] || 0) + 1;
    });

    const byIndustry: Record<string, number> = {};
    completed.forEach((c) => {
      const k = c.industry || 'Not recorded';
      byIndustry[k] = (byIndustry[k] || 0) + 1;
    });

    const followUpsToday = completed.filter((c) => isToday(c.followUpDate) && !c.followUpCompleted).length;
    const upcomingZooms = completed.filter((c) => c.zoom?.date && c.outcome === 'zoom_scheduled').length;

    return {
      total,
      decisionMakers,
      zooms,
      callbacks,
      estimates,
      emails,
      qualified,
      noFit,
      avgConfidence: avgConfidence.toFixed(1),
      avgListening,
      pctNextStep,
      objectionCounts,
      byOpening,
      byContactType,
      byIndustry,
      followUpsToday,
      upcomingZooms,
    };
  }, [completed]);

  const filteredCalls: CallRecord[] = filter ? completed.filter((c) => matchesFilter(c, filter)) : [];

  return (
    <div className="app-main">
      <div className="page-header">
        <h1 className="hero-title" style={{ fontSize: 24 }}>
          Dashboard
        </h1>
      </div>

      {completed.length === 0 ? (
        <div className="empty-state card">
          <p>No completed calls yet. Finish a call and it'll show up here.</p>
        </div>
      ) : (
        <>
          <div className="stat-grid">
            <StatCard label="Total calls" value={stats.total} onClick={() => setFilter('all')} />
            <StatCard label="Decision-makers reached" value={stats.decisionMakers} onClick={() => setFilter('decisionmakers')} />
            <StatCard label="Zooms scheduled" value={stats.zooms} onClick={() => setFilter('zoom_scheduled')} />
            <StatCard label="Callbacks scheduled" value={stats.callbacks} onClick={() => setFilter('callback_scheduled')} />
            <StatCard label="Estimates requested" value={stats.estimates} onClick={() => setFilter('estimates')} />
            <StatCard label="Personalized emails" value={stats.emails} onClick={() => setFilter('email_plus_callback')} />
            <StatCard label="Qualified opportunities" value={stats.qualified} onClick={() => setFilter('qualified')} />
            <StatCard label="No-fit calls" value={stats.noFit} onClick={() => setFilter('nofit')} />
            <StatCard label="Avg. confidence" value={stats.avgConfidence} onClick={() => setFilter('all')} />
            <StatCard label="Listening score" value={`${stats.avgListening}%`} onClick={() => setFilter('all')} />
            <StatCard label="Calls with next step" value={`${stats.pctNextStep}%`} onClick={() => setFilter('all')} />
            <StatCard label="Follow-ups due today" value={stats.followUpsToday} onClick={() => setFilter('duetoday')} />
            <StatCard label="Upcoming Zooms" value={stats.upcomingZooms} onClick={() => setFilter('zoom_scheduled')} />
          </div>

          <div className="section-title">Objections encountered → converted to a next step</div>
          {Object.entries(stats.objectionCounts).length === 0 && <p className="muted">None logged yet.</p>}
          {Object.entries(stats.objectionCounts).map(([label, v]) => (
            <BarRow key={label} label={label} value={v.converted} max={v.total} suffix={`${v.converted}/${v.total}`} />
          ))}

          <div className="section-title">Results by opening approach</div>
          {Object.entries(stats.byOpening).map(([k, v]) => (
            <BarRow key={k} label={k} value={v} max={stats.total} suffix={String(v)} />
          ))}

          <div className="section-title">Results by contact type</div>
          {Object.entries(stats.byContactType).map(([k, v]) => (
            <BarRow key={k} label={k} value={v} max={stats.total} suffix={String(v)} />
          ))}

          <div className="section-title">Results by industry</div>
          {Object.entries(stats.byIndustry).map(([k, v]) => (
            <BarRow key={k} label={k} value={v} max={stats.total} suffix={String(v)} />
          ))}

          {filter && (
            <>
              <div className="section-title">Calls matching this view</div>
              {filteredCalls.length === 0 && <p className="muted">No calls in this view.</p>}
              {filteredCalls.map((c) => (
                <div className="card" key={c.id}>
                  <strong>{c.contactName || 'Unnamed contact'}</strong>{' '}
                  <span className="muted">{c.company && `· ${c.company}`}</span>
                  <div className="followup-meta">{c.nextAction || c.outcome || 'No outcome recorded'}</div>
                  <button
                    className="btn-ghost"
                    style={{ padding: 0, marginTop: 6, fontSize: 12 }}
                    onClick={() => deleteCall(c.id)}
                  >
                    Delete this call
                  </button>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
};

function matchesFilter(c: CallRecord, filter: string): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'decisionmakers':
      return c.outcome === 'decision_maker_identified' || c.callQuality.confirmedRole === true;
    case 'estimates':
      return c.estimateRequested;
    case 'qualified':
      return ['zoom_scheduled', 'estimate_requested', 'email_plus_callback', 'callback_scheduled'].includes(
        c.outcome || '',
      );
    case 'nofit':
      return c.outcome === 'no_fit' || c.outcome === 'do_not_call';
    case 'duetoday':
      return isToday(c.followUpDate);
    default:
      return c.outcome === filter;
  }
}

const StatCard: React.FC<{ label: string; value: React.ReactNode; onClick: () => void }> = ({ label, value, onClick }) => (
  <button className="stat-card" onClick={onClick}>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </button>
);

const BarRow: React.FC<{ label: string; value: number; max: number; suffix: string }> = ({ label, value, max, suffix }) => (
  <div className="bar-row">
    <div className="bar-label">{label}</div>
    <div className="bar-track">
      <div className="bar-fill" style={{ width: `${max > 0 ? (value / max) * 100 : 0}%` }} />
    </div>
    <div className="bar-value">{suffix}</div>
  </div>
);
