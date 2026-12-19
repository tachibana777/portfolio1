import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronLeft, Shield } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { ReadFirst, SeriesNav } from "@/components/projects/ReadFirst";
import { ZoomImage } from "@/components/ui/ZoomImage";

export const metadata = {
  title: "Wazuh SOAR Lab: Shuffle Auto-Response and Telegram Notification | Kritsada Hongpatsa",
  description:
    "Shuffle turns a Wazuh Active Response result into a readable report: look up the indicator in MISP, then post what already happened on the endpoint to Telegram. No human approval step, by design.",
};

const code = "text-sky-300";
const h2 = "text-2xl font-semibold text-neutral-100 sm:text-3xl";
const p = "text-sm font-light leading-relaxed text-neutral-300 sm:text-base";
const a = "text-sky-300 hover:underline";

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

function Pre({ children }: { children: string }) {
  return <div className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs text-emerald-400"><pre>{children}</pre></div>;
}

function Step({ title, where, children }: { title: string; where?: string; children: ReactNode }) {
  return (
    <div className="space-y-3 rounded-2xl border border-neutral-800 bg-panel p-5">
      <h3 className="font-semibold text-neutral-100">{title}</h3>
      {where && <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">Where: {where}</p>}
      <div className="space-y-3 text-sm font-light leading-relaxed text-neutral-300">{children}</div>
    </div>
  );
}

const overview = [
  ["Platform", "Shuffle on shuffler-soar (192.168.136.152), Docker Compose, 5 containers (shuffle-backend, shuffle-frontend, shuffle-opensearch and others). Web UI on 3443/TCP, Webhook receiver on 3001/TCP"],
  ["Workflow", "Soc_Alert — the only workflow built"],
  ["Trigger", "Wazuh's ossec.conf <integration> block posts to the Webhook whenever a rule in group misp_action (100511–100515) fires — i.e. after Active Response has already acted on the endpoint"],
  ["Node chain", "Webhook → Extract ioc → MISP lookup → Action text → Notify telegram"],
  ["Decision step", "None. The workflow is fully automatic end to end: detect → act (Wazuh Active Response) → look up context in MISP → notify. There is no approve/reject step anywhere in it"],
  ["Hardening", "DOCKER-USER iptables rules restrict 3443 (UI) to the admin host and 3001 (Webhook) to wazuh-server only — incomplete: see Findings & Limits"],
];

const prepare = [
  ["misp", "MISP 2.5.53, IOC store", "Ubuntu Server 24.04 LTS", "2", "3 GB", "60 GB", "192.168.136.149"],
  ["wazuh-server", "Manager + Indexer + Dashboard (all-in-one)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.150"],
  ["linux-endpoint", "Wazuh Agent, auditd, Suricata", "Ubuntu Server 24.04 LTS", "1", "2 GB", "60 GB", "192.168.136.151"],
  ["win-endpoint", "Wazuh Agent, Sysmon", "Windows 10 Pro 22H2", "1", "3 GB", "80 GB", "192.168.136.147"],
  ["shuffler-soar", "Shuffle (Docker Compose)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.152"],
  ["kali-attacker", "Attacker box for the test cases", "Kali Linux 2026.2", "1", "2 GB", "80 GB", "192.168.136.145"],
];

const design = `Wazuh (misp_action group, rules 100511–100515)
    │  ossec.conf <integration> → Webhook, plain HTTP, internal network only
    ▼
Webhook  →  Extract ioc  →  MISP lookup  →  Action text  →  Notify telegram
          (Execute python)  (restSearch,   (Execute python,   (Send message,
                              read-only     builds the         bot token as a
                              shuffle@      message from        Shuffle
                              soc.lab key)  both MISP AND       Authentication,
                                            the endpoint's      never shown in
                                            own result)         Debug output)`;

const confirmRules = [
  ["100510", "3", "Base rule: any misp_ar.action JSON line from the agent is parsed"],
  ["100511", "12", "block_ip succeeded"],
  ["100512", "12", "block_domain succeeded"],
  ["100513", "13", "remove_file succeeded (evidence saved, then the file deleted)"],
  ["100514", "14", "The action failed"],
  ["100515", "8", "The action was skipped (e.g. the target was on the allowlist)"],
];

export default function WazuhSoarLabPage() {
  return (
    <PageShell>
      <Reveal>
        <div className="space-y-12 pb-16">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> Back to Projects</Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-emerald-400"><Shield size={12} /> Blue Team &amp; SOAR</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">Wazuh SOAR Lab: Shuffle Auto-Response and Telegram Notification</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">Shuffle does not decide anything. It looks up the indicator in MISP and reports, on Telegram, what Wazuh Active Response already did on the endpoint — automatically, with no human approval step.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["Shuffle (Docker)", "Wazuh 4.14.10", "MISP 2.5.53", "Telegram Bot API", "Python", "iptables", "Windows Firewall", "Ubuntu 24.04"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
            <p className="text-xs font-light text-neutral-400 sm:text-sm">Part 3 of the MISP → XDR → SOAR home lab. Built and exercised repeatedly through November and December 2026, with a full re-test batch on 14–15 December 2026. Secrets (MISP auth keys, the Wazuh API password, the Telegram bot token and chat id) are never printed or shown.</p>
          </header>

          <div className="rounded-xl border border-sky-900/50 bg-sky-950/20 p-4 text-sm font-light text-neutral-300">
            <strong className="font-semibold text-sky-300">Notify-only, by design.</strong> Only the confirmation rules (100511–100515 — &quot;the block/quarantine already happened&quot;) are forwarded to Shuffle, never the raw detection rules. So the Telegram message always arrives <em>after</em> the endpoint has already been protected, carrying the real outcome, not a request to act.
          </div>

          <SeriesNav current="/projects/wazuh-soar-lab" />

          <ReadFirst
            part="SOAR"
            intro={[
              ["What this part is", "Shuffle is the layer that turns a Wazuh Active Response result into something a person can read without opening the dashboard: it asks MISP for context on the indicator, then posts the outcome to Telegram."],
              ["Why I added it", "XDR already blocks or quarantines a threat on the endpoint by itself. Without this part, the only way to know it happened was to go and check the Wazuh dashboard. Shuffle adds that visibility on its own, without slowing the response down or putting a person in the loop before the action."],
              ["How it differs from the others", <>MISP supplies the indicators, XDR (endpoint + network + Active Response) detects and acts, <strong className="font-semibold text-neutral-100">SOAR only reports what already happened</strong>, with the matching MISP record attached.</>],
            ]}
            image={{ src: "/events/soar-01-workflow-canvas.png", alt: "Shuffle workflow canvas, workflow Soc_Alert: Wazuh alert webhook, Extract ioc, MISP lookup, a Python node, Notify telegram — no approval node anywhere on the canvas", width: 1919, height: 1079 }}
            afterImage={[
              ["Prepare", <>The <Link href="/projects/misp-threat-intel-lab" className={a}>MISP</Link> and <Link href="/projects/wazuh-xdr-lab" className={a}>XDR</Link> pages working, and a Shuffle VM reachable from wazuh-server.</>],
            ]}
            checklist={[
              "A misp_action alert (100511–100515) reaches the webhook and all 4 nodes complete",
              "The MISP lookup still produces a usable Telegram message when the indicator has no match",
              "The message matches the real rule, agent and action taken on the endpoint — not a generic template",
            ]}
            learn="Keeping a SOAR workflow notify-only instead of decision-making; running Shuffle with least exposure (its own ports restricted by iptables); why only post-action confirmation rules are forwarded, never raw detections."
            limits="Open ports still unrestricted on the Shuffle host, and no case-management/feedback-to-MISP loop yet — see Findings & Limits."
          />

          <section className="space-y-4">
            <h2 className={h2}>1. Overview</h2>
            <Table head={["Item", "Detail"]} rows={overview} mono={-1} />
            <h3 className="pt-2 font-semibold text-neutral-100">What to prepare</h3>
            <Table head={["Machine", "Role", "OS", "vCPU", "RAM", "Disk", "IP"]} rows={prepare} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>2. Design</h2>
            <Pre>{design}</Pre>
            <p className={p}>The trigger is Wazuh&apos;s own <code className={code}>&lt;integration&gt;</code> block in <code className={code}>ossec.conf</code>, scoped to <code className={code}>&lt;group&gt;misp_action&lt;/group&gt;</code>. That group is the five confirmation rules below — never the raw detection rules (100500–100509, 100516) — so Shuffle only ever sees an alert after the endpoint has already responded.</p>
            <Table head={["Rule", "Level", "Meaning"]} rows={confirmRules} mono={0} />
            <ul className="list-disc space-y-2 pl-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              <li><strong className="font-semibold text-neutral-100">Extract ioc</strong> (Execute python) pulls the indicator out of the alert&apos;s own <code className={code}>data.misp_ar.ioc</code> field — the same value Wazuh used to act, not a re-derived one.</li>
              <li><strong className="font-semibold text-neutral-100">MISP lookup</strong> calls MISP&apos;s <code className={code}>restSearch</code> with a <strong className="font-semibold text-neutral-100">read-only</strong> key belonging to the service account <code className={code}>shuffle@soc.lab</code> — Shuffle can never write to MISP.</li>
              <li><strong className="font-semibold text-neutral-100">Action text</strong> (Execute python) builds the Telegram message from two independent sources: the MISP record (event, type, tags, threat level) <em>and</em> the endpoint&apos;s own <code className={code}>misp_ar.json</code> result — so the message always reports what the agent itself said happened, not an assumption made in Shuffle.</li>
              <li><strong className="font-semibold text-neutral-100">Notify telegram</strong> posts the finished message. The bot token is stored as a Shuffle &quot;Authentication&quot; credential and is never shown in Debug output.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>3. Results &amp; Evidence</h2>
            <p className={p}>A real message, taken from the lab (Windows file-deletion case, 1 December 2026):</p>
            <Pre>{`🚨 MISP IOC Response
Result rule: 100513 (level 13)
Agent: win-endpoint
IOC: 1793dcc739ba9bc149528acda0fee6b9da012e79f38d03880adc682a16dd389a
Detected by rule: 100509
Action time (UTC): 2026-12-01T03:36:17Z

📚 MISP
Event: #2004 LAB - IOC test
Type: sha256 (Payload delivery)
Comment: FIM test file
Threat level: High
Tag: tlp:amber, soc:block

Action: ✅ Evidence saved to C:/ProgramData/MISP-Evidence/20261201-103616_1793dcc739ba9bc1 then file deleted
File: c:/users/public/downloads/misp-fim-test.txt
Collected: sample+hashes+metadata+strings+alert; size 24 B; type data/text; signature UnknownError`}</Pre>
            <p className={p}>Below, three real notifications from the 14–15 December re-test batch — a domain block, an IP block, and a file quarantine, back to back:</p>
            <Shot
              src="/events/soar-02-telegram-notifications.png"
              alt="Three real Telegram notifications in sequence: a domain blocked on the endpoint via /etc/hosts (rule 100512), an IP blocked via iptables (rule 100511), and a file deleted after evidence was saved (rule 100513) — all carrying the matching MISP event #2004 context"
              w={1919} h={1079}
              label="Three consecutive automatic notifications, 15 December 2026"
            />
            <p className={p}>The workflow also degrades honestly when MISP has nothing to add: the action already happened regardless, and the message says so plainly instead of guessing.</p>
            <Shot
              src="/events/soar-03-telegram-no-misp-match.png"
              alt="A Telegram notification for rule 100511 where the MISP section reads '(no MISP match or lookup failed)', while the endpoint action itself — IP blocked via iptables — still completed and was reported"
              w={1919} h={1079}
              label="MISP context missing, action still reported honestly"
            />
            <p className={p}>Over the last 30 days, 76 of the alerts under <code className={code}>rule.groups:misp_action</code> (rules 100511–100513) reached Shuffle and produced a Telegram message — this pipeline has been exercised repeatedly, not just once for a demo.</p>
          </section>

          <section className="rounded-2xl border border-amber-900/50 bg-amber-950/20 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-neutral-100"><AlertTriangle size={18} className="text-amber-400" /> Findings &amp; Limits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
              <li><strong className="font-semibold text-neutral-100">Shuffle&apos;s own ports are only partly hardened.</strong> DOCKER-USER iptables rules restrict the UI (3443) to the admin host and the Webhook (3001) to wazuh-server only. Ports 5001 (backend API), 9200 (OpenSearch), 3002 and 3444 are still open to 0.0.0.0 with no restriction — not yet fixed.</li>
              <li><strong className="font-semibold text-neutral-100">The Python nodes build their script from alert text without escaping it.</strong> <code className="text-amber-300">Extract ioc</code> and <code className="text-amber-300">Action text</code> interpolate fields straight from the alert into Python source. A crafted filename or string containing a quote could inject code on the one host that holds the MISP key and the bot token. Flagged, not yet tested.</li>
              <li><strong className="font-semibold text-neutral-100">No case management or feedback to MISP.</strong> Shuffle reports outward to Telegram only; it never writes a Sighting back to MISP or tracks a case to a close.</li>
              <li><strong className="font-semibold text-neutral-100">Source-IP, domain and hash lookups only.</strong> Whatever indicator type the endpoint already matched is what gets looked up — Shuffle does not independently enrich or search for anything beyond that.</li>
              <li>Plain HTTP on the internal Webhook, with no authentication beyond network restriction — acceptable only because it is a private lab network.</li>
              <li>Self-signed certificates on the Shuffle UI.</li>
            </ul>
          </section>

          <div className="flex items-center justify-between border-t border-neutral-800/80 pt-6"><Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> All Projects</Link><Link href="/projects/start-here" className="text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">Start here</Link></div>
        </div>
      </Reveal>
    </PageShell>
  );
}
