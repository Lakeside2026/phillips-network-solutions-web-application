export default function Hero() {
  const wire = "var(--wire)";
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">NETWORK ENGINEERING &amp; STRUCTURED CABLING</div>
          <h1>Your network, engineered right.</h1>
          <p className="lead">
            Phillips Network Solutions brings enterprise-grade network engineering — the same
            discipline used to protect Fortune 500 data centers — to businesses that
            don&apos;t have an in-house IT department behind them.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#contact">Request a quote</a>
            <a className="btn btn-ghost" href="#services">See our services</a>
          </div>
        </div>
        <svg
          className="rack-svg"
          viewBox="0 0 340 360"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Line drawing of a network rack with patch panel, switch, and UPS"
        >
          <rect x="30" y="20" width="200" height="320" rx="4" fill="none" stroke="var(--navy-800)" strokeWidth="2" />
          <rect x="46" y="44" width="168" height="34" rx="2" fill="none" stroke={wire} strokeWidth="1.6" />
          <rect x="46" y="92" width="168" height="34" rx="2" fill="none" stroke={wire} strokeWidth="1.6" />
          <rect x="46" y="140" width="168" height="34" rx="2" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="46" y="188" width="168" height="56" rx="2" fill="none" stroke="var(--navy-800)" strokeWidth="1.6" />
          <rect x="46" y="258" width="168" height="56" rx="2" fill="none" stroke="var(--navy-800)" strokeWidth="1.6" />
          {[60, 72, 84].map((cx) => (
            <circle key={`a${cx}`} cx={cx} cy="61" r="2.4" fill={wire} />
          ))}
          {[60, 72, 84].map((cx) => (
            <circle key={`b${cx}`} cx={cx} cy="109" r="2.4" fill={wire} />
          ))}
          <path d="M250 58 C 280 58, 280 90, 310 90" fill="none" stroke={wire} strokeWidth="1.6" />
          <path d="M250 106 C 280 106, 280 90, 310 90" fill="none" stroke={wire} strokeWidth="1.6" />
          <circle cx="314" cy="90" r="4" fill={wire} />
          <text x="248" y="94" className="mono" fontSize="11" fill="var(--muted)">uplink</text>
        </svg>
      </div>
    </section>
  );
}
