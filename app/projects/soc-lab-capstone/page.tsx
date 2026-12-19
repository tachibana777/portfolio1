import Link from "next/link";
import { ChevronLeft, Shield, Download, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { SeriesNav } from "@/components/projects/ReadFirst";
import { LangImage } from "@/components/ui/LangImage";

export const metadata = {
  title: "SOC Lab Capstone: Threat Intelligence-driven Detection and Response | Kritsada Hongpatsa",
  description:
    "A six-VM open-source SOC that ties MISP intelligence, Wazuh correlation across Linux and Windows, and a Telegram-approved Shuffle playbook into one story.",
};

const layers = [
  ["Threat intelligence", "MISP", "Known-bad IPs, domains and file hashes, pushed to Wazuh every 6 hours"],
  ["SIEM", "Wazuh Manager, Indexer and Dashboard", "One place to search every log"],
  ["EDR / XDR-style", "Wazuh agents and my own rules", "Watch each host, link events from the same source within 10 minutes"],
  ["SOAR", "Shuffle and Telegram", "Act automatically when MISP confirms; ask a human when it does not"],
];

const results = [
  "Every result here traces back to a real log line or timestamp, not a rounded-up pass count; anything that did not fully check out was re-queued for another test run rather than marked done.",
  "A six-stage attack from Kali was linked into level-15 alerts within about 8 minutes.",
  "From alert to firewall block took about 1 second, and the block released itself after 60 seconds.",
  "Malware files (EICAR) were zipped, sent to the evidence store with a restricted key and hash-checked before the original was removed.",
  "Windows detection worked the same way as Linux: an encoded PowerShell test raised rule 100700 within seconds.",
  "Every SOAR action is auditable: 71 events in 30 days.",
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
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-sky-400"><Shield size={12} /> Blue Team · SIEM · EDR · XDR · SOAR · Threat Intelligence</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Capstone · Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">Threat Intelligence-driven Detection and Response Lab</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">A small SOC built only from open-source tools: Wazuh (SIEM / XDR-style correlation), MISP (threat intelligence) and Shuffle (SOAR), protecting one Linux and one Windows host, with a human approving risky actions on Telegram.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["Wazuh 4.14.9", "MISP 2.5.51", "Shuffle", "Telegram Bot API", "Suricata", "auditd", "Sysmon", "Node.js", "Ubuntu 24.04", "Windows 10", "Kali Linux", "VMware"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
          </header>

          <SeriesNav current="/projects/soc-lab-capstone" />

          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
            <LangImage
              srcEn="/events/diagram-06-soc-lab-architecture-en.png"
              srcTh="/events/diagram-06-soc-lab-architecture-th.png"
              alt="Six-VM SOC lab: MISP feeds Wazuh, two endpoints report in, and Shuffle asks a human on Telegram"
              width={6442}
              height={2163}
              className="h-auto w-full object-contain"
            />
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">The problem</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base">Most organisations already have logs: logins, firewall, Windows events. The logs sit on different machines and nobody joins them. So an attack is noticed late, small events are never linked to one attacker, nobody can tell whether an IP is really malicious, and evidence is lost when someone deletes the malware first. In this lab, 24 hours of normal activity produced 2,529 events; only 37 of them mattered.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">The approach: four layers</h2>
            <div className="overflow-x-auto rounded-xl border border-neutral-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-neutral-800 bg-neutral-900/80 font-mono text-xs uppercase tracking-wider text-neutral-400"><tr><th className="px-4 py-3 font-medium">Layer</th><th className="px-4 py-3 font-medium">Tool</th><th className="px-4 py-3 font-medium">Job</th></tr></thead>
                <tbody className="divide-y divide-neutral-800/80 font-light text-neutral-300">{layers.map(([l, t, j]) => <tr key={l} className="hover:bg-neutral-900/30"><td className="px-4 py-2.5 font-medium text-neutral-200">{l}</td><td className="px-4 py-2.5 font-mono text-sky-300">{t}</td><td className="px-4 py-2.5">{j}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base"><strong className="font-semibold text-neutral-100">Rule of thumb:</strong> the system acts alone only with evidence (an IP that MISP confirms). Anything uncertain goes to a person. Evidence is always collected before anything is deleted.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">Results (17 to 22 November 2026)</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">{results.map((r) => <div key={r} className="flex items-start gap-2.5 rounded-xl border border-neutral-800/80 bg-neutral-900/30 p-3"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sky-400" /><span className="text-sm font-light text-neutral-300">{r}</span></div>)}</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/edr-09-agents-linux-windows-active.png" alt="agent_control output: a Linux agent and a Windows agent both Active" width={895} height={290} className="h-auto w-full object-contain" /></div>
              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/xdr-05-correlation-level15-30d.png" alt="Level-15 correlations over 30 days" width={1440} height={700} className="h-auto w-full object-contain" /></div>
              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/edr-07-kali-ping-blocked-released.png" alt="Kali ping: 100 percent loss while blocked, then answers after the 60 second release" width={1000} height={500} className="h-auto w-full object-contain" /></div>
              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/soar-08-telegram-approval-card.png" alt="Telegram approval card with Approve and Reject buttons" width={585} height={385} className="h-auto w-full object-contain" /></div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">A dashboard of my own</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base">Wazuh&apos;s own dashboard is built for searching, not for answering &quot;who attacked, how, and did we stop them&quot; at a glance. I&apos;m building a small Node.js app on top of it with no external dependencies: a three-tier view (attacker, technique, affected host) with a drill-down to the raw log behind every claim. Its classification rules have 13 automated tests passing, and it only ever says &quot;blocked&quot; when a block action shows up in the log &mdash; otherwise it says &quot;not blocked,&quot; since an alert alone never proves an attack was stopped.</p>
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><LangImage srcEn="/events/wazuh-dashboard-agents-overview.png" alt="Wazuh Dashboard's Agents page: endpoint list, status and OS, searchable but not grouped by attacker or technique" width={1500} height={843} className="h-auto w-full object-contain" /></div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">What I learned</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base">Configured is not the same as working. A level-15 community rule fired 29 times, all false positives. Ping-triggered blocks were late because of a Suricata flow timeout. A sync script once overwrote 1,000 indicators with one. A stale lock file froze the Manager. Each was found only by checking real output.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">Limits and next steps</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base">Closed lab network, one endpoint per OS, a randomly sampled IP list, and a plain-HTTP webhook. Next steps: TheHive for case management, pushing confirmed IOCs back to MISP, HTTPS everywhere, rotating every key, and more endpoints.</p>
            <p className="text-sm font-light leading-relaxed text-neutral-300 sm:text-base"><strong className="font-semibold text-neutral-100">In progress:</strong> moving the stack off a personal workstation onto a dedicated lab environment that can stay up continuously. A deliberately vulnerable web host is already enrolled as a monitored endpoint, so an attack like remote code execution can be run end to end next, instead of only the scripted multi-stage demo. A review with my supervisor also set the next bar: make the alert notification read like a real unknown-attacker case instead of one pre-matched to threat intel, and bring every signal into one dashboard view.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">Downloads</h2>
            <div className="flex flex-wrap items-center gap-3">
              <a href="/downloads/SIEM-XDR-Wazuh-MISP-manual-v3-TH.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-sky-800 bg-sky-950/40 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-900/50">
                <Download size={16} /> Manual (TH, 67 pages, PDF)
              </a>
              {/* TODO(portfolio-update): add a link to the siem-xdr-lab scripts once the GitHub repo is published (and fix <GITHUB_USER> in its README). Slides (TH) can be added once exported to PDF. */}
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
