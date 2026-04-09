"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ── Top Contact Stripe ── */}
      <div className="top-stripe">
        <div className="container top-stripe-inner">
          <div className="top-stripe-contact">
            <a href="tel:+18005551234">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.43 2 2 0 0 1 3.55 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.97 16.92Z" />
              </svg>
              +1 (800) 555-1234
            </a>
            <a href="mailto:hello@lorem.com">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              hello@lorem.com
            </a>
            <a href="#">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              New York, NY 10001
            </a>
          </div>
          <div className="top-stripe-right">
            <span className="top-stripe-badge">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="var(--primary)" stroke="none">
                <circle cx="12" cy="12" r="12" />
              </svg>
              24/7 Emergency Service
            </span>
            <div className="top-stripe-social">
              <a href="#" aria-label="Facebook">fb</a>
              <a href="#" aria-label="Instagram">ig</a>
              <a href="#" aria-label="Twitter">tw</a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav className={`navbar${isHome ? "" : " navbar-solid"}`}>
        <div className="flex items-center gap-8">
          <Link href="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a5 5 0 0 1 5 5v6a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5Z" />
              <path d="M12 17v5" />
              <path d="M8 22h8" />
            </svg>
            <span>Lorem</span>
          </Link>
          <div className="nav-links nav-links-pill">
            <Link href="/" className={isHome ? "active" : ""}>Home</Link>
            <Link href="/services-all">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="#">More ▾</Link>
          </div>
        </div>
        <div className="nav-actions">
          <button className="btn" style={{ color: "rgba(255,255,255,1)", fontWeight: 600 }}>Sign in</button>
          <button className="btn btn-primary" style={{ padding: "10px 24px", color: "var(--text-main)", fontWeight: 600 }}>Join Our Pro Network</button>
        </div>
        
        {/* Mobile menu toggle */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ display: "none", color: "#fff" }} // Changed to display:block in CSS
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="mobile-menu-dropdown">
            <div className="mobile-menu-links">
              <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link href="/services-all" onClick={() => setMenuOpen(false)}>Services</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
              <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />
              <button className="btn" style={{ color: "#fff", width: '100%', justifyContent: 'flex-start', padding: '12px 16px' }} onClick={() => setMenuOpen(false)}>Sign in</button>
              <button className="btn btn-primary" style={{ width: '100%', padding: '12px 16px' }} onClick={() => setMenuOpen(false)}>Join Our Pro Network</button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
