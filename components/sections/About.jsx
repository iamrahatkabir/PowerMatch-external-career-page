export default function About({ v }) {
  return (
    <section id="about" style={{ order: v.ord.about, display: v.disp.about, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", flexWrap: "wrap", marginBottom: "40px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "640px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
              Om os
            </span>
            {" "}
            <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
              {"Hvad er "}
              <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
                PowerMatch
              </span>
              ?
            </h2>
            {" "}
            <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
              Vi forbinder virksomheder og kandidater i byggebranchen — hurtigt, simpelt og uden alt det bøvl.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "20px", alignItems: "stretch" }}>
          {" "}
          <div style={{ display: "grid", gridTemplateRows: "1.15fr 1fr", gap: "20px" }}>
            {" "}
            <div style={{ position: "relative", overflow: "hidden", background: "#F2F4F7", borderRadius: "20px", padding: "32px" }}>
              {" "}
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F8E965", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                {" "}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="13" y2="17" />
                </svg>
                {" "}
              </div>
              {" "}
              <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "12px", maxWidth: "60%" }}>
                Bygget til rekruttering i byggeriet
              </h3>
              {" "}
              <p style={{ fontSize: "15px", lineHeight: "1.7", color: "#475467", maxWidth: "60%" }}>
                En platform lavet specifikt til håndværksfagene. Vi bruger data og AI til at matche de rigtige kandidater med de rigtige virksomheder — uden mellemled, uden ventetid og uden papirnusseri.
              </p>
              {" "}
              <svg viewBox="0 0 260 200" style={{ position: "absolute", right: "-20px", bottom: "-20px", width: "260px", height: "auto", opacity: "0.9" }} fill="none">
                <rect x="40" y="30" width="200" height="150" rx="12" fill="#fff" transform="rotate(6 140 105)" />
                <rect x="64" y="62" width="150" height="9" rx="4.5" fill="#EAECF0" transform="rotate(6 140 105)" />
                <rect x="60" y="86" width="120" height="9" rx="4.5" fill="#EAECF0" transform="rotate(6 140 105)" />
                <rect x="56" y="110" width="140" height="9" rx="4.5" fill="#EAECF0" transform="rotate(6 140 105)" />
                <rect x="52" y="134" width="90" height="9" rx="4.5" fill="#F8E965" transform="rotate(6 140 105)" />
              </svg>
              {" "}
            </div>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {" "}
              <div style={{ background: "#fff", borderRadius: "20px", padding: "28px", boxShadow: "inset 0 0 0 1px #EAECF0" }}>
                {" "}
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#FEF3F2", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  {" "}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B54708" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  {" "}
                </div>
                {" "}
                <h4 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "18px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
                  Match på minutter
                </h4>
                {" "}
                <p style={{ fontSize: "14px", lineHeight: "1.65", color: "#475467" }}>
                  Systemet gør det tunge arbejde, så virksomheder får kvalificerede kandidater leveret — uden at løfte en finger.
                </p>
                {" "}
              </div>
              {" "}
              <div style={{ background: "#fff", borderRadius: "20px", padding: "28px", boxShadow: "inset 0 0 0 1px #EAECF0" }}>
                {" "}
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#FEF3F2", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  {" "}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B54708" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                  {" "}
                </div>
                {" "}
                <h4 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "18px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
                  Et produkt folk elsker
                </h4>
                {" "}
                <p style={{ fontSize: "14px", lineHeight: "1.65", color: "#475467" }}>
                  Hurtigere ansættelser, gladere virksomheder og håndværkere der lander det rigtige job. Det gør det nemt at sælge.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ background: "#1F2223", borderRadius: "20px", padding: "32px", color: "#fff", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {" "}
            <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "180px", height: "180px", background: "#F8E965", borderRadius: "50%", opacity: "0.12" }} />
            {" "}
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", position: "relative" }}>
              {" "}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8E965" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="20" x2="12" y2="10" />
                <line x1="18" y1="20" x2="18" y2="4" />
                <line x1="6" y1="20" x2="6" y2="16" />
              </svg>
              {" "}
            </div>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.01em", marginBottom: "12px", position: "relative" }}>
              En raket der allerede flyver
            </h3>
            {" "}
            <p style={{ fontSize: "15px", lineHeight: "1.7", color: "rgba(255,255,255,0.72)", position: "relative" }}>
              Fra ingenting til 100 millioner kroner i omsætning på bare 2 år. Vi vokser hurtigt — og vi har brug for dygtige sælgere der vil vokse med os.
            </p>
            {" "}
            <div style={{ flex: "1" }} />
            {" "}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: "28px", paddingTop: "20px", display: "flex", gap: "40px", position: "relative" }}>
              {" "}
              <div>
                <div style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "26px", color: "#F8E965" }}>
                  100M+
                </div>
                <div style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  Omsætning (DKK)
                </div>
              </div>
              {" "}
              <div>
                <div style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "26px", color: "#F8E965" }}>
                  1000+
                </div>
                <div style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  Matches
                </div>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
