const stats = [
  { value: "99.99%", label: "uptime across 30+ retail sites" },
  { value: "10+ yrs", label: "enterprise network engineering" },
  { value: "40%", label: "faster networks for enterprise clients" },
  { value: "50+", label: "vendors audited & onboarded" },
];

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap stats-row">
        {stats.map((s) => (
          <div className="stat" key={s.value}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
