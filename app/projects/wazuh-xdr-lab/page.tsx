import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronLeft, Shield } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { ReadFirst, SeriesNav } from "@/components/projects/ReadFirst";
import { ZoomImage } from "@/components/ui/ZoomImage";

export const metadata = {
  title: "Wazuh XDR Lab | Kritsada Hongpatsa",
  description:
    "Wazuh correlates MISP intelligence with endpoint and network telemetry across Linux and Windows, then blocks, sinkholes or removes the confirmed threat automatically — one detection-and-response layer, not two.",
};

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
  ["Platform", "Wazuh Manager (wazuh-server) runs the correlation rules; a Wazuh agent on each of linux-endpoint and win-endpoint supplies the telemetry the rules match against."],
  ["Trigger", "Any of eleven detection rules (100500–100509, 100516) fires the moment MISP-listed telemetry shows up: a login, a network flow, a DNS query, or a file hash match."],
  ["Response", "Wazuh Active Response runs the matching script on the endpoint that raised the alert — misp-block-ip, misp-block-domain or misp-remove-threat — then reports success, failure or skip through six confirmation rules (100510–100515)."],
  ["Why one page, not two", "The manual itself treats this as a single chapter. Detection and response run through the same rule set on both Linux and Windows; there is no separate \u201cEDR\u201d stage sitting behind an \u201cXDR\u201d stage."],
];

const prepare = [
  ["misp", "MISP 2.5.53, IOC store", "Ubuntu Server 24.04 LTS", "2", "3 GB", "60 GB", "192.168.136.149"],
  ["wazuh-server", "Manager + Indexer + Dashboard (all-in-one)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.150"],
  ["linux-endpoint", "Wazuh Agent, auditd, Suricata", "Ubuntu Server 24.04 LTS", "1", "2 GB", "60 GB", "192.168.136.151"],
  ["win-endpoint", "Wazuh Agent, Sysmon", "Windows 10 Pro 22H2", "1", "3 GB", "80 GB", "192.168.136.147"],
  ["shuffler-soar", "Shuffle (Docker Compose)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.152"],
  ["kali-attacker", "Attacker box for the test cases", "Kali Linux 2026.2", "1", "2 GB", "80 GB", "192.168.136.145"],
];

const detectionRules = [
  ["100500", "linux-endpoint", "12", "SSH login succeeded from an IP in misp-ip (sshd via journald, matched on srcip)", "T1110"],
  ["100501", "linux-endpoint", "12", "Suricata network flow whose source IP is in misp-ip (if_sid 86601)", "—"],
  ["100502", "linux-endpoint", "12", "Suricata network flow whose destination IP is in misp-ip", "T1071"],
  ["100503", "win-endpoint", "12", "Windows logon failure (if_sid 60122) whose source IP is in misp-ip", "T1110"],
  ["100504", "win-endpoint", "12", "Sysmon network connection (event ID 3) to a destination IP in misp-ip", "T1071"],
  ["100505", "win-endpoint", "10", "Sysmon DNS query (event ID 22) for a domain in misp-domain (deduped 120 s)", "T1071.004"],
  ["100506", "linux-endpoint", "13", "FIM file match (if_sid 554, 550) by MD5 against misp-md5, Linux path", "T1204.002"],
  ["100507", "win-endpoint", "13", "FIM file match (if_sid 554, 550) by MD5 against misp-md5, Windows path", "T1204.002"],
  ["100508", "linux-endpoint", "13", "FIM file match (if_sid 554, 550) by SHA-256 against misp-sha256, Linux path", "T1204.002"],
  ["100509", "win-endpoint", "13", "FIM file match (if_sid 554, 550) by SHA-256 against misp-sha256, Windows path", "T1204.002"],
  ["100516", "linux-endpoint", "10", "Suricata DNS rule generated from misp-domain by misp-domain2suricata.sh (deduped 120 s)", "T1071.004"],
];

const confirmRules = [
  ["100510", "3", "Base rule: any misp_ar.action JSON line from the agent is parsed"],
  ["100511", "12", "block_ip succeeded"],
  ["100512", "12", "block_domain succeeded"],
  ["100513", "13", "remove_file succeeded (evidence saved, then the file deleted)"],
  ["100514", "14", "The action failed"],
  ["100515", "8", "The action was skipped (e.g. the target was on the allowlist)"],
];

const testCases = [
  ["SSH from a malicious IP", "linux-endpoint", "100500 → 100511", "Block IP (iptables)"],
  ["Suricata sees a malicious IP", "linux-endpoint", "100501 → 100511", "Block IP (iptables)"],
  ["SMB logon from a malicious IP", "win-endpoint", "100503 → 100511", "Block IP (Windows Firewall)"],
  ["DNS query to a malicious domain", "win-endpoint", "100505 → 100512", "Block domain (hosts file)"],
  ["DNS query to a malicious domain", "linux-endpoint", "100516 → 100512", "Block domain (hosts file)"],
  ["Malicious file (SHA-256 match)", "win-endpoint", "100509 → 100513", "Evidence saved, then delete"],
  ["Malicious file (SHA-256 match)", "linux-endpoint", "100508 → 100513", "Evidence saved, then delete"],
];

export default function WazuhXdrLabPage() {
  return (
    <PageShell>
      <Reveal>
        <div className="space-y-12 pb-16">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> Back to Projects</Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-rose-400"><Shield size={12} /> Blue Team &amp; XDR</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">Wazuh XDR Lab</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">MISP context, Suricata network flows, Windows Sysmon and Linux file-integrity monitoring feed one set of Wazuh correlation rules. The moment a rule confirms a match, Wazuh Active Response blocks the IP, sinkholes the domain, or saves evidence and removes the file — on both platforms, automatically.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["Wazuh 4.14.10", "MISP 2.5.53", "Suricata", "Sysmon", "Python", "PowerShell", "Bash", "iptables", "Windows Firewall", "Ubuntu 24.04", "Windows 10 Pro 22H2", "Kali Linux", "VMware"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
            <p className="text-xs font-light text-neutral-400 sm:text-sm">Part 2 of the MISP → XDR → SOAR home lab. Built and tested through November and December 2026, with a full re-test batch on 14–15 December 2026.</p>
          </header>

          <div className="rounded-xl border border-sky-900/50 bg-sky-950/20 p-4 text-sm font-light text-neutral-300">
            <strong className="font-semibold text-sky-300">One layer, not two.</strong> An earlier version of this project described EDR and XDR as separate labs. They never were, in the actual build: the same correlation rules that join network and threat-intel signals are exactly what triggers the block, sinkhole and evidence-removal actions on each endpoint. This page keeps detection and response together, the way the lab itself works.
          </div>

          <SeriesNav current="/projects/wazuh-xdr-lab" />

          <ReadFirst
            part="XDR"
            intro={[
              ["What this part is", "Correlation rules in Wazuh join MISP intelligence with what each endpoint already reports — a Linux host's journald, FIM and Suricata data, a Windows host's Sysmon and firewall events — into one alert. Active Response then acts on that alert: block the IP, sinkhole the domain, or save evidence and remove the file."],
              ["The plan", "Build eleven detection rules (100500–100509, 100516) that check real endpoint telemetry against MISP-listed IPs, domains and file hashes on both platforms, then six confirmation rules (100510–100515) that report whether the response script actually succeeded. Test all seven end-to-end cases from Kali, against both the Linux and the Windows endpoint."],
            ]}
            image={{ src: "/events/xdr-01-live-multi-case-run.png", alt: "Four-pane terminal capture: wazuh-server tailing alerts.log fires rules 100501, 100502, 100503, 100508, 100511 (three times), 100512, 100513 and 100516 in sequence; win-endpoint PowerShell disables the File and Printer Sharing firewall group, resolves misp-ioc-test.lab before and after the block, and reads its own misp-ar.json action record (block_ip, rule 100503, Windows Firewall, host DESKTOP-B2KR86G); linux-endpoint shows the FIM evidence JSON for the SHA-256 test file (rule 100508); kali-attacker runs the timed-out SSH attempt, the Scapy-crafted DHCP packet, and a failed smbclient logon with a deliberately wrong test password", width: 1919, height: 1079 }}
            afterImage={[
              ["How it differs", "MISP only supplies indicators; here Wazuh checks whether those indicators actually show up in traffic, logins, DNS queries or files on a real endpoint, and acts the moment one does. Reporting what already happened is SOAR's job, not this layer's."],
              ["How it works with the others", <>It needs MISP&apos;s published IOCs (see the <Link href="/projects/misp-threat-intel-lab" className={a}>MISP page</Link>). Six of its rules (100510–100515) are forwarded to Shuffle, which only reports the outcome afterward (see the <Link href="/projects/wazuh-soar-lab" className={a}>SOAR page</Link>).</>],
              ["Prepare", "All six VMs running; a MISP event with at least one published IOC (IP, domain or SHA-256) already synced to Wazuh; Kali for the seven test cases."],
            ]}
            checklist={[
              "Each detection rule fires on real telemetry, not just in wazuh-logtest",
              "Every confirmed detection reaches a response script, and the script's own success or failure is reported back through 100510–100515",
              "All seven end-to-end cases reproduce, on the correct endpoint",
            ]}
            learn="Field names decide what can correlate: a Linux event and a Windows event never share a schema, so each platform gets its own rule even when the underlying idea (block an IP seen in a flow or a logon) is identical. A dedupe window keyed per-rule, not per-indicator, means a second distinct IOC inside the same window can go unreported."
            limits="SAFE_IPS and SAFE_DOMAINS are hand-maintained allowlists, not derived from the topology automatically. No case management: a confirmed detection is never written back to MISP as a Sighting."
          />

          <section className="space-y-4">
            <h2 className={h2}>1. Overview</h2>
            <Table head={["Item", "Detail"]} rows={overview} mono={-1} />
            <h3 className="pt-2 font-semibold text-neutral-100">What to prepare</h3>
            <Table head={["Machine", "Role", "OS", "vCPU", "RAM", "Disk", "IP"]} rows={prepare} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>2. Detection Rules</h2>
            <p className={p}>Eleven rules, one per combination of signal source and platform. Each checks a field already present on that platform&apos;s own event against a CDB list Wazuh rebuilds from MISP every few hours (misp-ip, misp-domain, misp-md5, misp-sha256).</p>
            <Table head={["Rule", "Host", "Level", "Meaning", "MITRE"]} rows={detectionRules} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>3. Response Scripts</h2>
            <div className="grid gap-4 md:grid-cols-1">
              <Step title="Block: misp-block-ip.sh (Linux) / a Windows Firewall rule (Windows)">
                <p>An iptables DROP rule on Linux, or a rule named Wazuh-MISP-Block-* in Windows Firewall. A SAFE_IPS allowlist (127.0.0.1, the gateway, and the misp, wazuh-server and shuffler-soar addresses) keeps the lab&apos;s own machines from ever being blocked. The result — success, failure or skip — is written to misp-ar.json, which rules 100511, 100514 and 100515 read.</p>
              </Step>
              <Step title="Sinkhole: misp-block-domain.sh (and its Windows equivalent)">
                <p>Adds the domain to the hosts file pointing at 0.0.0.0, after checking a SAFE_DOMAINS allowlist. Before it reports success, it verifies the sinkhole actually resolves (getent ahostsv4 on Linux) rather than assuming the write worked.</p>
              </Step>
              <Step title="Evidence, then remove: misp-remove-threat (Linux script / Windows cmd and PowerShell)">
                <p>Hashes the file (SHA-256, SHA-1, MD5), writes metadata.json, alert.json, a strings dump and a process list, then copies the sample into a quarantine folder named by timestamp and a 16-character hash prefix (skipped above 50 MB). Only after the copy&apos;s hash is verified against the original is the file deleted from where it was found. There is no separate quarantine-versus-delete branch — every confirmed match goes evidence-then-delete, on both platforms.</p>
              </Step>
            </div>
            <h3 className="pt-2 font-semibold text-neutral-100">Confirmation rules (also used by Shuffle)</h3>
            <Table head={["Rule", "Level", "Meaning"]} rows={confirmRules} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>4. Results &amp; Evidence (14–15 December 2026)</h2>
            <p className={p}>The same seven cases shown on the Capstone page, from the detection side: every row below is one correlation rule handing off to one response script.</p>
            <Table head={["Scenario", "Host", "Rule chain", "Action"]} rows={testCases} />
            <Shot
              src="/events/xdr-01-live-multi-case-run.png"
              alt="Four-pane terminal capture: wazuh-server tailing alerts.log fires rules 100501, 100502, 100503, 100508, 100511 (three times), 100512, 100513 and 100516 in sequence; win-endpoint PowerShell disables the File and Printer Sharing firewall group, resolves misp-ioc-test.lab before and after the block, and reads its own misp-ar.json action record (block_ip, rule 100503, Windows Firewall, host DESKTOP-B2KR86G); linux-endpoint shows the FIM evidence JSON for the SHA-256 test file (rule 100508); kali-attacker runs the timed-out SSH attempt, the Scapy-crafted DHCP packet, and a failed smbclient logon with a deliberately wrong test password"
              w={1919} h={1079}
              label="Six of the seven cases, one terminal capture — 15 December 2026"
            />
            <Shot
              src="/events/xdr-02-ssh-block-single-case.png"
              alt="One case from start to finish: wazuh-server's alerts.log shows rule 100500 (SSH activity from malicious IP 192.168.136.145), then rule 100511 (IP 192.168.136.145 blocked via iptables, triggered by rule 100500); linux-endpoint confirms the iptables DROP rule with iptables -S, then removes it; kali-attacker's SSH attempt times out against the block"
              w={1919} h={1079}
              label="SSH from a listed IP, detected and blocked — 15 December 2026"
            />
          </section>

          <section className="rounded-2xl border border-amber-900/50 bg-amber-950/20 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-neutral-100"><AlertTriangle size={18} className="text-amber-400" /> Findings &amp; Limits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
              <li><strong className="font-semibold text-neutral-100">Dedupe is per-rule, not per-indicator.</strong> Rules 100501, 100502, 100505, 100506–100509 and 100516 use an ignore window of 30 to 120 seconds. A second, different IOC matching the same rule inside that window may not raise a separate alert.</li>
              <li><strong className="font-semibold text-neutral-100">A stale lock froze the Manager.</strong> The sync script that rebuilds the MISP CDB lists restarts wazuh-manager without checking the restart actually completed; a leftover start-script-lock directory once left the Manager stuck. Fixed by stopping the service, removing the lock directory, and starting it again.</li>
              <li><strong className="font-semibold text-neutral-100">The sync script had no fallback for a missing folder.</strong> misp-suricata-sync failed outright the one time an expected folder wasn&apos;t there.</li>
              <li><strong className="font-semibold text-neutral-100">Windows blocks that never reached Telegram.</strong> The earliest Windows tests blocked the IP correctly, but the agent still held misp-ar.json open for writing when the integration tried to read it, so nothing was forwarded. Fixed by opening the file with shared read/write access and retrying the read up to ten times.</li>
              <li>A blank &quot;MISP&quot; section once appeared in a Telegram message, traced to a lookup step pointing at the wrong template file path.</li>
              <li>SAFE_IPS and SAFE_DOMAINS are hand-maintained allowlists, not derived from the topology automatically — adding a new VM means remembering to add it to both.</li>
              <li>No case management here either: a confirmed detection is never written back to MISP as a Sighting (the same limitation already named on the SOAR page).</li>
            </ul>
          </section>

          <div className="flex items-center justify-between border-t border-neutral-800/80 pt-6"><Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> All Projects</Link><Link href="/projects/wazuh-soar-lab" className="text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">SOAR</Link></div>
        </div>
      </Reveal>
    </PageShell>
  );
}
