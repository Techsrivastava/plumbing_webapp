"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="page-offset">
      {/* ── Page Hero ── */}
      <div className="page-hero">
        <div className="container">
          <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>
            Get in Touch
          </p>
          <h1>Contact Us</h1>
          <p>Have a question about Lorem or need help with a plumber? Our team is standing by and ready to assist you.</p>
        </div>
      </div>

      {/* ── Contact Grid ── */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Left — Contact info */}
            <div>
              <div className="contact-info-card">
                <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "6px" }}>Contact Information</h2>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "4px" }}>
                  Reach us through any of the channels below — we typically respond within 2 hours.
                </p>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.43 2 2 0 0 1 3.55 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.97 16.92Z" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Phone</div>
                    <a href="tel:+18005551234" style={{ color: "var(--text-muted)", fontSize: "14px" }}>+1 (800) 555-1234</a>
                    <div style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "2px" }}>Mon–Sun, 8am–10pm · Emergency: 24/7</div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Email</div>
                    <a href="mailto:hello@lorem.com" style={{ color: "var(--text-muted)", fontSize: "14px" }}>hello@lorem.com</a>
                    <div style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "2px" }}>We reply within 2 hours</div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Head Office</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>350 5th Avenue, Suite 4000<br />New York, NY 10001</div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Business Hours</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>Mon – Fri: 8:00 am – 8:00 pm<br />Sat – Sun: 9:00 am – 6:00 pm</div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "#dcfce7", color: "#15803d", borderRadius: "9999px", padding: "3px 10px", fontSize: "12px", fontWeight: 600, marginTop: "8px" }}>
                      <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                      Emergency Line Open Now
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div style={{ marginTop: "24px", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border)", height: "200px", background: "linear-gradient(135deg, #1f2937, #374151)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)", fontSize: "15px", gap: "10px" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                New York, NY 10001
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="contact-form-card">
              {sent ? (
                <div style={{ textAlign: "center", padding: "48px 0" }}>
                  <div style={{ fontSize: "56px", marginBottom: "16px" }}>✅</div>
                  <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "10px" }}>Message Sent!</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: "1.6" }}>
                    Thanks for reaching out! Our team will get back to you within 2 hours.
                  </p>
                  <button onClick={() => setSent(false)} className="btn btn-primary" style={{ marginTop: "24px", padding: "13px 28px" }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "6px" }}>Send us a message</h2>
                  <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "28px" }}>
                    Fill in the form below and we&apos;ll get back to you as soon as possible.
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="contact-fname">First Name</label>
                        <input id="contact-fname" type="text" placeholder="John" className="form-input" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="contact-lname">Last Name</label>
                        <input id="contact-lname" type="text" placeholder="Doe" className="form-input" required />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="contact-email">Email Address</label>
                        <input id="contact-email" type="email" placeholder="john@example.com" className="form-input" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="contact-phone">Phone Number</label>
                        <input id="contact-phone" type="tel" placeholder="+1 (555) 000-0000" className="form-input" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-service">Service Needed</label>
                      <select id="contact-service" className="form-input">
                        <option value="">Select a service...</option>
                        <option>Drain Cleaning &amp; Repair</option>
                        <option>Water Heater Service</option>
                        <option>Pipe Leak Detection</option>
                        <option>Fixture Installation</option>
                        <option>Emergency Plumbing</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-message">Message</label>
                      <textarea id="contact-message" placeholder="Describe your plumbing issue or question..." className="form-input" required />
                    </div>
                    <button type="submit" id="contact-submit" className="btn btn-primary" style={{ width: "100%", padding: "15px", fontSize: "16px", borderRadius: "12px" }}>
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Emergency Strip ── */}
      <section style={{ background: "#1f2937", padding: "40px 0", marginBottom: "0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>🚨</div>
          <h2 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Plumbing Emergency?</h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", marginBottom: "20px" }}>
            Don&apos;t wait — call our 24/7 emergency line now and we&apos;ll dispatch a pro within the hour.
          </p>
          <a href="tel:+18005551234" className="btn btn-primary" style={{ padding: "15px 36px", fontSize: "17px", fontWeight: 700 }}>
            📞 +1 (800) 555-1234
          </a>
        </div>
      </section>
    </main>
  );
}
