import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="page-offset">
      {/* ── Page Hero ── */}
      <div className="page-hero">
        <div className="container">
          <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>
            Our Story
          </p>
          <h1>About Lorem</h1>
          <p>We&apos;re on a mission to make professional plumbing services accessible, affordable, and stress-free for every homeowner.</p>
        </div>
      </div>

      {/* ── Mission Section ── */}
      <section className="section">
        <div className="container">
          <div className="detail-grid" style={{ alignItems: "center" }}>
            <div>
              <p style={{ color: "var(--primary)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px" }}>
                Who We Are
              </p>
              <h2 style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "20px" }}>
                Connecting homeowners with trusted plumbing experts since 2018
              </h2>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: "1.75", marginBottom: "20px" }}>
                Lorem was founded with a simple belief: finding a great plumber shouldn&apos;t be stressful. We built a platform that vets every professional, guarantees every job, and makes the booking experience fast and transparent.
              </p>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: "1.75", marginBottom: "32px" }}>
                Today we operate in 200+ cities, with a network of over 50,000 licensed professionals handling everything from leaky faucets to full bathroom renovations.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  { num: "50K+", label: "Verified Pros" },
                  { num: "200+", label: "Cities" },
                  { num: "1M+",  label: "Jobs Completed" },
                  { num: "4.8★", label: "Avg. Rating" },
                ].map(s => (
                  <div key={s.label} style={{ background: "var(--bg-subtle)", border: "1px solid var(--border)", borderRadius: "14px", padding: "24px", textAlign: "center" }}>
                    <div style={{ fontSize: "28px", fontWeight: 800, color: "var(--primary)", letterSpacing: "-1px" }}>{s.num}</div>
                    <div style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="/images/hero_plumber_1775739192163.png"
                alt="Lorem plumber at work"
                style={{ width: "100%", height: "520px", objectFit: "cover", borderRadius: "20px", boxShadow: "var(--shadow-lg)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section" style={{ background: "var(--bg-subtle)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}>Our Core Values</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "10px", fontSize: "16px" }}>The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              { icon: "🔒", color: "#dcfce7", title: "Trust & Safety", desc: "Every professional is background-checked, licensed, and insured. We never compromise on the safety of our customers or the pros on our platform." },
              { icon: "💎", color: "#dbeafe", title: "Quality First", desc: "We maintain rigorous quality standards. Only the top 10% of applicants are approved, and pros with below-standard reviews are removed from the platform." },
              { icon: "🤝", color: "#fef3c7", title: "Transparency", desc: "No hidden fees, no surprise charges. Upfront pricing and clear communication throughout every job — that's the Lorem promise." },
              { icon: "⚡", color: "#fce7f3", title: "Speed & Reliability", desc: "We know plumbing problems can't wait. Our platform matches you with a pro typically within 2 hours, and emergency services within 60 minutes." },
              { icon: "🌱", color: "#d1fae5", title: "Sustainability", desc: "We encourage our pros to use eco-friendly products and methods, and we offset 100% of our platform's carbon footprint." },
              { icon: "❤️", color: "#fee2e2", title: "Customer-first", desc: "Our 30-day satisfaction guarantee and 24/7 support team mean you're never left alone with a problem. We stand behind every job." },
            ].map(v => (
              <div key={v.title} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "16px", padding: "28px" }}>
                <div style={{ width: "52px", height: "52px", background: v.color, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", marginBottom: "16px" }}>
                  {v.icon}
                </div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>{v.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.7" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}>Meet the Leadership Team</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "10px" }}>The people building the future of home services.</p>
          </div>
          <div className="team-grid">
            {[
              { name: "Marcus Rivera", role: "CEO & Co-founder", bg: "#1f2937", initials: "MR" },
              { name: "Priya Anand",   role: "CTO & Co-founder", bg: "#374151", initials: "PA" },
              { name: "James O'Brien", role: "Head of Operations", bg: "#4b5563", initials: "JO" },
              { name: "Lena Fischer",  role: "Head of Marketing",  bg: "#6b7280", initials: "LF" },
              { name: "Derek Nguyen",  role: "Head of Pro Success", bg: "#374151", initials: "DN" },
              { name: "Sofia Morales", role: "Head of Customer Experience", bg: "#1f2937", initials: "SM" },
            ].map(member => (
              <div className="team-card" key={member.name}>
                <div style={{ width: "100%", height: "220px", background: `linear-gradient(135deg, ${member.bg}, #111827)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "90px", height: "90px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "3px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "30px", fontWeight: 800, color: "#fff" }}>
                    {member.initials}
                  </div>
                </div>
                <div className="team-info">
                  <div className="team-name">{member.name}</div>
                  <div className="team-role">{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="container">
          <div style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)", borderRadius: "24px", padding: "60px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "32px", flexWrap: "wrap" }}>
            <div>
              <h2 style={{ fontSize: "32px", fontWeight: 800, color: "#fff", marginBottom: "10px", letterSpacing: "-0.5px" }}>
                Ready to get started?
              </h2>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px" }}>
                Book a top-rated plumber in your area in minutes.
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <Link href="/" className="btn" style={{ background: "#fff", color: "#111827", padding: "15px 32px", fontSize: "15px", fontWeight: 700 }}>
                Browse Services
              </Link>
              <Link href="/contact" className="btn" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 28px", fontSize: "15px", border: "1.5px solid rgba(255,255,255,0.35)", borderRadius: "9999px" }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
