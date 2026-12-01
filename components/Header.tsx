export default function Header() {
  return (
    <header>
      <div className="nav wrap">
        <div className="brand">
          <svg
            className="mark"
            viewBox="0 0 240 240"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Phillips Network Solutions mark"
          >
            <rect x="0" y="0" width="240" height="240" rx="28" fill="#1F3864" />
            <rect x="81" y="46" width="96" height="86" rx="43" fill="none" stroke="#B08D57" strokeWidth="20" />
            <rect x="68" y="46" width="24" height="172" rx="4" fill="#B08D57" />
            <line x1="60" y1="224" x2="102" y2="224" stroke="#B08D57" strokeWidth="1.5" />
            <circle cx="60" cy="224" r="4.5" fill="#B08D57" />
            <circle cx="81" cy="224" r="4.5" fill="#B08D57" />
            <circle cx="102" cy="224" r="4.5" fill="#B08D57" />
          </svg>
          <div>
            PHILLIPS <span>NETWORK SOLUTIONS</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-primary nav-cta" href="#contact">
          Request a quote
        </a>
      </div>
    </header>
  );
}
