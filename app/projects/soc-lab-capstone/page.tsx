import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, Shield, Download, CheckCircle2, AlertTriangle } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { SeriesNav } from "@/components/projects/ReadFirst";
import { LangImage } from "@/components/ui/LangImage";
import { ZoomImage } from "@/components/ui/ZoomImage";

export const metadata = {
  title: "SOC Lab Capstone: Threat Intelligence-driven Detection and Response | Kritsada Hongpatsa",
  description:
    "A six-VM open-source SOC that ties MISP intelligence, Wazuh XDR-style correlation across Linux and Windows, and Shuffle's automatic Telegram reporting into one story — 7 end-to-end test cases, real evidence.",
};

const code = "text-sky-300";
const h2 = "text-2xl font-semibold text-neutral-100 sm:text-3xl";
const p = "text-sm font-light leading-relaxed text-neutral-300 sm:text-base";

function Table({ head, rows, mono = 0 }: { head: string[]; rows: ReactNode[][]; mono?: number }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-800">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="border-b border-neutral-800 bg-neutral-900/80 font-mono text-xs uppercase tracking-wider text-neutral-400">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-neutral-800/80 font-light text-neutral-300">
          {rows.map((r, i) => (
            <tr key={i} className="hover:bg-neutral-900/30">
              {r.map((c, j) => <td key={j} className={`px-4 py-2.5 ${j === mono ? "font-mono text-sky-300" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Shot({ src, alt, w, h, label }: { src: string; alt: string; w: number; h: number; label?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
      <ZoomImage src={src} alt={alt} width={w} height={h} className="h-auto w-full object-contain" />
      {label && <figcaption className="border-t border-neutral-800 bg-neutral-900/60 px-4 py-2 text-xs font-light text-neutral-400">{label}</figcaption>}
    </figure>
  );
}

const layers = [
  ["Threat intelligence", "MISP", "IOCs (IP, domain, file hash) curated and tagged soc:block, pulled into Wazuh every 6 hours"],
  ["Detection (XDR)", "Wazuh — endpoint + network + MISP correlated", "17 custom rules (100500–100509, 100516) link Sysmon/auditd/FIM, Suricata and MISP context across both endpoints"],
  ["Response", "Wazuh Active Response", "Confirmed indicators are blocked (iptables / Windows Firewall) or quarantined on the endpoint itself — automatically"],
  ["Notification (SOAR)", "Shuffle and Telegram", "Looks up the confirmed action in MISP and reports the real outcome — notify-only, no approval step"],
];

const topology = [
  ["misp", "Ubuntu Server 24.04 LTS", "2", "3 GB", "60 GB", "192.168.136.149"],
  ["wazuh-server", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.150"],
  ["linux-endpoint", "Ubuntu Server 24.04 LTS", "1", "2 GB", "60 GB", "192.168.136.151"],
  ["win-endpoint", "Windows 10 Pro 22H2", "1", "3 GB", "80 GB", "192.168.136.147"],
  ["shuffler-soar", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.152"],
  ["kali-attacker", "Kali Linux 2026.2", "1", "2 GB", "80 GB", "192.168.136.145"],
];

const testCases = [
  ["1", "SSH from a malicious IP", "linux-endpoint", "100500 → 100511", "Block IP (iptables)"],
  ["2", "Suricata sees a malicious IP", "linux-endpoint", "100501 → 100511", "Block IP (iptables)"],
  ["3", "SMB logon from a malicious IP", "win-endpoint", "100503 → 100511", "Block IP (Windows Firewall)"],
  ["4", "DNS query to a malicious domain", "win-endpoint", "100505 → 100512", "Block domain (hosts file)"],
  ["5", "DNS query to a malicious domain", "linux-endpoint", "100516 → 100512", "Block domain (hosts file)"],
  ["6", "Malicious file (SHA-256 match)", "win-endpoint", "100509 → 100513", "Evidence saved, then delete"],
  ["7", "Malicious file (SHA-256 match)", "linux-endpoint", "100508 → 100513", "Evidence saved, then delete"],
];

export default function SocLabCapstonePage() {
  return (
    <PageShell>
      <Reveal>
        <div className="space-y-12 pb-16">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">
            <ChevronLeft size={14} /> Back to Projects
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-sky-400"><Shield size={12} /> Blue Team · SIEM · XDR · SOAR · Threat Intelligence</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Capstone · Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">Threat Intelligence-driven Detection and Response Lab</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">A six-VM SOC built only from open-source tools: MISP supplies threat intelligence, Wazuh correlates it with endpoint and network telemetry (XDR-style), Active Response blocks or quarantines the confirmed threat on the spot, and Shuffle reports the real outcome on Telegram — automatically, with no human approval step.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["Wazuh 4.14.10", "MISP 2.5.53", "Shuffle", "Telegram Bot API", "Suricata", "auditd", "Sysmon", "Python", "Ubuntu 24.04", "Windows 10 Pro 22H2", "Kali Linux", "VMware"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
            <p className="text-xs font-light text-neutral-400 sm:text-sm">Built across November and December 2026, with a full 7-case re-test batch on 14–15 December 2026. Secrets (MISP auth keys, the Wazuh API password, the Telegram bot token and chat id) are never printed or shown.</p>
          </header>

          <SeriesNav current="/projects/soc-lab-capstone" />

          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
            <LangImage
              srcEn="/events/diagram-08-soc-lab-flow-en.svg"
              srcTh="/events/diagram-08-soc-lab-flow-th.png"
              alt="Six-VM SOC lab: MISP feeds Wazuh, two endpoints report in, Active Response acts automatically, and Shuffle reports the outcome on Telegram"
              width={1500}
              height={1080}
              className="h-auto w-full object-contain"
            />
          </div>

          <section className="space-y-4">
            <h2 className={h2}>The problem</h2>
            <p className={p}>Most organisations already have logs: logins, firewall, Windows events. The logs sit on different machines and nobody joins them. So an attack is noticed late, small events are never linked to one attacker, nobody can tell whether an IP is really malicious, and evidence is lost when someone deletes the malware first. In this lab, 24 hours of normal activity produced 2,529 events; only 37 of them mattered.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>The approach: four layers</h2>
            <Table head={["Layer", "Tool", "Job"]} rows={layers} mono={1} />
            <p className={p}><strong className="font-semibold text-neutral-100">Rule of thumb:</strong> the system acts alone only with evidence (an indicator MISP confirms), and it only ever reports what already happened — it never asks anyone to make the call. Evidence is always collected before anything is deleted.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>Lab topology</h2>
            <p className={p}>Six VMs on VMware Workstation, one NAT network (192.168.136.0/24):</p>
            <Table head={["VM", "OS", "vCPU", "RAM", "Disk", "IP"]} rows={topology} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>7 end-to-end test cases</h2>
            <p className={p}>Every case follows the same pattern: <strong className="font-semibold text-neutral-100">detect → respond → confirm the result → notify.</strong></p>
            <Table head={["#", "Scenario", "Machine", "Detect → Response rule", "Action"]} rows={testCases} mono={-1} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>Results &amp; Evidence (14–15 December 2026)</h2>
            <p className={p}>Four panes, one test run: <code className={code}>wazuh-server</code> tailing <code className={code}>alerts.log</code> live, <code className={code}>win-endpoint</code> reading its own Active Response log over PowerShell, <code className={code}>linux-endpoint</code> showing the FIM evidence JSON, and <code className={code}>kali-attacker</code> running the actual SSH and Scapy-crafted DHCP attacks — five detect→respond chains caught in one shot, each one matching a row in the test-case table above.</p>
            <Shot
              src="/events/capstone-01-live-test-run.png"
              alt="Four-pane terminal capture: wazuh-server tailing alerts.log shows rules 100500→100511, 100501→100511, 100516→100512 and 100508→100513 firing in sequence; win-endpoint PowerShell reads the same confirmations from its own Active Response log; linux-endpoint shows the FIM evidence JSON (sha256, quarantine path); kali-attacker runs the SSH attempt and the Scapy DHCP packet that trigger the chain"
              w={1919} h={1079}
              label="One test run, five rule chains, four machines — 15 December 2026"
            />
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">{[["91,490", "events, last 30 days"], ["5,177", "level-12+ alerts"], ["76", "misp_action confirmations reaching Shuffle"], ["7 / 7", "end-to-end cases reproduced"]].map(([n, l]) => <div key={l} className="rounded-xl border border-neutral-800/80 bg-neutral-900/30 p-3 text-center"><div className="font-mono text-lg font-semibold text-sky-300">{n}</div><div className="text-xs font-light text-neutral-400">{l}</div></div>)}</div>
            <div className="flex items-start gap-2.5 rounded-xl border border-neutral-800/80 bg-neutral-900/30 p-3"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sky-400" /><span className="text-sm font-light text-neutral-300">Every result here traces back to a real log line, JSON record or Telegram message — not a rounded-up pass count. The numbers above come straight from the Wazuh dashboard&apos;s own Threat Hunting view, filtered to the last month.</span></div>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>A dashboard of my own</h2>
            <p className={p}>Wazuh&apos;s own dashboard is built for searching, not for answering &quot;who attacked, how, and did we stop them&quot; at a glance. I&apos;m building a small Node.js app on top of it (project <code className={code}>04-SOC-Dashboard</code>) with no external dependencies: a three-tier view (attacker, technique, affected host) with a drill-down to the raw log behind every claim. It only ever says &quot;blocked&quot; when a block action shows up in the log — otherwise it says &quot;not blocked,&quot; since an alert alone never proves an attack was stopped. It is still in development: the current UI drafts are built and checked against sample data first, before each view gets wired to the real Wazuh queries.</p>
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/wazuh-dashboard-agents-overview.png" alt="Wazuh Dashboard's Agents page: endpoint list, status and OS, searchable but not grouped by attacker or technique" width={1500} height={843} className="h-auto w-full object-contain" /></div>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>What I learned</h2>
            <p className={p}>Configured is not the same as working. A level-15 community rule fired 29 times, all false positives. Ping-triggered blocks were late because of a Suricata flow timeout. A sync script once overwrote 1,000 indicators with one. A stale lock file froze the Manager. Each was found only by checking real output, not by trusting that a green dashboard meant the pipeline was actually doing its job.</p>
          </section>

          <section className="rounded-2xl border border-amber-900/50 bg-amber-950/20 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-neutral-100"><AlertTriangle size={18} className="text-amber-400" /> Limits &amp; next steps</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
              <li>Closed lab network, one endpoint per OS, and a dedupe window keyed per-rule rather than per-indicator — a second distinct IOC inside the same window may not re-alert.</li>
              <li>Shuffle&apos;s Python nodes build their script from alert text without escaping it — flagged as a possible injection path, not yet tested.</li>
              <li>Plain HTTP on the internal Shuffle webhook, and several of its ports (backend API, OpenSearch) are still open with no restriction.</li>
              <li>No case management and no feedback loop back to MISP (a confirmed block never becomes a Sighting).</li>
              <li><strong className="font-semibold text-neutral-100">Next:</strong> TheHive for case management, pushing confirmed IOCs back to MISP as Sightings, HTTPS everywhere, rotating every key, and more endpoints.</li>
            </ul>
            <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300"><strong className="font-semibold text-neutral-100">In progress:</strong> moving the stack off a personal workstation onto a dedicated lab environment that can stay up continuously. A deliberately vulnerable web host is already enrolled as a monitored endpoint, so an attack like remote code execution can be run end to end next, instead of only the scripted test cases above. A review with my supervisor also set the next bar: make the alert notification read like a real unknown-attacker case instead of one pre-matched to threat intel, and bring every signal into one dashboard view.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>Downloads</h2>
            <div className="flex flex-wrap items-center gap-3">
              <a href="/downloads/SIEM-XDR-Wazuh-MISP-manual-v3-TH.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-sky-800 bg-sky-950/40 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-900/50">
                <Download size={16} /> Manual (TH, PDF)
              </a>
              <span className="text-xs font-light text-neutral-500">Scripts (siem-xdr-lab) and slides: coming soon</span>
            </div>
          </section>

          <div className="flex items-center justify-between border-t border-neutral-800/80 pt-6">
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> All Projects</Link>
            <Link href="/projects/start-here" className="text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">Start here</Link>
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
