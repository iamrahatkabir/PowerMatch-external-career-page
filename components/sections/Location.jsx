export default function Location({ v }) {
  return (
    <section id="location" style={{ order: v.ord.location, display: v.disp.location, padding: "88px 24px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Lokation
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Find os på "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              Bredgade
            </span>
          </h2>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "40px", alignItems: "center" }}>
          {" "}
          <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0", height: "380px" }}>
            {" "}
            <iframe title="PowerMatch — Bredgade 33C, København" src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d12902.134816851802!2d12.589054988888167!3d55.6820968615837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sdk!4v1788938848369!5m2!1sen!2sdk" style={{ width: "100%", height: "100%", border: "0", display: "block" }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
            {" "}
            <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -100%)", pointerEvents: "none", zIndex: "2" }}>
              {" "}
              <svg width="34" height="48" viewBox="0 0 86.96 122.88" fill="none" style={{ filter: "drop-shadow(0 4px 6px rgba(16,24,40,0.28))" }}>
                <path fill="#EA4335" d="M27.81,96.57c4.42,7.04,9.2,15.57,13.92,23.86c1.75,3.06,3.33,3.52,5.43-0.11c4.56-7.91,9.04-16.1,13.76-23.74c14.33-23.19,37.78-45.8,19.13-77.01C63.49-8.14,18.45-5.18,4.98,20.62C-10.46,50.19,13.65,74.03,27.81,96.57L27.81,96.57z" />
                <path fill="#A60D0D" d="M43.46,25.59c9.31,0,16.86,7.55,16.86,16.86s-7.55,16.86-16.86,16.86c-9.31,0-16.86-7.55-16.86-16.86S34.15,25.59,43.46,25.59L43.46,25.59z" />
              </svg>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "26px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "16px" }}>
              Bredgade 33C
            </h3>
            {" "}
            <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#475467", marginBottom: "24px", maxWidth: "460px" }}>
              Vi holder til midt i København K på Bredgade 33C — lige ved Kongens Nytorv. Et uformelt kontor med kort vej til alt.
            </p>
            {" "}
            <div style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600", color: "#1F2223", marginBottom: "6px" }}>
              Adresse
            </div>
            {" "}
            <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#475467", marginBottom: "28px" }}>
              Bredgade 33C
              <br />
              1260 København K
            </p>
            {" "}
            <a className="scpc" href="https://www.google.com/maps/dir/?api=1&destination=Bredgade+33C,+1260+K%C3%B8benhavn" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#1F2223", color: "#fff", padding: "12px 24px", borderRadius: "8px", fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "500", boxShadow: "0 1px 2px rgba(16,24,40,0.08)" }}>
              {"Få rutevejledning "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
