/* ---------------------------------------------------------------------- */
/* Layout shell                                                           */
/* ---------------------------------------------------------------------- */

.app-shell {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 20px 16px 100px;
}

.app-main.wide {
  max-width: 980px;
}

/* ---------------------------------------------------------------------- */
/* Bottom nav (home page navigation, not shown during live calls)         */
/* ---------------------------------------------------------------------- */

.bottom-nav {
  position: sticky;
  bottom: 0;
  display: flex;
  background: var(--surface);
  border-top: 1px solid var(--line);
  box-shadow: 0 -4px 16px rgba(22, 35, 46, 0.06);
  z-index: 20;
}

.bottom-nav a {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 10px 4px 12px;
  text-decoration: none;
  color: var(--ink-faint);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.bottom-nav a.active {
  color: var(--amber-deep);
}

.bottom-nav .nav-icon {
  font-size: 18px;
  line-height: 1;
}

/* ---------------------------------------------------------------------- */
/* Top call bar (persistent during an active call)                       */
/* ---------------------------------------------------------------------- */

.call-topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--navy);
  color: #fff;
  padding: 10px 16px 12px;
}

.call-topbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.call-topbar-identity {
  min-width: 0;
}

.call-topbar-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 16px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.call-topbar-sub {
  font-size: 12px;
  color: #b9c4cc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.end-call-btn {
  flex-shrink: 0;
  background: var(--red);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}

.end-call-btn:active {
  transform: scale(0.97);
}

.stage-track {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
}

.stage-dot-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stage-dot {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: #33454f;
}

.stage-dot.done {
  background: var(--amber);
}

.stage-dot.current {
  background: #fff;
}

.stage-label {
  font-size: 9px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #7f8e97;
  font-weight: 700;
}

.stage-label.current {
  color: #fff;
}

/* ---------------------------------------------------------------------- */
/* Gauge (signature element) — vehicle-dashboard style listening meter    */
/* ---------------------------------------------------------------------- */

.gauge {
  position: relative;
  width: 56px;
  height: 34px;
  flex-shrink: 0;
}

.gauge svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.gauge-value {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: #fff;
}

.gauge-large {
  width: 200px;
  height: 120px;
}

.gauge-large .gauge-value {
  font-size: 34px;
  color: var(--navy);
  bottom: -6px;
}

.gauge-caption {
  text-align: center;
  font-size: 12px;
  color: var(--ink-soft);
  margin-top: 4px;
}

/* ---------------------------------------------------------------------- */
/* Stage progress path label (Identify → Understand → Explore → …)        */
/* ---------------------------------------------------------------------- */

.progress-path {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--ink-faint);
  margin-bottom: 14px;
  font-weight: 600;
}

.progress-path span.current {
  color: var(--amber-deep);
}

/* ---------------------------------------------------------------------- */
/* Cards                                                                  */
/* ---------------------------------------------------------------------- */

.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.card + .card {
  margin-top: 14px;
}

.eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--amber-deep);
  margin-bottom: 8px;
}

/* ---------------------------------------------------------------------- */
/* Live-call speaking line                                                */
/* ---------------------------------------------------------------------- */

.speak-line {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.35;
  font-weight: 600;
  color: var(--navy);
  margin: 6px 0 18px;
}

.speak-line-tag {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin-bottom: 6px;
}

/* ---------------------------------------------------------------------- */
/* Buttons — large, thumb-friendly                                       */
/* ---------------------------------------------------------------------- */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-weight: 700;
  font-size: 15px;
  padding: 16px 18px;
  cursor: pointer;
  text-align: center;
  width: 100%;
  transition: transform 0.06s ease;
}

.btn:active {
  transform: scale(0.985);
}

.btn-primary {
  background: var(--navy);
  color: #fff;
}

.btn-amber {
  background: var(--amber);
  color: #241505;
}

.btn-outline {
  background: var(--surface);
  color: var(--navy);
  border-color: var(--line);
}

.btn-outline:hover {
  border-color: var(--slate);
}

.btn-ghost {
  background: transparent;
  color: var(--ink-soft);
  border: none;
  padding: 10px;
  font-weight: 600;
}

.btn-success {
  background: var(--green);
  color: #fff;
}

.btn-danger {
  background: var(--red);
  color: #fff;
}

.btn-sm {
  padding: 10px 14px;
  font-size: 13px;
  width: auto;
}

.btn-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-row > .btn {
  width: auto;
  flex: 1 1 auto;
}

.btn-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.btn-grid.single {
  grid-template-columns: 1fr;
}

.btn[disabled] {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ---------------------------------------------------------------------- */
/* Listen reminder / "Let Them Talk"                                      */
/* ---------------------------------------------------------------------- */

.listen-block {
  margin-top: 16px;
  background: var(--blue-tint);
  border: 1px dashed #b9c9d6;
  border-radius: var(--radius-lg);
  padding: 18px;
  text-align: center;
}

.listen-icon {
  font-size: 30px;
  margin-bottom: 6px;
}

.listen-reminder {
  font-size: 13px;
  color: var(--ink-soft);
  font-weight: 600;
  margin-bottom: 12px;
}

/* ---------------------------------------------------------------------- */
/* Chip buttons (topic pickers, discovery tags)                           */
/* ---------------------------------------------------------------------- */

.chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  border: 1px solid var(--line);
  background: var(--surface);
  border-radius: 999px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: var(--slate);
}

.chip:hover {
  border-color: var(--amber);
}

.chip.selected {
  background: var(--navy);
  color: #fff;
  border-color: var(--navy);
}

.tag-pill {
  display: inline-block;
  background: var(--green-tint);
  color: var(--green);
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  margin: 2px 4px 2px 0;
}

/* ---------------------------------------------------------------------- */
/* Objection floating button + panel                                     */
/* ---------------------------------------------------------------------- */

.objection-fab {
  position: fixed;
  right: 16px;
  bottom: 84px;
  z-index: 40;
  background: var(--amber-deep);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 14px 18px;
  font-weight: 800;
  font-size: 13px;
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.objection-fab.no-nav {
  bottom: 20px;
}

.sheet-overlay {
  position: fixed;
  inset: 0;
  background: rgba(22, 35, 46, 0.5);
  z-index: 50;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.sheet {
  background: var(--surface);
  width: 100%;
  max-width: 720px;
  border-radius: 20px 20px 0 0;
  padding: 20px 16px 28px;
  max-height: 86vh;
  overflow-y: auto;
  box-shadow: var(--shadow-lg);
}

.sheet-handle {
  width: 40px;
  height: 4px;
  background: var(--line);
  border-radius: 2px;
  margin: 0 auto 14px;
}

.sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

/* ---------------------------------------------------------------------- */
/* Forms                                                                  */
/* ---------------------------------------------------------------------- */

.field {
  margin-bottom: 14px;
}

.field label {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-soft);
  margin-bottom: 6px;
}

.field input[type='text'],
.field input[type='date'],
.field input[type='time'],
.field input[type='email'],
.field input[type='tel'],
.field textarea,
.field select {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  padding: 12px 12px;
  font-size: 15px;
  font-family: inherit;
  background: var(--surface);
  color: var(--ink);
}

.field textarea {
  min-height: 90px;
  resize: vertical;
}

/* ---------------------------------------------------------------------- */
/* Dashboard                                                              */
/* ---------------------------------------------------------------------- */

.stat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

@media (min-width: 640px) {
  .stat-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 14px;
  cursor: pointer;
  text-align: left;
}

.stat-card:hover {
  border-color: var(--amber);
}

.stat-value {
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 700;
  color: var(--navy);
}

.stat-label {
  font-size: 12px;
  color: var(--ink-soft);
  font-weight: 600;
  margin-top: 2px;
}

.section-title {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin: 26px 0 10px;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 13px;
}

.bar-track {
  flex: 1;
  height: 10px;
  background: var(--line-soft);
  border-radius: 6px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--amber);
  border-radius: 6px;
}

.bar-label {
  width: 130px;
  flex-shrink: 0;
  color: var(--ink-soft);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bar-value {
  width: 40px;
  text-align: right;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--navy);
}

/* ---------------------------------------------------------------------- */
/* Follow-up queue                                                        */
/* ---------------------------------------------------------------------- */

.followup-card {
  border-left: 4px solid var(--amber);
}

.followup-card.overdue {
  border-left-color: var(--red);
}

.followup-card.today {
  border-left-color: var(--amber-deep);
}

.followup-card.future {
  border-left-color: var(--green);
}

.followup-meta {
  font-size: 12px;
  color: var(--ink-faint);
  margin-top: 2px;
}

/* ---------------------------------------------------------------------- */
/* Home screen                                                            */
/* ---------------------------------------------------------------------- */

.hero {
  padding: 28px 4px 8px;
}

.hero-title {
  font-size: 30px;
  margin-bottom: 6px;
}

.hero-sub {
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 1.5;
  margin-bottom: 22px;
}

.role-btn {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  text-align: left;
  padding: 20px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--surface);
  cursor: pointer;
  margin-bottom: 12px;
  box-shadow: var(--shadow-sm);
}

.role-btn:hover {
  border-color: var(--amber);
}

.role-btn-icon {
  font-size: 26px;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--amber-tint);
  border-radius: 12px;
}

.role-btn-title {
  font-weight: 700;
  font-size: 16px;
  color: var(--navy);
}

.role-btn-sub {
  font-size: 12px;
  color: var(--ink-soft);
}

/* ---------------------------------------------------------------------- */
/* Misc                                                                   */
/* ---------------------------------------------------------------------- */

.muted {
  color: var(--ink-soft);
}

.center {
  text-align: center;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: var(--ink-soft);
}

.divider {
  height: 1px;
  background: var(--line);
  margin: 18px 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 9px;
  border-radius: 999px;
  letter-spacing: 0.02em;
}

.badge-green {
  background: var(--green-tint);
  color: var(--green);
}

.badge-amber {
  background: var(--amber-tint);
  color: var(--amber-deep);
}

.badge-red {
  background: var(--red-tint);
  color: var(--red);
}

.qa-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line-soft);
}

.qa-row:last-child {
  border-bottom: none;
}

.qa-text {
  font-size: 14px;
  color: var(--ink);
  flex: 1;
}

.tri-toggle {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.tri-btn {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--surface);
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
}

.tri-btn.yes.on {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}

.tri-btn.no.on {
  background: var(--red);
  border-color: var(--red);
  color: #fff;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.link-back {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-soft);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 10px;
}
