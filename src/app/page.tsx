"use client";
import Link from "next/link";
import { useState } from "react";
import { services, categories, testimonials, faqs } from "@/lib/data";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Everyday services");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const displayServices = activeCategory === "Everyday services"
    ? services
    : services.filter(s => s.category === activeCategory);

  const shown = displayServices.length > 0 ? displayServices : services;

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero-inset">
        <div className="hero-bg" style={{ borderRadius: "inherit" }}>
          <img src="/images/hero_plumber_1775739192163.png" alt="Expert plumber" style={{ borderRadius: "inherit" }} />
        </div>
        <div className="hero-overlay" style={{ borderRadius: "inherit" }} />
        <div className="container" style={{ position: "relative", zIndex: 10 }}>
          <div className="hero-content fade-up">
            <h1>Find Plumbing Experts Near You</h1>
            <p>Browse verified professionals, compare services, and hire with confidence. Every expert is certified, vetted, and ready to help with your plumbing needs.</p>
            <div className="search-bar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" style={{ marginLeft: "14px", flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="What plumbing issue?" className="search-input" id="search-issue" />
              <div className="search-divider" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" style={{ marginLeft: "12px", flexShrink: 0 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <input type="text" placeholder="Zip code" className="search-input" id="search-zip" style={{ flex: "0.7" }} />
              <button className="search-btn" id="search-btn" aria-label="Search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </div>
            <div style={{ display: "flex", gap: "24px", marginTop: "20px", flexWrap: "wrap" }}>
              {["Verified Professionals", "30-Day Guarantee", "Instant Booking"].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--primary)" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <div className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {[
              { num: "50K+", label: "Verified Professionals" },
              { num: "200+", label: "Cities Covered" },
              { num: "4.8★",  label: "Average Rating" },
              { num: "1M+",  label: "Jobs Completed" },
            ].map((s, i) => (
              <div key={s.label} className={i > 0 ? "stat-divider" : ""}>
                <div className="stat-number">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Browse by Category ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Browse by plumbing service</h2>
            <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
              {categories.map(c => (
                <button
                  key={c}
                  className={`btn-pill ${activeCategory === c ? "active" : ""}`}
                  onClick={() => setActiveCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {shown.map(service => (
              <Link href={`/services/${service.id}`} key={service.id}>
                <div className="category-card">
                  <button className="category-card-fav" onClick={e => e.preventDefault()} aria-label="Save">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <img src={service.image} alt={service.title} className="category-img" />
                  <div className="category-info">
                    <h3>{service.title}</h3>
                    <div className="category-rating">
                      <span className="category-rating-star">★</span>
                      <span style={{ fontWeight: 600, color: "#374151" }}>{service.rating}</span>
                      <span>({service.reviews.toLocaleString()})</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link href="/services-all" className="btn btn-outline" style={{ fontSize: "15px", padding: "13px 32px" }}>
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section" style={{ background: "var(--bg-subtle)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>Simple Process</p>
            <h2 className="section-title" style={{ fontSize: "32px" }}>Book your service in 3 easy steps</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "12px", fontSize: "16px" }}>No hassle, no surprises — just great plumbing service.</p>
          </div>
          <div className="steps-grid">
            {[
              { n: "01", title: "Describe your issue", desc: "Tell us what plumbing problem you're facing. Use the search or browse our service categories to find exactly what you need.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg> },
              { n: "02", title: "Match with a Pro", desc: "We instantly connect you with vetted plumbers in your area. Compare ratings, reviews, and pricing to pick your perfect match.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> },
              { n: "03", title: "Get it done, guaranteed", desc: "Your pro arrives on schedule, completes the job with care, and you're covered by our 30-day satisfaction guarantee.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polyline points="20 6 9 17 4 12" /></svg> },
            ].map(step => (
              <div className="step-card" key={step.n}>
                <span className="step-number">{step.n}</span>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular Services Grid ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular plumbing services</h2>
            <Link href="/services-all" style={{ color: "var(--primary)", fontSize: "14px", fontWeight: 600 }}>See all services →</Link>
          </div>
          <div className="popular-grid">
            {services.map(s => (
              <Link href={`/services/${s.id}`} key={s.id} className="popular-card">
                <img src={s.image} alt={s.title} />
                <div className="popular-card-label">{s.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pro Banner ── */}
      <section style={{ padding: "0 0 72px" }}>
        <div className="pro-banner">
          <div className="pro-banner-text">
            <h2>Are You a Home Improvement or Service Pro?</h2>
            <p>Join thousands of top-rated professionals growing their business on Lorem. Access quality leads, manage bookings, and build your reputation — all in one place.</p>
            <div style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
              <button className="btn btn-primary" style={{ padding: "14px 28px", fontSize: "15px" }}>Join Our Pro Network</button>
              <Link href="/about" className="btn" style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px" }}>Learn more →</Link>
            </div>
          </div>
          <img src="/images/plumber_pro_portrait.png" alt="Professional plumber" className="pro-banner-img" />
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials-section">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>Customer Reviews</p>
            <h2 className="section-title" style={{ fontSize: "32px" }}>What our customers say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div className="testimonial-card" key={t.id}>
                <div className="testimonial-stars">{"★".repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-service">{t.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <h2 className="section-title" style={{ fontSize: "32px" }}>Frequently asked questions</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "10px" }}>Everything you need to know about Lorem.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)} id={`faq-${i}`}>
                  <span>{faq.question}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }}>
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {openFaq === i && <div className="faq-answer">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
