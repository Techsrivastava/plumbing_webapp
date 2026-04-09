"use client";
import { useState } from "react";
import Link from "next/link";
import { services, categories } from "@/lib/data";

export default function ServicesAll() {
  const [active, setActive] = useState("All");
  const allCats = ["All", ...categories];

  const shown = active === "All"
    ? services
    : services.filter(s => s.category === active);

  return (
    <main className="page-offset">
      {/* ── Page Hero ── */}
      <div className="page-hero">
        <div className="container">
          <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>
            Our Services
          </p>
          <h1>All Plumbing Services</h1>
          <p>From routine maintenance to emergency repairs — browse Lorem&apos;s full range of professional plumbing services and book a certified expert today.</p>
        </div>
      </div>

      {/* ── Filter + Grid ── */}
      <section className="section">
        <div className="container">
          {/* Category filter bar */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "40px" }}>
            {allCats.map(c => (
              <button
                key={c}
                className={`btn-pill ${active === c ? "active" : ""}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Services grid */}
          <div className="services-grid">
            {shown.map(service => (
              <Link href={`/services/${service.id}`} key={service.id}>
                <div className="service-list-card">
                  <img src={service.image} alt={service.title} className="service-list-img" />
                  <div className="service-list-body">
                    <div style={{ display: "inline-block", padding: "3px 10px", background: "#f3f4f6", color: "#6b7280", borderRadius: "9999px", fontSize: "12px", fontWeight: 500, marginBottom: "10px" }}>
                      {service.category}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-list-footer">
                      <div className="category-rating">
                        <span className="category-rating-star">★</span>
                        <span style={{ fontWeight: 600, color: "#374151" }}>{service.rating}</span>
                        <span>({service.reviews.toLocaleString()})</span>
                      </div>
                      <div>
                        <span className="service-price-tag">${service.price}</span>
                        <span className="service-price-unit"> /fixed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {shown.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>No services found</h3>
                <p>Try a different category filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Emergency CTA strip ── */}
      <section style={{ background: "#fef2f2", borderTop: "1px solid #fecaca", borderBottom: "1px solid #fecaca", padding: "32px 0", marginBottom: "72px" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "52px", height: "52px", background: "#fee2e2", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", flexShrink: 0 }}>
                🚨
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "18px", marginBottom: "4px" }}>Plumbing Emergency?</div>
                <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>We offer 24/7 emergency service. Our pros can be at your door within the hour.</div>
              </div>
            </div>
            <a href="tel:+18005551234" className="btn" style={{ background: "#ef4444", color: "#fff", padding: "14px 28px", fontSize: "15px", fontWeight: 600, borderRadius: "12px", whiteSpace: "nowrap" }}>
              📞 Call Now: +1 (800) 555-1234
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
