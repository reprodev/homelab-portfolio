/*
  dr.js — measured disaster-recovery facts (V6.1).

  The DR stage's drill is a SIMULATION (DRPipeline's RTO/restored-GB figures are
  scripted). This module holds the opposite: numbers from a real drill, so the
  page can show "simulated" and "measured" side by side without blurring them.

  Source: the lab's PVE-Root failure tabletop (gap #4 closed) and session
  handover log, 2026-11-06. A production HA node (8 GB disk) was restored from a
  Proxmox Backup Server snapshot to an isolated scratch VM with its network
  detached, booted, checked via the guest agent, then destroyed.

  DELIBERATELY OMITTED: VMIDs, datastore names, IPs. Be honest about scale: this
  was one small VM, not a whole-fleet restore — keep `scope` saying so.
*/

export const LAST_REAL_DRILL = {
  date: 'Nov 2026',
  tool: 'Proxmox Backup Server',
  scope: 'Full-VM restore of an 8 GB production node to an isolated scratch VM',
  restore: '11.7 s',
  throughput: '976 MB/s',
  endToEnd: '1 m 20 s',
  endToEndShort: '1m20s',
  steps: ['Restore from PBS snapshot', 'Detach network (no IP clash)', 'Boot + guest-agent check', 'Destroy scratch VM'],
};

// PBS sits alongside Veeam as the hypervisor-native tier (lab ADR-115).
export const PBS_NOTE = 'Deduplicated, with scheduled prune, garbage-collect and verify jobs';
