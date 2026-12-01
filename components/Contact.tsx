export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="section-head">
          <h2>Let&apos;s talk about your network</h2>
          <p>
            Tell us what you&apos;re working with, and we&apos;ll put together a clear, priced
            scope of work.
          </p>
        </div>
        <div className="contact-grid">
          <div>
            <div className="contact-item">
              <span>PHONE</span>
              <a href="tel:+14705042952">(470) 504-2952</a>
            </div>
            <div className="contact-item">
              <span>EMAIL</span>
              <a href="mailto:info@phillipsnetworksolutions.com">info@phillipsnetworksolutions.com</a>
            </div>
            <div className="contact-item">
              <span>SECONDARY EMAIL</span>
              <a href="mailto:steve.ph200@gmail.com">steve.ph200@gmail.com</a>
            </div>
            <div className="contact-item">
              <span>WEBSITE</span>
              <a href="https://phillipsnetworksolutions.com">phillipsnetworksolutions.com</a>
            </div>
          </div>
          <div>
            <div className="contact-item">
              <span>ADDRESS</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2415+Quilting+Bee+Rd+Catonsville+MD+21228"
                target="_blank"
                rel="noopener noreferrer"
              >
                2415 Quilting Bee Rd, Catonsville, MD 21228
              </a>
            </div>
            <div className="contact-item">
              <span>SERVICE AREA</span>
              <div className="plain">Baltimore–Washington region</div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <footer>
          <span>© 2026 Phillips Network Solutions</span>
          <span>Catonsville, MD</span>
        </footer>
      </div>
    </section>
  );
}
