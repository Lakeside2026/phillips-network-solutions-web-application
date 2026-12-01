import type { ReactNode } from "react";

type Service = {
  title: string;
  description: string;
  tint: "tint-navy" | "tint-gold" | "tint-cable";
  art: ReactNode;
};

const wire = "var(--wire)";
const accent = "var(--accent)";
const navy = "var(--navy-800)";
const bg = "var(--bg)";
const line = "var(--line)";

const services: Service[] = [
  {
    title: "Network Design & Implementation",
    description: "Routing, switching, and infrastructure planned and built right the first time.",
    tint: "tint-navy",
    art: (
      <>
        <line x1="22" y1="50" x2="60" y2="22" stroke={wire} strokeWidth="1.5" />
        <line x1="60" y1="22" x2="98" y2="50" stroke={wire} strokeWidth="1.5" />
        <line x1="60" y1="22" x2="60" y2="56" stroke={wire} strokeWidth="1.5" />
        <line x1="22" y1="50" x2="60" y2="56" stroke={wire} strokeWidth="1.5" />
        <line x1="98" y1="50" x2="60" y2="56" stroke={wire} strokeWidth="1.5" />
        <line x1="22" y1="50" x2="8" y2="34" stroke={line} strokeWidth="1.2" strokeDasharray="2.5 2.5" />
        <line x1="98" y1="50" x2="112" y2="34" stroke={line} strokeWidth="1.2" strokeDasharray="2.5 2.5" />
        <circle cx="8" cy="34" r="3" fill={wire} />
        <circle cx="112" cy="34" r="3" fill={wire} />
        <circle cx="22" cy="50" r="5.5" fill={navy} />
        <circle cx="98" cy="50" r="5.5" fill={navy} />
        <circle cx="60" cy="56" r="5.5" fill={wire} />
        <circle cx="60" cy="22" r="7.5" fill={accent} />
      </>
    ),
  },
  {
    title: "Structured Cabling & Data Centers",
    description: "Cable management, patch panels, and rack builds held to enterprise standards.",
    tint: "tint-cable",
    art: (
      <>
        <rect x="18" y="10" width="84" height="15" rx="2" fill={navy} />
        {[29, 42, 55, 68, 81, 94].map((cx) => (
          <circle key={`t${cx}`} cx={cx} cy="17.5" r="2.2" fill={accent} />
        ))}
        <rect x="18" y="29" width="84" height="15" rx="2" fill={navy} />
        {[29, 42, 55, 68, 81, 94].map((cx) => (
          <circle key={`b${cx}`} cx={cx} cy="36.5" r="2.2" fill={wire} />
        ))}
        <path d="M29 44 C29 56, 36 54, 36 64" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M55 44 C55 54, 50 58, 50 64" fill="none" stroke={wire} strokeWidth="1.5" />
        <path d="M81 44 C81 56, 88 54, 88 64" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M94 44 C94 52, 98 56, 96 64" fill="none" stroke={wire} strokeWidth="1.5" />
      </>
    ),
  },
  {
    title: "Network Security",
    description: "Firewalls, VPNs, and intrusion detection configured to protect what matters.",
    tint: "tint-navy",
    art: (
      <>
        <circle cx="60" cy="40" r="26" fill="none" stroke={wire} strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M60 14 L84 22 V40 C84 54 73 62 60 68 C47 62 36 54 36 40 V22 Z" fill={navy} stroke={accent} strokeWidth="2" />
        <circle cx="60" cy="16" r="3" fill={accent} />
        <path d="M50 38 L57 45 L71 30" fill="none" stroke={bg} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "IDF/MDF Clean-Up & Power Supply Upgrade",
    description: "Cable re-dress, UPS & PDU installs, and room demarcation builds for telecom spaces.",
    tint: "tint-gold",
    art: (
      <>
        <rect x="38" y="8" width="44" height="56" rx="2" fill="none" stroke={navy} strokeWidth="2" />
        <line x1="38" y1="22" x2="82" y2="22" stroke={navy} strokeWidth="1.5" />
        <line x1="38" y1="34" x2="82" y2="34" stroke={navy} strokeWidth="1.5" />
        <line x1="44" y1="8" x2="44" y2="34" stroke={wire} strokeWidth="1.5" />
        <line x1="50" y1="8" x2="50" y2="34" stroke={accent} strokeWidth="1.5" />
        <line x1="56" y1="8" x2="56" y2="34" stroke={wire} strokeWidth="1.5" />
        <rect x="43" y="40" width="34" height="18" rx="1.5" fill={accent} />
        <rect x="57" y="44" width="6" height="4" fill={bg} />
        <line x1="58" y1="44" x2="58" y2="41" stroke={bg} strokeWidth="1.3" />
        <line x1="62" y1="44" x2="62" y2="41" stroke={bg} strokeWidth="1.3" />
        <circle cx="88" cy="14" r="8" fill={wire} />
        <path d="M84 14 L87 17 L93 10" fill="none" stroke={bg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Enterprise Telecom & Broadband",
    description: "SD-WAN, MPLS, and LTE circuits designed for reliability.",
    tint: "tint-cable",
    art: (
      <>
        <line x1="54" y1="66" x2="46" y2="66" stroke={line} strokeWidth="1.5" />
        <line x1="58" y1="66" x2="66" y2="66" stroke={line} strokeWidth="1.5" />
        <line x1="60" y1="64" x2="60" y2="18" stroke={navy} strokeWidth="2.5" />
        <circle cx="60" cy="14" r="4" fill={accent} />
        <path d="M66 28 A12 12 0 0 1 66 46" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M72 23 A21 21 0 0 1 72 51" fill="none" stroke={wire} strokeWidth="1.5" />
        <path d="M78 18 A30 30 0 0 1 78 56" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M80 14 C90 10, 98 16, 94 24 C100 24, 100 32, 92 32 L80 32" fill={bg} stroke={wire} strokeWidth="1.3" />
        <path d="M76 20 L80 20" fill="none" stroke={wire} strokeWidth="1.2" strokeDasharray="2 2" />
      </>
    ),
  },
  {
    title: "Network Automation",
    description: "Python and Ansible-driven deployment, monitoring, and change management.",
    tint: "tint-gold",
    art: (
      <>
        <circle cx="24" cy="54" r="2.4" fill={wire} opacity="0.4" />
        <circle cx="32" cy="48" r="2.4" fill={wire} opacity="0.7" />
        <circle cx="40" cy="42" r="2.6" fill={wire} />
        <path d="M24 54 C30 52, 36 46, 42 40" fill="none" stroke={line} strokeWidth="1" strokeDasharray="2 2" />
        <g transform="translate(66,36)">
          <circle r="17" fill={navy} />
          <g stroke={accent} strokeWidth="5" strokeLinecap="round">
            <line x1="0" y1="-25" x2="0" y2="-19" />
            <line x1="0" y1="25" x2="0" y2="19" />
            <line x1="-25" y1="0" x2="-19" y2="0" />
            <line x1="25" y1="0" x2="19" y2="0" />
            <line x1="-17.7" y1="-17.7" x2="-13.4" y2="-13.4" />
            <line x1="17.7" y1="17.7" x2="13.4" y2="13.4" />
            <line x1="-17.7" y1="17.7" x2="-13.4" y2="13.4" />
            <line x1="17.7" y1="-17.7" x2="13.4" y2="-13.4" />
          </g>
          <circle r="7" fill={bg} />
          <path d="M-2.5 -4 L5 0 L-2.5 4 Z" fill={navy} />
        </g>
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="section-head">
          <h2>What we do</h2>
          <p>
            From a single IDF closet to a full data center buildout, we apply one standard:
            clean design, clear documentation, and a network built to perform.
          </p>
        </div>
        <div className="svc-grid">
          {services.map((s) => (
            <div className="svc" key={s.title}>
              <div className={`svc-art ${s.tint}`}>
                <svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  {s.art}
                </svg>
              </div>
              <div className="svc-body">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
