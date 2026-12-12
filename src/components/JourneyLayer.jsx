import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from './Card';
import Badge from './Badge';
import { Calendar, CheckCircle2, ChevronRight, Server, Cloud, ShieldCheck, Cpu, Circle, Clock } from 'lucide-react';
import { playSound } from '../lib/audio';
import { K3S_CLUSTER } from '../data/fleet';
import { LAST_REAL_DRILL } from '../data/dr';

const JourneyLayer = () => {
  const [activeMonth, setActiveMonth] = useState(1);

  const roadmapData = [
    {
      month: 1,
      title: "Month 1: Enterprise On-Prem Base",
      subtitle: "Securing & standardizing the compute fleet",
      status: "100% COMPLETE",
      color: "emerald",
      icon: Server,
      achievements: [
        {
          title: "Pull-Based GitOps Reconciliation (systemd)",
          desc: "Every fleet node runs a systemd timer that git-pulls its own workload repository and re-applies its Docker Compose state on a fixed interval — replacing push-based scripting with self-healing, pull-based reconciliation and no central control plane to keep alive.",
          evidence: "Per-node GitOps repositories, SSH deploy key authentication, passwordless pull, automated drift correction."
        },
        {
          title: "Lightweight Observability Stack (Prometheus + Grafana)",
          desc: "Provisioned the Prometheus operator stack customized for tight 2GB RAM limits (disabled Alertmanager, tuned retention to 1 day, capped StatefulSet memory at 512Mi).",
          evidence: "Enabled custom systemd swapfiles across physical nodes to prevent CPU thrashing."
        },
        {
          title: "Vulnerability Scanning & Supply Chain SecOps",
          desc: "Hardwired a three-tool security gate into GitLab CI: gitleaks for committed secrets, checkov for IaC misconfiguration, and Trivy for image and config CVEs — the Trivy stage fails the build outright on HIGH or CRITICAL findings.",
          evidence: "gitleaks · checkov · trivy running on every merge request; zero High/Critical CVE threshold enforced as a hard gate, not a warning."
        }
      ]
    },
    {
      month: 2,
      title: "Month 2: Scaling to Hybrid Cloud",
      subtitle: "Bridging physical hypervisors with secure cloud IaC",
      status: "100% COMPLETE",
      color: "azure",
      icon: Cloud,
      achievements: [
        {
          title: "Production AWS Multi-AZ Networking",
          desc: "Declaratively built a Multi-AZ VPC using modularized HashiCorp Terraform in eu-west-2, distributed across symmetric Availability Zones with isolated public and private subnet boundaries.",
          evidence: "Deliberately NAT-Gateway-free — the single largest idle cost in a typical VPC — keeping the whole network at £0/mo when nothing is running."
        },
        {
          title: "Secure S3 Backend State Locking",
          desc: "Bootstrapped remote Terraform state in S3 with AES256 server-side encryption and native S3 state locking, so concurrent runs cannot corrupt state without paying for a separate lock table.",
          evidence: "Versioned state bucket, encrypted at rest, VPC outputs consumed downstream by workload configurations."
        },
        {
          title: "Serverless Compute — Cost-First Sizing",
          desc: "Migrated a Flask status container to AWS ECS Fargate at minimal bounds (0.25 vCPU / 512MB RAM), running a single task in a public subnet to avoid NAT charges entirely.",
          evidence: "A cost exercise as much as an engineering one: the design target was demonstrable multi-AZ IaC competence at effectively zero idle spend, not production-scale resilience."
        }
      ]
    },
    {
      month: 3,
      title: "Month 3: Hardening & Interactive Telemetry",
      subtitle: "Showcasing resilience, live telemetry, and visual assets",
      status: "IN PROGRESS",
      color: "amber",
      icon: ShieldCheck,
      achievements: [
        {
          title: "Interactive SVG GitOps Topology Canvas",
          desc: "Redesigned the Logical Layer dashboard into a coordinate-anchored dynamic SVG path canvas illustrating the GitOps hybrid trace loop in real-time.",
          evidence: "Laser path wave particles, pulsating node sonar rings, and custom brand morph graphics."
        },
        {
          title: "K3s Pod Autoscaler & Load Balancer Sandbox",
          desc: "Built a fully reactive Horizontal Pod Autoscaler (HPA) simulation demonstrating automatic pod scaling, HAProxy load distribution, and Web Audio acoustic chimes.",
          evidence: "Zero-dependency auditory oscillators, and framer-motion replica scale-up animations."
        },
        {
          title: "CV Rebranding & Interview Drills (Handoff Draft)",
          desc: "Reframing homelab assets as a high-fidelity automated hybrid-cloud infrastructure sandbox, utilizing standard-compliant STAR storytelling frameworks.",
          evidence: "Detailed technical interview runbooks focusing on DevSecOps, IaC, and S3 DR protocols."
        },
        {
          title: "Packer Golden-Image Pipeline",
          desc: "Designed to bake Ubuntu 24.04 and Windows Server 2025 Proxmox templates (cloud-init + guest agent preinstalled) via Packer on a self-hosted CI runner, so Terraform clones from a versioned, reproducible image instead of a hand-built template.",
          evidence: "Honest status: parked (Oct 2026). The HCL is written and packer validate gates every merge request, but no image has been built yet — VMs still clone from a cloud-init template."
        },
        {
          title: "K3s GitOps Foundation (ArgoCD)",
          desc: `Promoted the ${K3S_CLUSTER.nodes}-node K3s cluster from rebuildable sandbox to a real workload target in ${K3S_CLUSTER.since}: ${K3S_CLUSTER.gitops} reconciles it from Git, on ${K3S_CLUSTER.stack.join(', ')}.`,
          evidence: `Migrated so far: ${K3S_CLUSTER.migrated.join(', ')} (${K3S_CLUSTER.pods} pods). Most containers still run on the Docker data core.`
        },
        {
          title: "Proven Full-VM Restore (Proxmox Backup Server)",
          desc: `Closed a gap found in a hypervisor-failure tabletop — "no full-VM restore has ever been proven" — with a live drill in ${LAST_REAL_DRILL.date}: ${LAST_REAL_DRILL.scope.charAt(0).toLowerCase()}${LAST_REAL_DRILL.scope.slice(1)}.`,
          evidence: `Restored in ${LAST_REAL_DRILL.restore} at ${LAST_REAL_DRILL.throughput}; ${LAST_REAL_DRILL.endToEnd} end-to-end including boot and guest-agent verification, then the scratch VM was destroyed.`
        }
      ]
    },
    {
      month: 4,
      title: "Future Roadmap: Cloud Migration",
      subtitle: "Offsite S3 / Glacier replication, hybrid DNS & cloud burst compute",
      status: "PLANNED",
      color: "purple",
      icon: Cpu,
      achievements: [
        {
          title: "Veeam S3 & Glacier Deep Archive Target",
          desc: "Moving the daily offsite backup copy from Dropbox directly to encrypted AWS S3 buckets. Bootstrapping bucket lifecycle rules to auto-transition historic backups to Glacier Deep Archive, securing 99.999999999% durability at less than $0.00099/GB.",
          evidence: "Restricted AWS IAM user policies, bucket KMS key rotation, lifecycle transitions."
        },
        {
          title: "Hybrid DNS & Edge Routing (Route 53)",
          desc: "Integrating local Cloudflared/Nginx ingress endpoints with AWS Route 53 global dynamic DNS zones to allow resilient hybrid name resolution and active-passive routing failovers.",
          evidence: "Route 53 hosted zones, IAM dynamic DNS profiles, hybrid routing latency policies."
        },
        {
          title: "Serverless Burst-Compute Tasks (ECS Fargate)",
          desc: "Containerizing secondary workloads and configuring AWS on-demand task runners to dynamically scale out to ECS Fargate during Proxmox physical hypervisor maintenance windows.",
          evidence: "Serverless Task definitions, GitOps-triggered cloud burst automation webhooks."
        }
      ]
    }
  ];

  return (
    <div className="space-y-8 font-mono text-meta text-slate-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Month Selector Buttons - 4 Columns */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-meta font-black uppercase tracking-[0.3em] text-white/55 mb-6 flex items-center gap-2">
            <Calendar size={12} className="text-azure-light" /> Modernization Phases
          </h4>
          
          <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
            {roadmapData.map((phase) => {
              const isActive = activeMonth === phase.month;
              const Icon = phase.icon;
              
              const accentColor = 
                phase.month === 1 ? 'border-emerald-500/30 text-emerald-400' :
                phase.month === 2 ? 'border-azure/30 text-azure' :
                phase.month === 3 ? 'border-amber-500/30 text-amber-400' :
                'border-purple-500/30 text-purple-400';
              
              return (
                <motion.button
                  key={phase.month}
                  whileHover={{ x: isActive ? 0 : 5, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    setActiveMonth(phase.month);
                    playSound('click', { gain: 0.01 });
                  }}
                  className={`flex-1 shrink-0 w-[75vw] lg:w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-300 backdrop-blur-md relative snap-center ${
                    isActive 
                      ? 'bg-slate-900/60 border-white/20 shadow-xl' 
                      : 'bg-slate-950/20 border-white/5 hover:border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`p-2 bg-black/40 rounded-xl border border-white/5 ${isActive ? accentColor : 'text-slate-400'}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-black italic text-white uppercase text-tag tracking-tight truncate">
                        {phase.month === 4 ? 'Future' : `Month ${phase.month}`}
                      </span>
                      <span className={`text-micro font-black px-1.5 py-0.5 border rounded uppercase tracking-tighter ${accentColor}`}>
                        {phase.status}
                      </span>
                    </div>
                    <p className="text-label text-slate-400 font-medium truncate">{phase.subtitle}</p>
                  </div>
                  
                  {isActive && (
                    <div className={`absolute right-3 top-1/2 -translate-y-1/2 hidden lg:block ${accentColor}`}>
                      <ChevronRight size={16} />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Detailed Timeline Panel - 8 Columns */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {activeMonth && (
              <motion.div
                key={activeMonth}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card 
                  title={
                    <div className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        activeMonth === 1 ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' :
                        activeMonth === 2 ? 'bg-blue-400 shadow-[0_0_8px_#3b82f6]' :
                        activeMonth === 3 ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]' :
                        'bg-purple-400 shadow-[0_0_8px_#a855f7]'
                      }`} />
                      <span>{roadmapData.find(p => p.month === activeMonth).title}</span>
                    </div>
                  }
                  glowColor={
                    activeMonth === 1 ? 'rgba(16, 185, 129, 0.08)' :
                    activeMonth === 2 ? 'rgba(96, 165, 250, 0.08)' :
                    activeMonth === 3 ? 'rgba(245, 158, 11, 0.08)' :
                    'rgba(168, 85, 247, 0.08)'
                  }
                  className="border border-white/5"
                >
                  <div className="space-y-6">
                    {(() => {
                      const phase = roadmapData.find(p => p.month === activeMonth);
                      const isComplete = phase.status.includes("COMPLETE");
                      const isInProgress = phase.status.includes("IN PROGRESS");
                      
                      return phase.achievements.map((item, idx) => {
                        let dotClass = 'bg-emerald-400 shadow-[0_0_6px_#10b981]';
                        let StatusIcon = <CheckCircle2 size={11} className="text-emerald-400 shrink-0" />;
                        
                        if (isInProgress) {
                          dotClass = 'bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.8)] animate-pulse';
                          StatusIcon = <Clock size={11} className="text-amber-400 animate-pulse shrink-0" />;
                        } else if (!isComplete) {
                          dotClass = 'bg-purple-500/80 shadow-[0_0_6px_rgba(168,85,247,0.5)]';
                          StatusIcon = <Circle size={11} className="text-purple-400 shrink-0" />;
                        }
                        
                        return (
                          <div key={idx} className="flex gap-4 items-start border-l border-white/5 pl-4 ml-1 relative">
                            {/* Dynamic timeline node indicator */}
                            <div className={`absolute -left-[5px] top-1.5 w-2 h-2 rounded-full border border-[#050505] ${dotClass}`} />
                            
                            <div className="space-y-1.5 flex-1 min-w-0">
                              <h5 className="text-meta-lg font-black text-white italic uppercase tracking-tight flex items-center gap-2">
                                <span>{item.title}</span>
                                {StatusIcon}
                              </h5>
                              <p className="text-meta text-slate-400 font-medium leading-relaxed italic">
                                {item.desc}
                              </p>
                              <div className="flex items-center gap-1.5 pt-1">
                                <span className="text-micro font-black uppercase text-slate-400 tracking-wider">Telemetry Evidence:</span>
                                <span className={`text-label font-mono font-bold tracking-tight border px-2 py-0.5 rounded-md truncate
                                  ${isComplete 
                                    ? 'bg-emerald-950/10 border-emerald-500/10 text-emerald-300' 
                                    : isInProgress 
                                      ? 'bg-amber-950/10 border-amber-500/10 text-amber-300' 
                                      : 'bg-purple-950/10 border-purple-500/10 text-purple-300'
                                  }`}
                                >
                                  {item.evidence}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default JourneyLayer;
