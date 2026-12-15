export default function Loenseddel({ v }) {
  return (
    <section id="loenseddel" style={{ order: v.ord.loenseddel, display: v.disp.loenseddel, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Lønsedler
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Se hvad holdet "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              faktisk tjener
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            Rigtige lønsedler fra vores sælgere — ingen tal grebet ud af den blå luft.
          </p>
          {" "}
        </div>
        {" "}
        <div className="pm-payslips" style={{ maxWidth: "1120px", margin: "0 auto", padding: "30px 0 12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {" "}
          <a className="pm-payslip scp9" href="/landing/assets/payslip-2.jpg" target="_blank" rel="noopener" aria-label="Åbn lønseddel" style={{ display: "block", width: "30%", marginRight: "-3%", position: "relative", zIndex: "1", transform: "rotate(-8deg)", transformOrigin: "bottom center", transition: "transform 0.25s ease" }}>
            {" "}
            <img src="/landing/assets/payslip-2.jpg" alt="Lønseddel" loading="lazy" style={{ width: "100%", aspectRatio: "1 / 1.414", objectFit: "cover", borderRadius: "12px", boxShadow: "0 18px 40px rgba(16,24,40,0.18)", display: "block", background: "#fff" }} />
            {" "}
          </a>
          {" "}
          <a className="pm-payslip pm-payslip-center scpa" href="/landing/assets/payslip-1.jpg" target="_blank" rel="noopener" aria-label="Åbn lønseddel" style={{ display: "block", width: "44%", position: "relative", zIndex: "3", transition: "transform 0.25s ease" }}>
            {" "}
            <img src="/landing/assets/payslip-1.jpg" alt="Lønseddel" loading="lazy" style={{ width: "100%", aspectRatio: "1 / 1.414", objectFit: "cover", borderRadius: "14px", boxShadow: "0 34px 70px rgba(16,24,40,0.26)", display: "block", background: "#fff" }} />
            {" "}
          </a>
          {" "}
          <a className="pm-payslip scpb" href="/landing/assets/payslip-3.jpg" target="_blank" rel="noopener" aria-label="Åbn lønseddel" style={{ display: "block", width: "30%", marginLeft: "-3%", position: "relative", zIndex: "1", transform: "rotate(8deg)", transformOrigin: "bottom center", transition: "transform 0.25s ease" }}>
            {" "}
            <img src="/landing/assets/payslip-3.jpg" alt="Lønseddel" loading="lazy" style={{ width: "100%", aspectRatio: "1 / 1.414", objectFit: "cover", borderRadius: "12px", boxShadow: "0 18px 40px rgba(16,24,40,0.18)", display: "block", background: "#fff" }} />
            {" "}
          </a>
          {" "}
        </div>
        {" "}
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          {" "}
          <a className="scp3" href="#ansog-form" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "#F8E965", color: "#1F2223", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "600", padding: "15px 40px", borderRadius: "12px", boxShadow: "0 1px 2px rgba(16,24,40,0.05)" }}>
            Søg nu
          </a>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
