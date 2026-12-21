import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronLeft, Shield } from "lucide-react";
import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/ui";
import { ReadFirst, SeriesNav } from "@/components/projects/ReadFirst";
import { ZoomImage } from "@/components/ui/ZoomImage";

export const metadata = {
  title: "MISP Threat Intelligence Lab | Kritsada Hongpatsa",
  description:
    "One MISP node stores indicators of compromise with context — tags, TLP, threat level — and a script pulls everything tagged soc:block into Wazuh every six hours. MISP detects nothing by itself; it is the intelligence layer the rest of the lab matches against.",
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

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3 rounded-2xl border border-neutral-800 bg-panel p-5">
      <h3 className="font-semibold text-neutral-100">{title}</h3>
      <div className="space-y-3 text-sm font-light leading-relaxed text-neutral-300">{children}</div>
    </div>
  );
}

const overview = [
  ["Platform", "One MISP node (misp) stores every indicator with context — organisation, tags, TLP, threat level. Wazuh and Shuffle each hold their own read-only API key into it; neither can write to MISP."],
  ["Scope", "MISP never looks at a host or at network traffic. It only answers two questions: is this indicator known, and what context does it carry? Detection and response both happen elsewhere."],
  ["Feed into Wazuh", "misp2wazuh.sh, on wazuh-server, pulls every attribute tagged soc:block through restSearch and rebuilds four CDB lists (misp-ip, misp-domain, misp-sha256, misp-md5) every six hours."],
  ["Feed into Shuffle", "Shuffle's MISP lookup node asks the same API, per alert, which event an indicator came from — that is read-time, not a sync (see the SOAR page)."],
];

const prepare = [
  ["misp", "MISP 2.5.53, IOC store", "Ubuntu Server 24.04 LTS", "2", "3 GB", "60 GB", "192.168.136.149"],
  ["wazuh-server", "Manager + Indexer + Dashboard (all-in-one)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.150"],
  ["linux-endpoint", "Wazuh Agent, auditd, Suricata", "Ubuntu Server 24.04 LTS", "1", "2 GB", "60 GB", "192.168.136.151"],
  ["win-endpoint", "Wazuh Agent, Sysmon", "Windows 10 Pro 22H2", "1", "3 GB", "80 GB", "192.168.136.147"],
  ["shuffler-soar", "Shuffle (Docker Compose)", "Ubuntu Server 24.04 LTS", "2", "6 GB", "100 GB", "192.168.136.152"],
  ["kali-attacker", "Attacker box for the test cases", "Kali Linux 2026.2", "1", "2 GB", "80 GB", "192.168.136.145"],
];

const userRows = [
  ["admin@admin.test", "SOC", "admin", "Created by the installer; password changed and 2FA enabled on first login."],
  ["wazuh@soc.lab", "SOC", "Read Only", "Its Auth key is what misp2wazuh.sh uses to call restSearch."],
  ["shuffle@soc.lab", "SOC", "Read Only", "Its Auth key is what Shuffle's MISP lookup node uses (see the SOAR page)."],
];

const feedRows = [
  ["CIRCL OSINT Feed", "misp", "CIRCL"],
  ["The Botvrij.eu Data", "misp", "Botvrij.eu"],
  ["ELLIO: IP Feed", "freetext", "ellio.tech"],
  ["Tor exit nodes", "csv", "dan.me.uk"],
  ["Phishtank online valid phishing", "csv", "Phishtank"],
  ["ip-block-list - snort.org", "freetext", "snort.org"],
  ["cybercrime-tracker.net", "freetext", "cybercrime-tracker.net"],
  ["diamondfox_panels", "freetext", "pan-unit42"],
];

const cdbRows = [
  ["misp-ip", "ip-src, ip-dst", "Valid IPv4", "6 entries"],
  ["misp-domain", "domain, hostname", "domain-like string", "not recorded"],
  ["misp-sha256", "sha256, filename|sha256", "64 hex characters", "1 entry (the FIM test file)"],
  ["misp-md5", "md5, filename|md5", "32 hex characters", "0 — expected, the lab IOC is SHA-256 only"],
];

export default function MispLabPage() {
  return (
    <PageShell>
      <Reveal>
        <div className="space-y-12 pb-16">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> Back to Projects</Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-xs font-mono font-medium text-sky-400"><Shield size={12} /> Blue Team &amp; Threat Intelligence</span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400">Personal Cybersecurity Home Lab</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">MISP Threat Intelligence Lab</h1>
            <p className="text-lg font-light text-neutral-300 sm:text-xl">One MISP node stores indicators of compromise with context, and a script pulls everything tagged soc:block into Wazuh every six hours. MISP detects nothing on its own — it is the intelligence layer the rest of the lab matches against.</p>
            <div className="flex flex-wrap gap-2 pt-1">{["MISP 2.5.53", "Wazuh 4.14.10", "Ubuntu 24.04", "Windows 10 Pro 22H2", "Kali Linux", "VMware"].map((tech) => <span key={tech} className="rounded-lg border border-neutral-800 bg-panel px-2.5 py-1 text-xs font-medium text-neutral-200">{tech}</span>)}</div>
            <p className="text-xs font-light text-neutral-400 sm:text-sm">Part 1 of the MISP → XDR → SOAR home lab. Built in November 2026, re-verified on 15 December 2026.</p>
          </header>

          <div className="rounded-xl border border-sky-900/50 bg-sky-950/20 p-4 text-sm font-light text-neutral-300">
            <strong className="font-semibold text-sky-300">One organisation, not two.</strong> An earlier version of this project described two MISP servers (NCSA and ORGNAME) synchronising events with each other. That never happened in the actual build — there has only ever been one MISP server. &quot;ORGNAME&quot; is simply MISP&apos;s own default organisation name before it is renamed on first setup; here it was renamed to SOC. This page keeps the single-organisation reality the lab actually has.
          </div>

          <SeriesNav current="/projects/misp-threat-intel-lab" />

          <ReadFirst
            part="MISP"
            intro={[
              ["What this part is", "MISP stores indicators — bad IPs, domains, file hashes — with context: which organisation created them, what tags and TLP level they carry, how confident the analysis is. It has no visibility into any host or any network, so on its own it detects nothing."],
              ["The plan", "Stand up one MISP node, rename its default organisation to SOC, add two read-only API users, turn on a handful of OSINT feeds, then publish one real test event (\u201cLAB - IOC test\u201d) carrying three indicators and a custom soc:block tag. A script on the Wazuh side pulls everything tagged soc:block and rebuilds four detection lists every six hours."],
            ]}
            image={{ src: "/events/misp-13-ioc-test-event-live.png", alt: "MISP event 2004, LAB - IOC test: three attributes (a SHA-256 file hash, a domain and the Kali IP), tagged tlp:amber and soc:block, published and still active", width: 1913, height: 993 }}
            afterImage={[
              ["How it differs", "Wazuh (the XDR page) sees what actually happens on a host or in traffic; MISP only knows what is already considered bad. Blocking and deleting are Wazuh Active Response's job, not this layer's."],
              ["How it works with them", <>Its soc:block-tagged attributes become the CDB lists Wazuh&apos;s correlation rules match against (see the <Link href="/projects/wazuh-xdr-lab" className={a}>XDR page</Link>), and it answers Shuffle&apos;s &quot;which event did this IOC come from?&quot; lookup, per alert (see the <Link href="/projects/wazuh-soar-lab" className={a}>SOAR page</Link>).</>],
              ["Prepare", "misp running with the default organisation renamed to SOC; two read-only users (wazuh@soc.lab, shuffle@soc.lab) each with their own Auth key."],
            ]}
            checklist={[
              "The default organisation is renamed to SOC, and both read-only API users exist",
              "Auth keys work from the Wazuh side and the Shuffle side",
              "Event \u201cLAB - IOC test\u201d is published with all three IOCs tagged soc:block",
              "misp2wazuh.sh rebuilds all four CDB lists without a manual step",
            ]}
            learn="The default organisation MISP creates on install is literally named ORGNAME — renaming it is a configuration step, not evidence of a second organisation. A custom tag (soc:block) is what actually decides which attributes get pulled into Wazuh; to_ids alone is not enough, since most feed-ingested attributes are never meant to be auto-blocked."
            limits="misp2wazuh.sh only restarts wazuh-manager when a list actually changes, and never checks that the restart succeeded — a silent failure there stops detection without an error anywhere (see the XDR page's findings for how this showed up in practice). Feed caching is on, but feed-to-Wazuh correlation itself was never separately verified beyond the one manually published test event."
          />

          <section className="space-y-4">
            <h2 className={h2}>1. Overview</h2>
            <Table head={["Item", "Detail"]} rows={overview} mono={-1} />
            <h3 className="pt-2 font-semibold text-neutral-100">What to prepare</h3>
            <Table head={["Machine", "Role", "OS", "vCPU", "RAM", "Disk", "IP"]} rows={prepare} />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>2. Organisation, Users &amp; Auth Keys</h2>
            <p className={p}>MISP&apos;s installer creates one default organisation and one admin account. Everything else — the SOC rename, the two read-only users, their Auth keys — was done by hand, once, through the web interface.</p>
            <Table head={["Email", "Organisation", "Role", "Notes"]} rows={userRows} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Shot src="/events/misp-01-org-renamed-soc.jpg" alt="MISP Organisation view after renaming the default organisation to SOC, at 192.168.136.149, MISP 2.5.53" w={1919} h={1079} label="Default organisation renamed to SOC" />
              <Shot src="/events/misp-02-users-soc-lab.jpg" alt="MISP Users index listing admin@admin.test (admin), wazuh@soc.lab (Read Only) and shuffle@soc.lab (Read Only), all under organisation SOC" w={1919} h={1079} label="All three accounts, organisation SOC" />
            </div>
            <p className={p}>Each read-only user gets its own Auth key (User profile → Auth keys → Add authentication key), shown once and never again — lose it and the only fix is deleting the entry and generating a new one. Two-factor authentication (TOTP) is enabled on the admin account, and MISP.baseurl / MISP.external_baseurl are kept pointed at the node&apos;s real IP.</p>
            <Shot src="/events/misp-03-auth-key-created.jpg" alt="MISP Auth key created dialog for a read-only user, the key value blurred, with a reminder that it is shown in plain text only this once" w={1919} h={1079} label="Auth key created — shown once, then blurred here" />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>3. OSINT Feeds &amp; the Test Event</h2>
            <p className={p}>Eight feeds were loaded and reviewed; only CIRCL&apos;s own OSINT feed is enabled with caching, the rest are left disabled in this lab. The Feodo IP Blocklist feed is configured separately with Auto Publish, Delta Merge and a default tag of soc:block, so feed-sourced IPs can reach Wazuh the same way a hand-made event does.</p>
            <Table head={["Feed", "Format", "Provider"]} rows={feedRows} />
            <p className={p}>To prove the whole chain end to end without waiting on a real feed hit, one event was created by hand: Event Info <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">LAB - IOC test</code>, Distribution &quot;Your organisation only&quot;, Threat Level High, Analysis Completed. Three attributes went in — an IP (<code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">192.168.136.145</code>, the Kali box), a domain (<code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">misp-ioc-test.lab</code>) and a SHA-256 hash of a text file created just for this test — each flagged &quot;For Intrusion Detection System&quot;.</p>
            <Shot src="/events/misp-04-attribute-domain.jpg" alt="MISP Add Attribute form for event 2004, Category Network activity, Type domain, Value misp-ioc-test.lab, For Intrusion Detection System checked" w={1919} h={1079} label="Adding the domain attribute to event 2004" />
            <p className={p}>The event was tagged <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">tlp:amber</code> and published, then a new custom tag, <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">soc:block</code>, was created and added to the same event before publishing again — soc:block is what actually makes an attribute eligible for the Wazuh pull in the next section.</p>
            <Shot src="/events/misp-13-ioc-test-event-live.png" alt="MISP event 2004, LAB - IOC test: three attributes (a SHA-256 file hash, a domain and the Kali IP), tagged tlp:amber and soc:block, published and still active" w={1913} h={993} label="Event 2004, published, still live on 15 December 2026" />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>4. Feeding Wazuh: misp2wazuh.sh</h2>
            <p className={p}>A script on wazuh-server, run by cron every six hours, is the only thing that moves data from MISP into Wazuh. It calls restSearch four times (once per type family), keeps only attributes tagged <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">soc:block</code> with <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">to_ids=1</code> and the warninglist filter on, validates each line against a type-specific regex, and only touches a CDB list — and only restarts wazuh-manager — if the result actually changed.</p>
            <Table head={["CDB list", "Pulled from", "Validated as", "Real count (this lab)"]} rows={cdbRows} />
            <p className={p}>If a pull comes back with zero valid entries, the script does not overwrite an existing list — it logs a warning and leaves the last good list in place, so a temporary MISP outage cannot silently empty Wazuh&apos;s detection lists. The four lists it maintains are exactly what the XDR page&apos;s eleven detection rules match against.</p>
            <Shot src="/events/misp-05-jobs-feeds-events.png" alt="MISP Jobs page: organisation SOC, two feeds pulled successfully, and a run of publish_event jobs for event IDs up to 2081, including event 2004" w={1669} h={692} label="MISP Administration → Jobs: feed fetches and event publishes, organisation SOC" />
          </section>

          <section className="space-y-4">
            <h2 className={h2}>5. TLP &amp; Hardening</h2>
            <Table head={["TLP level", "Scope", "Distribution"]} rows={[
              ["TLP:RED", "Confidential, eyes only", "Not for disclosure beyond immediate recipients"],
              ["TLP:AMBER", "Limited distribution", "Within the organisation and partners on a need-to-know basis"],
              ["TLP:GREEN", "Community sharing", "Shareable within the CTI community, not publicly"],
              ["TLP:CLEAR", "Public information", "No restrictions"],
            ]} mono={-1} />
            <p className={p}>A firewall (ufw) on the MISP node only allows SSH and HTTPS from the admin workstation, plus HTTPS from wazuh-server and shuffler-soar — every other address is dropped. Two-factor authentication is on for the admin account, and Logs → Audit Logs is where every change (including the org rename and each user addition) is actually recorded. An MISP version update was planned as database-backup-then-web-UI-update, but was never exercised in this lab, so it stays a documented procedure, not a verified result.</p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>6. Results — Still Running</h2>
            <p className={p}>This was not a one-off demo. Re-checked on 15 December 2026, over three weeks after the event was first published, the same soc:block-tagged IOCs were still matching: 200 hits under <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">rule.groups:misp</code> or <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-amber-400">rule.groups:misp_action</code> over the last 30 days, 134 of them against the Kali test IP alone, and event 2004 is still published and live.</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Shot src="/events/soc-dashboard-threat-hunting-30d.png" alt="Wazuh Threat Hunting dashboard, last 30 days: 91,490 total events, 5,177 at level 12 or above, across linux-endpoint, win-endpoint and wazuh-server" w={1913} h={993} label="SOC dashboard overview, 15 December 2026" />
              <Shot src="/events/misp-14-alerts-200hits-30d.png" alt="Wazuh Events filtered to rule.groups:misp or rule.groups:misp_action, last 30 days: 200 hits, from rule IDs 100500 to 100516" w={1913} h={993} label="MISP-matched alerts, last 30 days (200 hits)" />
              <Shot src="/events/misp-15-alerts-kali-134hits-30d.png" alt="The same filter narrowed to the Kali test IP 192.168.136.145: 134 hits" w={1913} h={993} label="Alerts for the Kali test IP only (134 hits)" />
            </div>
          </section>

          <section className="rounded-2xl border border-amber-900/50 bg-amber-950/20 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-neutral-100"><AlertTriangle size={18} className="text-amber-400" /> Findings &amp; Limits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
              <li><strong className="font-semibold text-neutral-100">soc:block is a manual decision.</strong> Nothing reaches Wazuh unless a human (or a configured feed rule) tags it soc:block first — a forgotten tag on a real indicator means Wazuh never sees it.</li>
              <li><strong className="font-semibold text-neutral-100">The real list sizes are small.</strong> misp-ip holds 6 entries in this lab, not a production-scale threat feed — this is a demonstration of the pipeline, not of coverage.</li>
              <li><strong className="font-semibold text-neutral-100">Only CIRCL&apos;s feed runs with caching on.</strong> The other seven feeds were reviewed and could be enabled, but feed-to-Wazuh correlation in this lab was verified only through the one hand-made test event.</li>
              <li>misp2wazuh.sh restarts wazuh-manager when a list changes but never confirms the restart actually completed — this is the same restart this lab&apos;s own troubleshooting once caught stuck on a stale lock (see the XDR page).</li>
              <li>No Sighting feedback: a confirmed Wazuh detection is never written back to MISP to mark the IOC as seen (the same limitation already named on the XDR and SOAR pages).</li>
              <li>The MISP update procedure (backup, then Administration → Update MISP) is documented but was never actually run in this lab.</li>
            </ul>
          </section>

          <div className="flex items-center justify-between border-t border-neutral-800/80 pt-6"><Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white"><ChevronLeft size={14} /> All Projects</Link><Link href="/projects/wazuh-xdr-lab" className="text-xs font-mono uppercase tracking-widest text-neutral-400 transition hover:text-white">XDR</Link></div>
        </div>
      </Reveal>
    </PageShell>
  );
}
