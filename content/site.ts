// Edit this file to update the site. Empty lists are hidden.
export const site = {
  name: "Newton Tiwari", url: "https://newt0n.com",
  email: "Nwtntiwari@gmail.com", github: "https://github.com/Nwtnn",
  linkedin: "https://www.linkedin.com/in/newton-tiwari-7078a3263/", resume: "/Newton_CV.pdf",
  description: "Computer science student from Nepal working toward a career in cybersecurity and security research.",
};
export const about = [
  "I’m a final-year Computer Science student.",
  "I’m developing practical skills through independent study, structured courses and research to understand how systems work, how they fail and how they can be made more secure.",
];
export const skills: [string, string[]][] = [
  ["Programming", ["Python", "C / C++", "SQL"]],
  ["Systems", ["Linux", "Windows", "Command line", "Virtualization"]],
  ["Networking", ["TCP/IP", "DNS", "HTTP/HTTPS"]],
  ["Security foundations", ["Security principles", "Threat awareness", "Authentication and access control", "Vulnerability assessment basics"]],
  ["Tools", ["Git", "GitHub"]],
];
export const learning = [
  { title: "Introduction to Cybersecurity", by: "Cisco", status: "Completed", link: "" },
  { title: "Google Cybersecurity Professional Certificate", by: "Coursera", status: "Coursework in progress", link: "" },
];
export const research = ["Network and system security", "AI in cybersecurity", "Security and privacy", "Vulnerability detection", "Applied cryptography", "Machine learning for threat detection"];
export const articles: { title: string; href: string; date: string }[] = [];
export const publications: { title: string; href: string; venue: string }[] = [];
export const journey = [
  ["Mar 2026 to now", "Independent cybersecurity learning"],
  ["Jun 2024 to Jun 2025", "Developer, Deerwalk Developers Community"],
  ["Feb 2023 to Mar 2024", "Intern, Hamro Patro"],
  ["Apr 2023 to Sep 2023", "Intern, Deerhold"],
];
export const background = ["Software development", "Data structures and algorithms", "Database systems", "Computer networks", "Operating systems", "Software engineering"];
export const experience = [
  { role: "Technical Member and Security Lead", org: "Deerwalk Developers Community", date: "Jun 2024 to Jun 2025", points: ["Cybersecurity workshops on the OWASP Top 10, SQL injection, XSS and defences.", "Organised CTF practice on reconnaissance, port scanning and privilege escalation."] },
  { role: "Software and Automation Intern", org: "Deerhold", date: "Apr 2023 to Sep 2023", points: ["Wrote Python and Bash automation for data extraction, transformation and staging checks."] },
  { role: "Technical Intern", org: "Hamro Patro", date: "Feb 2023 to Mar 2024", points: ["Assisted with connectivity monitoring and data correction."] },
];
export const writeups = [
  ["Meow", "Telnet access through default root credentials."], ["Zero", "Anonymous FTP login exposing files."],
  ["Dancing", "SMB share open to guest sessions."], ["Redeemer", "Redis instance with authentication disabled."],
  ["Appointment", "Login bypass through SQL injection."], ["Sequel", "MySQL exposed with default credentials."],
  ["Ignition", "Reverse shell practice with msfvenom and Metasploit."],
];
export const queue = [
  ["Web application testing", "OWASP Top 10, Burp Suite, authentication bypass"],
  ["Network reconnaissance and OSINT", "Nmap, Shodan, Wireshark"],
  ["Next: binary exploitation", "GDB, pwntools, x86 assembly"],
  ["Next: malware analysis", "Ghidra, YARA"],
];
