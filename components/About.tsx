const credentials = [
  "CompTIA Security+",
  "CompTIA CySA+",
  "Cisco Certified Network Associate (CCNA)",
  "Cisco Certified Network Professional (CCNP Enterprise)",
  "Cisco SD-WAN Mastery Certificate",
  "CCIE Enterprise",
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="wrap about-grid">
        <div className="about">
          <div className="section-head" style={{ marginBottom: 18 }}>
            <h2>Built on enterprise-tested experience</h2>
          </div>
          <p>
            <strong>Olalekan Phillips</strong>, founder and principal engineer, spent over a
            decade designing and managing large-scale network infrastructure before starting
            Phillips Network Solutions. His work includes data center design for clients such
            as Georgia Tech, Twitter, and Mastercard/Vodafone, and support on a multi-site data
            center acquisition for Morgan Stanley.
          </p>
          <p>
            Phillips Network Solutions exists to bring that same standard to businesses and
            institutions that don&apos;t have an enterprise IT budget — clean design, clear
            documentation, and a network built to perform.
          </p>
        </div>
        <div className="cred-box">
          <h3>CREDENTIALS</h3>
          <ul className="cred-list">
            {credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
