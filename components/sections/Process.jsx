export default function Process({ v }) {
  return (
    <section id="process" style={{ order: v.ord.process, display: v.disp.process, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 56px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Salgsprocessen
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Så simpel er "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              processen
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            Tre enkle trin. Ingen komplekse pipelines, ingen uendelige opfølgninger — platformen gør arbejdet.
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", textAlign: "center" }}>
            {" "}
            <div style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0", marginBottom: "24px" }}>
              {" "}
              <img src="/landing/assets/process-1.svg" alt="Opret en gratis søgning" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
              {" "}
            </div>
            {" "}
            <div style={{ width: "40px", height: "40px", background: "#F8E965", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "24px auto 18px", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "700", color: "#1F2223" }}>
              1
            </div>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "19px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
              Opret en gratis søgning
            </h3>
            {" "}
            <p style={{ fontSize: "15px", lineHeight: "1.7", maxWidth: "300px", margin: "0 auto" }}>
              Virksomheden opretter en søgning på platformen. Det tager 2 minutter og er helt gratis.
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", textAlign: "center" }}>
            {" "}
            <div style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0", marginBottom: "24px" }}>
              {" "}
              <img src="/landing/assets/process-2.svg" alt="Systemet finder matchet" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
              {" "}
            </div>
            {" "}
            <div style={{ width: "40px", height: "40px", background: "#F8E965", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "24px auto 18px", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "700", color: "#1F2223" }}>
              2
            </div>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "19px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
              Systemet finder matchet
            </h3>
            {" "}
            <p style={{ fontSize: "15px", lineHeight: "1.7", maxWidth: "300px", margin: "0 auto" }}>
              Vores AI matcher virksomheden med relevante kandidater baseret på kompetencer, erfaring og geografi.
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", textAlign: "center" }}>
            {" "}
            <div style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0", marginBottom: "24px" }}>
              {" "}
              <img src="/landing/assets/process-3.svg" alt="Vi fikser det administrative" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
              {" "}
            </div>
            {" "}
            <div style={{ width: "40px", height: "40px", background: "#F8E965", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "24px auto 18px", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "700", color: "#1F2223" }}>
              3
            </div>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "19px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
              Vi fikser det administrative
            </h3>
            {" "}
            <p style={{ fontSize: "15px", lineHeight: "1.7", maxWidth: "300px", margin: "0 auto" }}>
              Når der er et match, håndterer platformen det administrative. Virksomheden får kandidaten, og alle er glade.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
