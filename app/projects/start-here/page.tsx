import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronLeft, Shield } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { ZoomImage } from "@/components/ui/ZoomImage";
import { SeriesNav } from "@/components/projects/ReadFirst";

export const metadata = {
  title: "Start Here: Build a Threat Intelligence, XDR and SOAR Lab at Home | Kritsada Hongpatsa",
  description:
    "One small VMware lab, three layers: MISP, XDR and SOAR. Why each one exists, how they work together, and the order to build them so nothing surprises you.",
};

const code = "text-sky-300";
const h2 = "text-2xl font-semibold text-neutral-100 sm:text-3xl";
const p = "text-sm font-light leading-relaxed text-neutral-300 sm:text-base";
const a = "text-sky-300 hover:underline";
const strong = "font-semibold text-neutral-100";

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
              {r.map((c, j) => <td key={j} className={`px-4 py-2.5 ${j === mono ? "font-medium text-neutral-200" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const parts = [
  [<Link key="m" href="/projects/misp-threat-intel-lab" className={a}>MISP</Link>, "A threat-intelligence platform: stores indicators with context", "A CDB list Wazuh can match against, rebuilt every six hours", "It stores intelligence; it detects nothing on your hosts"],
  [<Link key="x" href="/projects/wazuh-xdr-lab" className={a}>XDR</Link>, "Correlation rules that join MISP intelligence with endpoint and network telemetry, on Linux and Windows, then respond", "An alert the moment a listed indicator shows up, followed automatically by a block, a sinkhole, or evidence-then-delete", "Detects and acts in one layer — there is no separate detection-only stage behind it"],
  [<Link key="s" href="/projects/wazuh-soar-lab" className={a}>SOAR</Link>, "A Shuffle playbook that runs the moment Wazuh's webhook fires", "A Telegram message naming the host, the indicator and what Active Response already did", "Detects and acts on nothing itself; it only reports what XDR already decided"],
];

const vms = [
  ["misp", "MISP 2.5.53, IOC store", "Ubuntu Server 24.04 LTS", "2", "3 GB", "60 GB", "192.168.136.149"],
  ["wazuh-server", "Manager + Indexer + Dashboard (all-in-one)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.150"],
  ["linux-endpoint", "Wazuh Agent, auditd, Suricata", "Ubuntu Server 24.04 LTS", "1", "2 GB", "60 GB", "192.168.136.151"],
  ["win-endpoint", "Wazuh Agent, Sysmon", "Windows 10 Pro 22H2", "1", "3 GB", "80 GB", "192.168.136.147"],
  ["shuffler-soar", "Shuffle (Docker Compose)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.152"],
  ["kali-attacker", "Attacker box for the test cases", "Kali Linux 2026.2", "1", "2 GB", "80 GB", "192.168.136.145"],
];

const stages = [
  ["0. Foundation", "Six VMs, fixed IPs, snapshots", "Every VM reaches the others; you have a snapshot"],
  ["1. MISP", "Rename the default organisation, add two read-only API users, publish one real test event tagged soc:block", "misp2wazuh.sh rebuilds all four CDB lists without a manual step"],
  ["2. XDR", "Eleven detection rules (100500–100509, 100516) across both endpoints, six confirmation rules (100510–100515), three response scripts", "All seven end-to-end test cases reproduce, on the correct endpoint"],
  ["3. SOAR", "A Shuffle webhook that looks up the confirmed action in MISP and sends one Telegram message per case", "The Telegram message matches the alert that triggered it, every time"],
  ["4. Capstone", "Run every test case again from a clean snapshot and trace each one end to end", "7 of 7 cases reproduce; every number traces back to a real log line"],
];

const numbers = [
  ["MISP CDB lists (this lab)", "misp-ip 6 entries, misp-sha256 1 entry, misp-md5 0 (by design), misp-domain not recorded"],
  ["Wazuh events, last 30 days", "91,490 total, 5,177 at level 12 or above"],
  ["Alerts matching rule.groups:misp or misp_action, last 30 days", "200, of which 134 are the Kali test IP alone"],
  ["Detection rules", "100500–100509, 100516 (11 rules, across linux-endpoint and win-endpoint)"],
  ["Confirmation rules forwarded to Shuffle", "100510–100515 (6 rules)"],
  ["End-to-end test cases reproduced", "7 of 7, re-verified 14–15 December 2026"],
];

export default function StartHerePage() {
  return (
    <PageShell>
      <Reveal>
        <div className="space-y-12 pb-16">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> Back to Projects</Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-sky-400"><Shield size={12} /> Blue Team</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">Start Here: Build a Threat Intelligence, XDR and SOAR Lab at Home</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">One small VMware lab, three layers: MISP, XDR and SOAR. Why each one exists, how they work together, and the order to build them so nothing surprises you.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["Threat Intelligence", "SIEM", "XDR", "SOAR", "MISP 2.5.53", "Wazuh 4.14.10", "Suricata", "Sysmon", "Shuffle", "Ubuntu 24.04", "Windows 10 Pro 22H2", "Kali Linux", "VMware"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
            <p className="text-xs font-light text-neutral-400 sm:text-sm">Built on a private VMware lab in November 2026, extended with a Windows endpoint and re-verified on 14–15 December 2026. Commands, IPs and outputs are shown as they were. Secrets (API keys, passwords, tokens, webhook URLs) are never printed.</p>
          </header>

          <div className="rounded-xl border border-sky-900/50 bg-sky-950/20 p-4 text-sm font-light text-neutral-300">
            <strong className="font-semibold text-sky-300">Three layers, not four.</strong> An earlier version of this page treated EDR and XDR as separate stages, and described SOAR as asking a person to approve unclear blocks. Neither matches the real build: detection and response run through the same Wazuh correlation rules on both platforms (there is no separate EDR stage), and Shuffle only reports what Active Response has already done — there is no approval step. This page now matches the three pages it points to.
          </div>

          <SeriesNav current="/projects/start-here" />

          <section className="space-y-4">
            <h2 className={h2}>1. Why I built this</h2>
            <p className={p}>The lab grew out of real Cooperative Education work at the National Cyber Security Agency (NCSA), modelled on how a national cyber agency shares threat intelligence with the systems that act on it: one place collects and tags indicators, and the systems downstream match against them and respond. Rather than stop at a single detection rule, I built out the full chain and re-verified every claim against a live log line before writing it down.</p>
            <p className={p}>Three layers do three different jobs, and each depends on the one before it:</p>
            <Table head={["Part", "What it is", "What you get", "How it differs"]} rows={parts} />
            <p className={p}><strong className={strong}>MISP knows, XDR correlates and acts, SOAR reports.</strong> They are layers, not rivals — remove one and the next has less to work with.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>2. The big picture</h2>
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
              <ZoomImage src="/events/diagram-08-soc-lab-flow-en.svg" alt="MISP feeds Wazuh with IOCs every 6 hours; Wazuh correlates events from linux-endpoint and win-endpoint, runs Active Response, and hands confirmed cases to Shuffle, which checks MISP again and messages a Telegram bot. kali-attacker simulates attacks against both endpoints." width={1500} height={1080} className="h-auto w-full object-contain" />
            </div>
            <p className={p}>Read it from the left:</p>
            <ul className="list-disc space-y-2 pl-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              <li><strong className={strong}>MISP</strong> (<code className={code}>misp</code>) holds the intelligence: IPs, domains and file hashes tagged <code className={code}>soc:block</code>.</li>
              <li>A script on <strong className={strong}>wazuh-server</strong> rebuilds four CDB lists from MISP every six hours. Correlation rules compare live events to those lists.</li>
              <li>Both endpoints (<code className={code}>linux-endpoint</code>, <code className={code}>win-endpoint</code>) produce the events: Suricata and auditd on Linux, Sysmon on Windows, both shipped to the Manager by the Wazuh agent.</li>
              <li><strong className={strong}>kali-attacker</strong> runs the test cases so there is something real to detect.</li>
              <li>When a rule confirms a match, <strong className={strong}>Active Response</strong> blocks the IP, sinkholes the domain, or saves evidence and removes the file — automatically, on the endpoint that raised the alert.</li>
              <li>Six confirmation rules report that outcome to <strong className={strong}>Shuffle</strong> (SOAR), which looks the indicator up in MISP again and sends one Telegram message naming the host, the rule and the action already taken.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>3. How they work together: one story</h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              <li>MISP has a test event (&quot;LAB - IOC test&quot;) with three indicators tagged soc:block: an IP, a domain, and a SHA-256 hash.</li>
              <li>Every six hours, misp2wazuh.sh rebuilds the Wazuh CDB lists from whatever is tagged soc:block in MISP.</li>
              <li>kali-attacker, whose own address is one of the listed indicators, attempts SSH against linux-endpoint. Rule 100500 matches the source IP against misp-ip and raises a level-12 alert.</li>
              <li>Active Response runs misp-block-ip.sh on linux-endpoint immediately — no human in the loop. Rule 100511 confirms the block succeeded.</li>
              <li>Rule 100511 (part of the confirmation group 100510–100515) reaches Shuffle through a webhook. Shuffle looks the IP up in MISP again, then sends a Telegram message: host, rule, action taken.</li>
              <li>The same chain runs for a domain query (sinkholed via the hosts file) and a known-bad file hash (evidence saved, then the file removed) — seven test cases in total, each traced on the <Link href="/projects/soc-lab-capstone" className={a}>Capstone page</Link>.</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>4. What to prepare</h2>
            <p className={p}>Six VMs on one private VMware network (the lab uses 192.168.136.0/24):</p>
            <Table head={["VM", "Role", "OS", "vCPU", "RAM", "Disk", "IP"]} rows={vms} />
            <p className={p}><strong className={strong}>Versions:</strong> MISP 2.5.53, Wazuh 4.14.10 (server and agents), Suricata on linux-endpoint, Sysmon on win-endpoint, Shuffle in Docker Compose.</p>
            <p className={p}><strong className={strong}>Skills:</strong> basic Linux and SSH, reading a log, editing a Wazuh rule file, enough Windows admin to read Event Viewer and PowerShell output. Each page explains its own vocabulary (IOC, CDB list, correlation rule, Active Response).</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>5. The order to build it</h2>
            <p className={p}>Each stage depends on the one before it, and each has a check that proves it works.</p>
            <Table head={["Stage", "Goal", "Done when"]} rows={stages} />
            <p className={p}>Take a <strong className={strong}>VMware snapshot</strong> before risky tests: rule edits and Active Response scripts can lock you out of an endpoint.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>6. Habits that keep the lab safe</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              <li><strong className={strong}>Private lab only.</strong> Never point these scripts at a network you do not own.</li>
              <li><strong className={strong}>Secrets stay out of chats and pages.</strong> MISP Auth keys and the Telegram bot token live in root-only files; read-only API users are used wherever only a lookup is needed.</li>
              <li><strong className={strong}>Allowlists first.</strong> SAFE_IPS and SAFE_DOMAINS keep the block and sinkhole scripts from ever touching the lab&apos;s own machines.</li>
              <li><strong className={strong}>Nothing reaches Wazuh without the soc:block tag.</strong> A feed-ingested indicator is never auto-blocked just by existing in MISP.</li>
              <li><strong className={strong}>Harmless tests.</strong> The test domain and file hash exist only for this lab; the test IP is a VM on the same private network.</li>
              <li><strong className={strong}>Check a rule before a live test</strong> with <code className={code}>wazuh-logtest</code>; it has no side effects.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>7. Numbers from the lab (re-verified 14–15 December 2026)</h2>
            <Table head={["Item", "Value"]} rows={numbers} mono={-1} />
            <p className="text-sm font-light text-neutral-400">Every number here is also shown, with its own screenshot, on the MISP, XDR or Capstone page it comes from.</p>
          </section>

          <section className="rounded-2xl border border-amber-900/50 bg-amber-950/20 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-neutral-100"><AlertTriangle size={18} className="text-amber-400" /> 8. What this lab cannot do (read before you copy it)</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
              <li>It is a demonstration pipeline, not a commercial product: one Manager, two endpoints, a hand-published test event — the real list sizes are small (misp-ip holds 6 entries).</li>
              <li><strong className={strong}>soc:block is a manual decision.</strong> A feed-sourced indicator is never auto-blocked unless a human (or a configured feed rule) tags it first.</li>
              <li>Dedupe is per-rule, not per-indicator: a second, different IOC matching the same rule inside its ignore window (30–120 s) may not raise a separate alert.</li>
              <li>A stale lock once froze wazuh-manager after a sync script restarted it without checking the restart completed; a missing folder once broke the Suricata-domain sync entirely — both are documented on the XDR page.</li>
              <li>The earliest Windows tests blocked correctly but never reached Telegram, because the agent held misp-ar.json open when the integration tried to read it — fixed with shared read access and a retry.</li>
              <li>No case management: a confirmed Wazuh detection is never written back to MISP as a Sighting.</li>
              <li>SAFE_IPS and SAFE_DOMAINS are hand-maintained allowlists, not derived from the topology automatically.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>9. Read next</h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              <li><Link href="/projects/misp-threat-intel-lab" className={a}>MISP page</Link>: the one organisation, the test event, and misp2wazuh.sh</li>
              <li><Link href="/projects/wazuh-xdr-lab" className={a}>XDR page</Link>: eleven detection rules, three response scripts, one layer</li>
              <li><Link href="/projects/wazuh-soar-lab" className={a}>SOAR page</Link>: the Shuffle playbook and the Telegram notification</li>
              <li><Link href="/projects/soc-lab-capstone" className={a}>Capstone page</Link>: all seven test cases, traced end to end</li>
            </ol>
          </section>

          <div className="flex items-center justify-between border-t border-neutral-800/80 pt-6"><Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> All Projects</Link><Link href="/" className="text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">Home</Link></div>
        </div>
      </Reveal>
    </PageShell>
  );
}
