/*
  observability.js — the real monitoring stack.

  Before V5.3 this layer was three badges (Prometheus / Grafana / Netdata) next to
  sparklines labelled "Sim". Netdata was never actually deployed; the rest of a
  genuine stack was missing. This file names what actually runs.

  DELIBERATELY OMITTED: port numbers, host IPs, dashboard URLs. They add nothing to
  a portfolio reader and everything in src/ is publicly readable. Retention windows
  and topology *are* included — they're the interesting engineering detail.
*/

export const OBSERVABILITY_GROUPS = [
  {
    id: 'metrics',
    label: 'Metrics',
    color: 'emerald',
    items: [
      { name: 'Prometheus', detail: '30-day retention' },
      { name: 'Grafana', detail: 'Dashboards' },
      { name: 'cAdvisor', detail: 'Per-container' },
      { name: 'Node Exporter', detail: 'Fleet-wide' },
      { name: 'Pulse', detail: 'Hypervisor' },
      { name: 'Glances', detail: 'Host-level' },
    ],
  },
  {
    id: 'alerting',
    label: 'Alerting',
    color: 'amber',
    items: [
      { name: 'Alertmanager', detail: 'Routes to Telegram' },
      { name: 'Uptime Kuma', detail: 'Dual instance' },
      { name: 'Blackbox Exporter', detail: 'Synthetic probes' },
      { name: 'Healthchecks', detail: "Dead man's switch" },
      // V5.7 — each verified running in the lab's handover log (2026-09).
      { name: 'Healthcheck Watchdog', detail: '87% container coverage' },
      { name: 'SLA Reports', detail: 'Monthly, from Uptime Kuma' },
      { name: 'CVE Watchdog', detail: 'CISA KEV · every 4h' },
    ],
  },
  {
    id: 'logs',
    label: 'Logs',
    color: 'azure',
    items: [
      { name: 'Loki', detail: '7-day retention' },
      { name: 'Dozzle', detail: 'Hub + 5 agents' },
    ],
  },
  {
    id: 'network',
    label: 'Network',
    color: 'muted',
    items: [
      { name: 'WatchYourLAN', detail: 'Device discovery' },
      { name: 'Speedtest Tracker', detail: '6-hourly ISP probes' },
    ],
  },
];

/*
  The alert path — animated in WorkloadLayer, driven by the existing
  SIM_EVENTS.ddos event (no new bus vocabulary; invariant §1).
  `t` is the ms offset at which each stage lights once an alert fires.
*/
export const ALERT_PATH = [
  { id: 'scrape', label: 'Scrape', sub: 'node_exporter', t: 0 },
  { id: 'rule', label: 'Rule Eval', sub: 'threshold breach', t: 500 },
  { id: 'alertmanager', label: 'Alertmanager', sub: 'group · dedupe', t: 1000 },
  { id: 'telegram', label: 'Telegram', sub: 'delivered', t: 1500 },
];

/*
  The design decision worth stating out loud: a second Uptime Kuma instance runs
  on the bare-metal Pi 4 control head, not on the hypervisor it watches — so the
  thing that alerts survives the thing that fails.

  V6.1 (2026-11): this used to name a dedicated Pi Zero "Monitor Node". That node
  was retired 2026-10-24 and its Blackbox probes consolidated onto the data core;
  the copy now describes where the independent monitor actually runs.
*/
export const OUT_OF_BAND_NOTE = {
  title: 'Out-of-Band by Design',
  body:
    'A second uptime monitor runs on the bare-metal Pi 4 control head, not on the ' +
    'hypervisor it watches. When the Proxmox host goes down, the thing that tells ' +
    'me it went down is still up.',
};

/*
  V6.1 — a self-built tool, described but not linked: its repo is private. Every
  claim below is verified against the tool's own README / CHANGELOG (2026-11):
  13 guards, 6/6 mutants caught, AST guard against any action-performing code.
  DELIBERATELY OMITTED: host, port, URL — it is LAN-only by design.
*/
export const WALLPANEL_NOTE = {
  title: 'Self-Built Wallpanel',
  tag: 'Private build',
  body:
    'A read-only status panel for the living-room wall. Its rules are about honesty: a ' +
    'value it could not measure draws "—", never a reassuring 0; a feed that freezes ' +
    'greys the whole panel out under a STALE badge; and nothing on it can perform an ' +
    'action — enforced by a code check, not convention.',
  proof: '13 guards · each one proven able to fail by a planted bug (6/6 caught)',
};
