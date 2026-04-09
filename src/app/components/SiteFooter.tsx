import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand footer-col">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                <path d="M12 2a5 5 0 0 1 5 5v6a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5Z" />
                <path d="M12 17v5" /><path d="M8 22h8" />
              </svg>
              <span style={{ fontWeight: 800, fontSize: "18px" }}>Lorem</span>
            </div>
            <p>Your trusted partner for all plumbing needs. Available 24/7 for emergencies, with verified pros across 200+ cities.</p>
            <div className="footer-brand-social">
              {[
                { label: "fb", href: "#" },
                { label: "in", href: "#" },
                { label: "tw", href: "#" },
                { label: "yt", href: "#" }
              ].map(s => (
                <a href={s.href} key={s.label} className="social-btn">{s.label}</a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services/drain-cleaning">Drain Cleaning</Link></li>
              <li><Link href="/services/water-heater">Water Heater</Link></li>
              <li><Link href="/services/pipe-leakage">Pipe Leak Detection</Link></li>
              <li><Link href="/services/fixture-install">Fixture Installation</Link></li>
              <li><Link href="/services-all">View All Services</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="#">Careers</Link></li>
              <li><Link href="#">Blog</Link></li>
              <li><Link href="#">Press</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link href="#">Help Center</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
              <li><Link href="#">Trust &amp; Safety</Link></li>
              <li><Link href="#">Terms of use</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Lorem Plumbing. All rights reserved. Made by <a href="https://studio0413.com/" target="_blank" rel="noopener noreferrer" style={{color: "var(--primary)"}}>Studio 0413</a>.</p>
          <div className="footer-bottom-links">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
