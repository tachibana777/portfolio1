import type { Award, Certificate, Experience, Project } from "./types";
export const projects: Project[] = [
  { title: "SOC Lab Capstone: Threat Intelligence-driven Detection & Response", role: "Blue Team · SIEM · XDR · SOAR", description: "A six-VM open-source SOC that brings the whole series together: MISP intelligence drives Wazuh correlation across a Linux and a Windows host, Active Response blocks or quarantines the confirmed threat automatically, and Shuffle reports the real outcome on Telegram — no approval step, by design. Every claim traces back to a real log line.", image: "/events/diagram-08-soc-lab-flow-en.svg", href: "/projects/soc-lab-capstone", action: "READ REPORT", technologies: ["Wazuh", "MISP", "Shuffle", "SOAR", "XDR", "Sysmon", "Suricata", "Telegram"] },
  { title: "Wazuh SOAR Lab: Shuffle Auto-Response and Telegram Notification", role: "Blue Team & SOAR", description: "Shuffle looks up each confirmed Wazuh Active Response action in MISP and reports the real outcome to Telegram — fully automatic, no approval step, notify-only by design.", image: "/events/soar-01-workflow-canvas.png", href: "/projects/wazuh-soar-lab", action: "READ REPORT", technologies: ["SOAR", "Shuffle", "Active Response", "MISP", "Wazuh", "Docker", "Telegram", "Python"] },
  { title: "Wazuh XDR Lab", org: "NCSA", role: "Blue Team & XDR", description: "Correlation rules that tie network, login and endpoint signals into a single attack story, proven with a six-stage exercise.", image: "/events/xdr-02-dashboard-exercise.png", href: "/projects/wazuh-xdr-lab", action: "READ REPORT", technologies: ["Wazuh", "XDR", "MISP", "Suricata", "auditd", "MITRE ATT&CK", "Correlation", "Ubuntu", "Kali Linux"] },
  { title: "Wazuh EDR Lab", org: "NCSA", role: "Blue Team & EDR", description: "Hash-based malware detection, evidence collection, IP and domain blocking, persistence rules, triage and reversible host isolation, across a Linux and a Windows endpoint.", image: "/events/edr-01-overview.png", href: "/projects/wazuh-edr-lab", action: "READ REPORT", technologies: ["Wazuh", "EDR", "auditd", "Active Response", "iptables", "OpenSSH", "Bash", "Ubuntu"] },
  { title: "MISP Threat Intelligence Lab", org: "NCSA", role: "Blue Team & Threat Intelligence", description: "Two MISP servers share threat indicators, then feed Wazuh so a known-bad IP seen by Suricata raises an alert.", image: "/events/misp-13-ioc-test-event-live.png", href: "/projects/misp-threat-intel-lab", action: "VISIT SITE", technologies: ["MISP", "Wazuh", "Suricata", "Threat Intelligence", "Ubuntu", "Kali Linux", "VMware"] },
  { title: "SOC Analyst Incident Investigation Lab", role: "Blue Team & SIEM", description: "A virtual SOC built on Splunk Enterprise: it ingests Ubuntu authentication and firewall logs, flags SSH brute-force and port scans, drives incident investigation, and surfaces everything on a monitoring dashboard with alerts.", image: "/events/soc-analyst-lab.png", href: "/projects/soc-analyst-lab", action: "VISIT SITE", technologies: ["Splunk", "Ubuntu", "Linux", "SIEM", "Log Analysis"] },
  { title: "Offensive Security", role: "Red Team & Penetration Tester", description: "Hands-on offensive security: vulnerability discovery, network reconnaissance, exploitation techniques, and practical, impact-driven security assessments.", image: "/events/security-training-lab.jpg", href: "#", action: "VISIT SITE", technologies: ["Kali Linux", "Linux", "Burp Suite", "Nmap", "Metasploit", "OWASP"], status: "IN PROGRESS" },
  { title: "PSRUGreenVibe", role: "QA & Penetration Tester", description: "Web and API penetration testing to the OWASP Top 10 with Burp Suite, alongside functional QA and automated end-to-end regression testing with Playwright and Postman.", image: "/events/psru-greenvibe.png", href: "#", action: "VISIT SITE", technologies: ["Burp Suite", "OWASP", "Playwright", "Postman", "SonarQube", "Postgres", "Docker", "Git", "Next.js"], status: "IN PROGRESS" },
  { title: "TCTT 2026 Write-ups", role: "Capture The Flag (CTF) Player", description: "Detailed write-ups of the Thailand Cyber Top Talent 2026 challenges, covering web exploitation and reverse engineering.", image: "/events/tctt-2026-writeup.jpg", href: "https://write-up-chi-ashy.vercel.app/posts/tctt2026/tctt2026-write-up/", action: "VISIT SITE", technologies: ["Astro", "Tailwind CSS", "Markdown", "Vercel"] }
];
export const experiences: Experience[] = [
  {
    date: "Nov 2026",
    title: "Wazuh SOAR Lab: Shuffle, MISP Check and Approval",
    company: "Blue Team & SOAR",
    location: "National Cyber Security Agency (NCSA)",
    bullets: [
      "Built a Shuffle (Docker) playbook that receives Wazuh alerts (rules 100500, 100510, 100511, 100520, 100521, 100530, 100540) through a webhook and checks the source IP against MISP.",
      "Blocked IPs listed in MISP automatically through the Wazuh API, asked a person to approve or decline when the IP was unknown, and released each block after 60 seconds with a delay node.",
      "Applied least privilege with a Wazuh API user limited to active-response on one agent and a read-only MISP key, and kept the allowlist in the block script so a wrong decision cannot cut the lab off.",
      "Added rules 100601 to 100603 so the SOAR case (blocked, pending, unblocked) shows on the Wazuh dashboard, and found why Wazuh's own timeout did not release blocks (the scripts did not answer the check_keys handshake); fixed and re-tested on 16 November 2026."
    ]
  },
  {
    date: "Nov 2026",
    title: "Wazuh XDR-style Correlation Lab",
    company: "Blue Team & XDR",
    location: "National Cyber Security Agency (NCSA)",
    bullets: [
      "Built an XDR-style pipeline that links Suricata network data, auditd and FIM endpoint data, and SSH login logs into six Wazuh correlation rules plus an outbound IOC rule (100110).",
      "Used if_matched_sid, frequency and timeframe to detect brute force then success, persistence after login, /tmp execution then C2 callback, and listed-domain query then execution.",
      "Tested every rule with wazuh-logtest including negative cases, then ran a six-stage attack from Kali in about eight minutes where each stage raised its own alert.",
      "Found and fixed a rule-ordering gap (100500 hiding 100520) with a new child rule 100521, and documented correlation limits such as src_ip versus srcip."
    ]
  },
  {
    date: "Nov 2026",
    title: "Wazuh EDR Lab: Hash Response, Evidence, Auditd, Isolation",
    company: "Blue Team & EDR",
    location: "National Cyber Security Agency (NCSA)",
    bullets: [
      "Built an open-source EDR on a Wazuh endpoint that detects known malware by SHA256 using a list of about 26,600 SHA256 hashes imported from MISP (26,618 lines) and rule 100200.",
      "Wrote a response script that preserves evidence (hash, metadata, password-protected zip, verified copy on the Manager over a restricted SSH key) before deleting or quarantining a file.",
      "Added auditd execution and persistence rules (100400, 100410-100413), IP and domain blocking with allowlists and an automatic release timeout (it worked only after a script fix, re-tested on 16 November 2026), and a read-only triage script.",
      "Implemented reversible host isolation with automatic release and documented fixes for symlink false positives, key permissions and timer accuracy."
    ]
  },
  {
    date: "Nov 2026",
    title: "MISP Threat Intelligence Sharing Lab",
    company: "Blue Team & Threat Intelligence",
    location: "National Cyber Security Agency (NCSA)",
    bullets: [
      "Deployed two MISP 2.5.51 instances on Ubuntu 24.04.5 via VMware to simulate threat intelligence sharing between NCSA and ORGNAME.",
      "Configured RBAC, organizations, and Sync User accounts with API key authentication, then set up bidirectional Push & Pull sync and monitored it through the Jobs queue.",
      "Pulled 37,005 indicators through the MISP restSearch API, cleaned them, and built a Wazuh CDB list with level-12 rule 100100 matching Suricata flow data.",
      "Reviewed OSINT feeds, TLP, and MITRE ATT&CK tagged events; verified the full MISP to Wazuh alert chain with a simulated Kali scan."
    ]
  },
  {
    date: "Oct 2026",
    title: "SOC Analyst Incident Investigation Lab",
    company: "Blue Team & SIEM",
    location: "Home Lab · Phitsanulok City, TH",
    bullets: [
      "Built a virtualized SOC environment deploying Splunk Enterprise on Ubuntu Server to ingest and analyze authentication (/var/log/auth.log) and firewall (/var/log/ufw.log) telemetry.",
      "Engineered SPL-based behavioral detection rules for SSH brute-force attempts (>= 3 failures in 5m) and network port scans (>= 4 unique destination ports in 1m).",
      "Constructed the 'SOC Lab - Security Overview' monitoring dashboard with single-value metric cards, timeline spike charts, and top attacker IP tables.",
      "Configured automated cron alert rules and documented end-to-end incident investigation workflows distinguishing confirmed observations from hypotheses."
    ]
  },
  {
    date: "Oct 2026",
    title: "Offensive Security",
    company: "Red Team & Penetration Tester",
    location: "Home Lab · Phitsanulok City, TH",
    bullets: [
      "Built a dedicated offensive security home lab featuring vulnerable Linux services and intentionally flawed web applications.",
      "Conducted network reconnaissance, port scanning, and service enumeration using Nmap and Wireshark in an isolated testing environment.",
      "Performed web penetration testing adhering to OWASP Top 10 using Burp Suite and Metasploit to demonstrate impact, exploit chains, and document remediation steps."
    ]
  },
  {
    date: "Dec 2025 – Oct 2026",
    title: "PSRUGreenVibe",
    company: "QA & Penetration Tester",
    location: "Pibulsongkram Rajabhat University",
    bullets: [
      "Managed dual roles in software QA and security testing within a single platform to ensure robust system performance and security.",
      "Planned and executed functional, API, and automated E2E regression testing using Playwright and Postman alongside comprehensive positive, negative, and boundary test cases.",
      "Assessed web and API security using Burp Suite following OWASP Top 10 guidelines.",
      "Identified critical vulnerabilities including authentication flaws, IDOR, XSS, SQL injection, CSRF, RBAC, JWT sessions, and rate limiting."
    ]
  },
  {
    date: "Aug 2026",
    title: "TCTT 2026 Write-ups",
    company: "Capture The Flag (CTF) Player",
    location: "Phitsanulok City, TH",
    bullets: [
      "Competed in Thailand Cyber Top Talent 2026 national cybersecurity competition as a member of Whereistheflag team from PSRU.",
      "Authored detailed write-ups covering technical challenge analysis, web exploitation, reverse engineering, and defensive takeaways.",
      "Published and maintained a dedicated documentation website using Astro, Tailwind CSS, and Markdown."
    ]
  }
];
export const certificates: Certificate[] = [
  // 2026
  {
    date: "Sep 2026",
    title: "Student Innovation Awards 2026 — Honorable Mention",
    issuer: "Pibulsongkram Rajabhat University",
    image: "/certificates/student-innovation-awards-2026.jpg",
    description: "Won Honorable Mention in Science & Technology for 'Carbon Point recorded on Blockchain for traceability, security, integrity, transparency' at the 1st Undergraduate Student Innovation Awards, PSRU."
  },
  {
    date: "Aug 2026",
    title: "Thailand Cyber Top Talent 2026",
    issuer: "National Cyber Security Agency",
    image: "/certificates/thailand-cyber-top-talent-2026.png",
    description: "Competed in Thailand Cyber Top Talent 2026 as a member of Whereistheflag from Pibulsongkram Rajabhat University."
  },
  {
    date: "Aug 2026",
    title: "AI Tech Startup — Honorable Mention",
    issuer: "Digital Innovation Hub & PSRU",
    image: "/certificates/ai-tech-startup.jpg",
    description: "Received an honorable mention in the AI Tech Startup competition with team BLOCKSPHERE under the Digital Innovation Hub initiative."
  },
  {
    date: "Jul 2026",
    title: "Course Introduction to the Threat Fortinet",
    issuer: "Fortinet Training Institute",
    image: "/certificates/course-introduction-to-the-threat-fortinet.png",
    description: "Successfully completed Fortinet Training Institute's Introduction to the Threat Landscape 3.0 course."
  },
  {
    date: "Jun 2026",
    title: "CTF Boot Camp 2026",
    issuer: "National Cyber Security Agency",
    image: "/certificates/ctf-bootcamp-2026.jpg",
    description: "Completed the second NCSA CTF Boot Camp hands-on training on 6–7 June 2026 in Chiang Mai."
  },
  {
    date: "Jun 2026",
    title: "Secure Software Development & Application Security",
    issuer: "Pibulsongkram Rajabhat University",
    image: "/certificates/softwareappsecurity.jpg",
    description: "Completed the Secure Software Development & Application Security hands-on training course held on 27–28 June 2026."
  },
  {
    date: "Jun 2026",
    title: "Course Getting Started in Cybersecurity Fortinet",
    issuer: "Fortinet Training Institute",
    image: "/certificates/course-getting-started-in-cybersecurity-fortinet.png",
    description: "Successfully completed Fortinet Training Institute's Getting Started in Cybersecurity 3.0 course."
  },
  {
    date: "Apr 2026",
    title: "DropCTF: Wanlai CTF",
    issuer: "DropCTF",
    image: "/certificates/wanlai-ctf.png",
    description: "Successfully participated in the online Wan Lai CTF Challenge by DropCTF, presented on 30 April 2026."
  },
  {
    date: "Mar 2026",
    title: "PSRU Hackathon #3",
    issuer: "PSRU & NCSA",
    image: "/certificates/psru-hackathon-3.jpg",
    description: "Completed hands-on training and competed in the cybersecurity skills competition at PSRU Cyber Hackathon #3."
  },

  // 2025
  {
    date: "Aug 2025",
    title: "Thailand Cyber Top Talent 2025",
    issuer: "National Cyber Security Agency",
    image: "/certificates/thailand-cyber-top-talent-2025.jpg",
    description: "Competed in Thailand Cyber Top Talent 2025 as a member of WhereIsTheFlag from Pibulsongkram Rajabhat University."
  },
  {
    date: "Jun 2025",
    title: "CTF Boot Camp 2025",
    issuer: "National Cyber Security Agency",
    image: "/certificates/ctf-bootcamp-2025.jpg",
    description: "Completed the first NCSA CTF Boot Camp hands-on training on 28–29 June 2025 in Phitsanulok."
  },

  // 2024
  {
    date: "Dec 2024",
    title: "PSRU Hackathon #2",
    issuer: "PSRU & NCSA",
    image: "/certificates/psru-hackathon-2.jpg",
    description: "Completed hands-on training and competed in the cybersecurity skills competition at PSRU Cyber Hackathon #2."
  },
  {
    date: "Oct 2024",
    title: "Thailand Cyber Top Talent 2024",
    issuer: "National Cyber Security Agency",
    image: "/certificates/thailand-cyber-top-talent-2024.jpg",
    description: "Competed in Thailand Cyber Top Talent 2024 as a member of Whereistheflag from Pibulsongkram Rajabhat University."
  },
  {
    date: "Sep 2024",
    title: "CTF Boot Camp 2024",
    issuer: "National Cyber Security Agency",
    image: "/certificates/ctf-bootcamp-2024.jpg",
    description: "Participated in the NCSA CTF Boot Camp 2024, organized by Thailand's National Cyber Security Agency."
  },
  {
    date: "Aug 2024",
    title: "Basic Cyber MOOC by NCSA",
    issuer: "National Cyber Security Agency",
    image: "/certificates/basic-cyber-mooc-ncsa.jpg",
    description: "Completed the Basic Cybersecurity course on the NCSA MOOC cybersecurity learning platform on 25 August 2024."
  },
  {
    date: "Jul 2024",
    title: "Business Brotherhood — 200,000 THB Grant",
    issuer: "MHESI & Northern Science Park",
    image: "/certificates/business-brotherhood.jpg",
    description: "Robo Tech received 200,000 THB in funding for Biosite, a sitting-posture detection camera, in the 2024 Business Brotherhood program (Phase 1), Digital Technology category."
  },
  {
    date: "Feb 2024",
    title: "SOLIDWORKS 3D Design — Second Runner-up",
    issuer: "Rajabhat University Network",
    image: "/certificates/solidworks-award.jpg",
    description: "Won second runner-up in the SOLIDWORKS engineering 3D design competition at the 2024 nationwide Rajabhat student professional skills contest."
  },

  // 2023
  {
    date: "Nov 2023",
    title: "Research to Market (R2M) 2023",
    issuer: "PSRU Science Park",
    image: "/certificates/r2m-2023.jpg",
    description: "Team Robocom won first runner-up at university level in R2M 2023 and was selected to represent the university at the regional competition."
  }
];

export const awards: Award[] = [
  {
    title: "Student Innovation Awards 2026",
    category: "Honorable Mention — Science & Technology Category",
    description: "Won an honorable mention in the 1st Undergraduate Student Innovation Awards for the project 'Carbon Point recorded on Blockchain for traceability, security, integrity, and transparency', organized by the Division of Educational Services, Pibulsongkram Rajabhat University.",
    certificateUrl: "/certificates/student-innovation-awards-2026.jpg",
  },
  {
    title: "Business Brotherhood 2024",
    category: "Selected for 200,000 THB Funding",
    description: "Robo Tech received Phase 1 funding in the Digital Technology category for Biosite, a sitting-posture detection camera, through the innovation entrepreneur development program supported by the Ministry of Higher Education, Science, Research and Innovation.",
    certificateUrl: "/certificates/business-brotherhood.jpg",
  },
  {
    title: "Research to Market (R2M) 2023",
    category: "First Runner-up — University Level",
    description: "Team Robocom won first runner-up at university level and was selected to represent Pibulsongkram Rajabhat University in the regional R2M competition.",
    certificateUrl: "/certificates/r2m-2023.jpg",
  },
  {
    title: "AI Tech Startup",
    category: "Honorable Mention — Team BLOCKSPHERE",
    description: "Received an honorable mention in the AI Tech Startup competition under the Digital Innovation Hub initiative, organized by the Digital Technology Institute and the Faculty of Engineering and Industrial Technology at Pibulsongkram Rajabhat University.",
    certificateUrl: "/certificates/ai-tech-startup.jpg",
  },
  {
    title: "SOLIDWORKS Engineering 3D Design",
    category: "Second Runner-up — National Rajabhat Network",
    description: "Won second runner-up in the engineering 3D design category using SOLIDWORKS at the 2024 Student Professional Skills Competition for the nationwide Rajabhat industrial technology network.",
    certificateUrl: "/certificates/solidworks-award.jpg",
  },
  {
    title: "Thailand Cyber Top Talent",
    category: "Participant",
    description: "Applied cybersecurity fundamentals in national-level CTF-style security challenges.",
    writeupLabel: "Read TCTT 2026 Write-up",
    writeupUrl: "https://write-up-chi-ashy.vercel.app/posts/tctt2026/tctt2026-write-up/",
    certificateUrl: "/certificates/thailand-cyber-top-talent-2026.png",
  },
  {
    title: "PSRU Hackathon",
    category: "Participant",
    description: "Participated in cybersecurity challenges involving practical problem solving and teamwork in a fast-paced competition.",
    certificateUrl: "/certificates/psru-hackathon-3.jpg",
  },
];

export const eventImages = [
  "r2m-regional-stage.jpg",
  "r2m-pitching.jpg",
  "r2m-award-team.jpg",
  "ctf-teamwork.jpg",
  "ctf-bootcamp-team.jpg",
  "new-regional-startups.jpg",
  "psru-cyber-hackathon-score.png",
  "outside-event-1.jpg",
  "outside-event-2.jpg",
  "outside-event-3.jpg",
  "outside-event-4.jpg",
  "security-training-lab.jpg",
  "static-code-analysis-lab.png",
  "soc-analyst-lab.png",
  "Screenshot 2026-11-10 104032.png",
  "splunk-soc-dashboard.png",
  "tctt-2026-writeup.jpg",
  "carbon-wallet-platform.png"
];
