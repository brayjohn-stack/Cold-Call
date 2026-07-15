:root {
  /* Color */
  --bg: #f4f5f2;
  --surface: #ffffff;
  --surface-raised: #ffffff;
  --ink: #16232e;
  --ink-soft: #51606d;
  --ink-faint: #8a97a1;
  --navy: #16232e;
  --navy-soft: #22333f;
  --slate: #3b4b5c;
  --line: #e1e4df;
  --line-soft: #ecefe9;
  --amber: #d98f3c;
  --amber-deep: #b56f26;
  --amber-tint: #faf0e0;
  --green: #4c8f66;
  --green-tint: #e9f3ec;
  --red: #b85450;
  --red-tint: #f8ebea;
  --blue-tint: #e9eef3;

  /* Type */
  --font-display: -apple-system, 'Segoe UI', ui-sans-serif, system-ui, sans-serif;
  --font-body: -apple-system, 'Segoe UI', ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, 'SF Mono', 'Cascadia Mono', 'JetBrains Mono', Menlo, Consolas, monospace;

  /* Scale */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --shadow-sm: 0 1px 2px rgba(22, 35, 46, 0.06);
  --shadow-md: 0 6px 20px rgba(22, 35, 46, 0.10);
  --shadow-lg: 0 16px 40px rgba(22, 35, 46, 0.16);

  color-scheme: light;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  height: 100%;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

button {
  font-family: inherit;
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-display);
  letter-spacing: -0.02em;
  margin: 0;
  color: var(--navy);
}

a {
  color: inherit;
}

.mono {
  font-family: var(--font-mono);
}

/* Visible keyboard focus everywhere */
:focus-visible {
  outline: 3px solid var(--amber);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
