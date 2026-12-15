export default function Product({ v }) {
  return (
    <section id="product" style={{ order: v.ord.product, display: v.disp.product, padding: "88px 24px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Hvad du sælger
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Et produkt folk "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              faktisk vil have
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            Når du sælger PowerMatch, sælger du en løsning der sparer virksomheder tid og penge — og som kandidater elsker.
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ borderRadius: "20px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0" }}>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #EAECF0" }}>
            {" "}
            <div style={{ padding: "36px", borderRight: "1px solid #EAECF0", position: "relative", overflow: "hidden", minHeight: "440px" }}>
              {" "}
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FEFCE9", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                {" "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
                {" "}
              </div>
              {" "}
              <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "20px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "10px" }}>
                Rangerede kandidat-matches
              </h3>
              {" "}
              <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475467", maxWidth: "90%" }}>
                Hver virksomhed får en kort liste af kvalificerede kandidater, scoret på hvor godt de passer — fagligt og kulturelt.
              </p>
              {" "}
              <div style={{ position: "absolute", left: "36px", right: "-48px", bottom: "-24px", top: "210px", borderRadius: "12px 0 0 0", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0, 0 16px 40px rgba(16,24,40,0.12)" }}>
                {" "}
                <img src="/landing/assets/platform-profile.svg" alt="Candidate profile in the PowerMatch platform" loading="lazy" style={{ width: "100%", display: "block" }} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "36px", position: "relative", overflow: "hidden", minHeight: "440px" }}>
              {" "}
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FEFCE9", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                {" "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
                {" "}
              </div>
              {" "}
              <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "20px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "10px" }}>
                Alt ét sted
              </h3>
              {" "}
              <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475467", maxWidth: "90%" }}>
                Kandidater, samtaler, kontrakter og timesedler — hele ansættelsesflowet bor i ét dashboard.
              </p>
              {" "}
              <div style={{ position: "absolute", left: "36px", right: "-48px", bottom: "-24px", top: "210px", borderRadius: "12px 0 0 0", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0, 0 16px 40px rgba(16,24,40,0.12)" }}>
                {" "}
                <img src="/landing/assets/platform-todo.svg" alt="PowerMatch dashboard" loading="lazy" style={{ width: "100%", display: "block" }} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {" "}
            <div style={{ padding: "36px", borderRight: "1px solid #EAECF0", position: "relative", overflow: "hidden", minHeight: "440px" }}>
              {" "}
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FEFCE9", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                {" "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                {" "}
              </div>
              {" "}
              <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "20px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "10px" }}>
                Søgning der finder matchet
              </h3>
              {" "}
              <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475467", maxWidth: "90%" }}>
                Vælg et fag og en radius — platformen finder straks kvalificerede, rangerede kandidater.
              </p>
              {" "}
              <div style={{ position: "absolute", left: "36px", right: "-48px", bottom: "-24px", top: "210px", borderRadius: "12px 0 0 0", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0, 0 16px 40px rgba(16,24,40,0.12)" }}>
                {" "}
                <img src="/landing/assets/platform-1.svg" alt="PowerMatch search and matches" loading="lazy" style={{ width: "100%", display: "block" }} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "36px", position: "relative", overflow: "hidden", minHeight: "440px" }}>
              {" "}
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FEFCE9", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                {" "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                {" "}
              </div>
              {" "}
              <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "20px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "10px" }}>
                Håndteret fra start til slut
              </h3>
              {" "}
              <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475467", maxWidth: "90%" }}>
                Beskeder, opfølgninger, kontrakter og løn kører alt sammen i platformen — intet falder mellem to stole.
              </p>
              {" "}
              <div style={{ position: "absolute", left: "36px", right: "-48px", bottom: "-24px", top: "210px", borderRadius: "12px 0 0 0", overflow: "hidden", boxShadow: "inset 0 0 0 1px #EAECF0, 0 16px 40px rgba(16,24,40,0.12)" }}>
                {" "}
                <img src="/landing/assets/platform-wrapup.svg" alt="PowerMatch messaging and wrap-up" loading="lazy" style={{ width: "100%", display: "block" }} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
      </div>
    </section>
  );
}
