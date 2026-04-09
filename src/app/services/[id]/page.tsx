import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import Link from "next/link";

export async function generateStaticParams() {
  return services.map(s => ({ id: s.id }));
}

export default async function ServiceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = services.find(s => s.id === id);
  if (!service) notFound();

  const related = services.filter(s => s.id !== service!.id).slice(0, 3);

  return (
    <main className="page-offset">
      {/* ── Breadcrumb ── */}
      <div style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb", padding: "14px 0" }}>
        <div className="container">
          <div className="flex items-center gap-2" style={{ fontSize: "13px", color: "#6b7280" }}>
            <Link href="/" style={{ color: "#6b7280" }}>Home</Link>
            <span>›</span>
            <Link href="/services-all" style={{ color: "#6b7280" }}>Services</Link>
            <span>›</span>
            <span style={{ color: "#111827", fontWeight: 500 }}>{service!.title}</span>
          </div>
        </div>
      </div>

      {/* ── Service Hero ── */}
      <section style={{ background: "var(--bg-subtle)", padding: "60px 0 64px" }}>
        <div className="container">
          <div className="detail-grid">
            {/* Left — info */}
            <div>
              <div className="detail-badge">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: "6px" }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {service!.category}
              </div>

              <h1 style={{ fontSize: "40px", fontWeight: 800, marginBottom: "20px", letterSpacing: "-0.5px" }}>
                {service!.title}
              </h1>

              <div className="flex items-center gap-4" style={{ marginBottom: "24px", flexWrap: "wrap" }}>
                <div className="category-rating" style={{ fontSize: "15px" }}>
                  <span className="category-rating-star" style={{ fontSize: "18px" }}>★</span>
                  <span style={{ fontWeight: 700, color: "#111827", fontSize: "16px" }}>{service!.rating}</span>
                  <span>({service!.reviews.toLocaleString()} reviews)</span>
                </div>
                <div style={{ padding: "4px 14px", background: "#dcfce7", color: "#15803d", borderRadius: "9999px", fontSize: "13px", fontWeight: 600 }}>
                  Top Rated
                </div>
                <div style={{ padding: "4px 14px", background: "#fef3c7", color: "#b45309", borderRadius: "9999px", fontSize: "13px", fontWeight: 600 }}>
                  Fast Response
                </div>
              </div>

              <p style={{ fontSize: "16px", color: "#4b5563", lineHeight: "1.75", marginBottom: "32px" }}>
                {service!.description}
              </p>

              {/* Feature checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
                {[
                  "Comprehensive inspection of the affected area",
                  "Professional grade tools and equipment used",
                  "Cleanup and disposal of waste materials",
                  "30-day service guarantee included",
                  "Background-checked & fully insured professionals",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15px" }}>
                    <div className="feature-check">✓</div>
                    {item}
                  </div>
                ))}
              </div>

              {/* Price + CTA */}
              <div className="price-card">
                <div>
                  <div className="price-label">Estimated Price</div>
                  <div className="price-amount">
                    ${service!.price} <span className="price-unit">/ fixed</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Transparent pricing, no hidden fees
                  </div>
                </div>
                <button className="btn btn-primary" style={{ padding: "16px 32px", fontSize: "16px" }}>
                  Book Expert
                </button>
              </div>
            </div>

            {/* Right — image + trust badges */}
            <div>
              <img
                src={service!.image}
                alt={service!.title}
                style={{ width: "100%", height: "480px", objectFit: "cover", borderRadius: "20px", boxShadow: "var(--shadow-lg)" }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "20px" }}>
                {[
                  { icon: "🔒", label: "Fully Insured" },
                  { icon: "✅", label: "Background Checked" },
                  { icon: "⭐", label: "Top Rated" },
                  { icon: "📅", label: "Same-day Available" },
                ].map(b => (
                  <div key={b.label} style={{
                    background: "#fff", border: "1px solid var(--border)", borderRadius: "10px",
                    padding: "14px 16px", display: "flex", alignItems: "center", gap: "10px",
                    fontSize: "14px", fontWeight: 500, boxShadow: "var(--shadow-sm)"
                  }}>
                    <span style={{ fontSize: "20px" }}>{b.icon}</span>
                    {b.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: "32px", fontSize: "28px" }}>Why choose Lorem?</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { title: "Vetted Professionals", desc: "Every plumber is background-checked, licensed, and insured. Only the top 10% of applicants make it onto our platform.", icon: "🎓" },
              { title: "Transparent Pricing", desc: "No hidden fees or surprise charges. You see an upfront estimate before booking so you always know what you're paying.", icon: "💰" },
              { title: "Satisfaction Guaranteed", desc: "If you're not 100% satisfied, we'll send another pro to fix the issue at no extra charge, within 30 days of service.", icon: "🛡️" },
            ].map(card => (
              <div key={card.title} style={{
                background: "#fff", border: "1px solid var(--border)", borderRadius: "16px",
                padding: "32px", transition: "box-shadow 0.2s"
              }}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>{card.icon}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>{card.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.7" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className="section" style={{ background: "var(--bg-subtle)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Other services you might need</h2>
            <Link href="/services-all" style={{ color: "var(--primary)", fontSize: "14px", fontWeight: 600 }}>
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {related.map(s => (
              <Link href={`/services/${s.id}`} key={s.id}>
                <div className="category-card">
                  <img src={s.image} alt={s.title} className="category-img" />
                  <div className="category-info">
                    <h3>{s.title}</h3>
                    <div className="category-rating">
                      <span className="category-rating-star">★</span>
                      <span style={{ fontWeight: 600, color: "#374151" }}>{s.rating}</span>
                      <span>({s.reviews.toLocaleString()})</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ padding: "72px 0", background: "#fff" }}>
        <div className="container">
          <div style={{
            background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
            borderRadius: "24px", padding: "56px 64px", textAlign: "center", color: "#fff"
          }}>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "12px", letterSpacing: "-0.5px" }}>
              Ready to book your {service!.title}?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", marginBottom: "32px", maxWidth: "500px", margin: "0 auto 32px" }}>
              Get matched with a top-rated pro in your area today. Fast, reliable, and guaranteed.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button className="btn btn-primary" style={{ padding: "16px 36px", fontSize: "16px" }}>
                Book Now
              </button>
              <Link href="/contact" className="btn" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", padding: "16px 28px", fontSize: "15px", borderRadius: "9999px" }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
