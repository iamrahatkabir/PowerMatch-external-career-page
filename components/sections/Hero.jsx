import { Fragment } from 'react';

export default function Hero({ v }) {
  return (
    <section id="hero" style={{ padding: "108px 24px 72px", background: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      {" "}
      <div style={{ position: "absolute", top: "60px", left: "0", right: "0", height: "560px", background: "radial-gradient(120% 100% at 50% 0%, rgba(248,233,101,0.16) 0%, transparent 60%)", pointerEvents: "none" }} />
      {" "}
      <div style={{ position: "relative", zIndex: "1", maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "56px", alignItems: "center" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "24px" }}>
          {" "}
          <h1 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: "1.04", letterSpacing: "-0.02em", color: "#1F2223" }}>
            <span className="sc-interp">{v.heroH1a}</span>
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              <span className="sc-interp">{v.heroH1b}</span>
            </span>
            <span className="sc-interp">{v.heroH1c}</span>
          </h1>
          {" "}
          <p className="pm-hero-extra" style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "18px", lineHeight: "1.55", color: "#415762", maxWidth: "520px" }}>
            <span className="sc-interp">{v.heroSub}</span>
          </p>
          {" "}
          <div className="pm-hero-extra" style={{ display: v.heroProofDisp, alignItems: "center", gap: "8px", background: "#F2F4F7", color: "#1F2223", padding: "7px 13px", borderRadius: "100px", fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" />
              <path d="M7 13l4-4 3 3 5-6" />
            </svg>
            <span className="sc-interp">{v.heroProof}</span>
          </div>
          {" "}
          <div className="pm-hero-extra" style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "4px" }}>
            {" "}
            {(v.ctaBullets || []).map((cb, _i0) => (
              <Fragment key={_i0}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#ECFDF3", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#17B26A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", color: "#415762" }}>
                    <span className="sc-interp">{cb}</span>
                  </span>
                </div>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <a className="pm-hide-mobile scp2" href="#salary" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff", color: "#1F2223", padding: "12px 24px", borderRadius: "8px", fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "500", border: "1px solid #D0D5DD", boxShadow: "0 1px 2px rgba(16,24,40,0.05)" }}>
            Se hvad du kan tjene →
          </a>
          {" "}
          <div className="pm-mobile-cta" style={{ display: "none", flexDirection: "column", gap: "12px", width: "100%", marginTop: "4px" }}>
            {" "}
            <a className="scp3" href="#ansog-form" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", background: "#F8E965", color: "#1F2223", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "600", padding: "15px 32px", borderRadius: "12px", boxShadow: "0 1px 2px rgba(16,24,40,0.05)", boxSizing: "border-box" }}>
              Søg nu
            </a>
            {" "}
            <a className="scp2" href="#salary" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", background: "#fff", color: "#1F2223", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "500", padding: "15px 32px", border: "1px solid #D0D5DD", borderRadius: "12px", boxShadow: "0 1px 2px rgba(16,24,40,0.05)", boxSizing: "border-box" }}>
              Beregn din løn →
            </a>
            {" "}
          </div>
          <div className="pm-hero-rating" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
            {" "}
            <span style={{ display: "flex", gap: "2px" }}>
              {" "}
              {(v.bigStars || []).map((s, _i1) => (
                <Fragment key={_i1}>
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
                  </svg>
                </Fragment>
              ))}
              {" "}
            </span>
            <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "500", color: "#1F2223" }}>
              {"Vurderet "}
              <strong style={{ fontWeight: "700" }}>
                4,7
              </strong>
              {" på trustpilot"}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="pm-hero-form" style={{ background: "#fff", borderRadius: "18px", boxShadow: "inset 0 0 0 1px #EAECF0, 0 24px 60px rgba(16,24,40,0.10)", padding: "32px" }}>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "4px" }}>
            Søg nu
          </h2>
          {" "}
          <p style={{ fontSize: "14px", color: "#667085", marginBottom: "20px" }}>
            Udfyld formularen, så vender vi hurtigt tilbage.
          </p>
          {" "}
          <form onSubmit={v.onSubmit}>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / -1" }}>
                <label htmlFor="h-fullName" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                  {"Fulde navn "}
                  <span style={{ color: "#F04438" }}>
                    *
                  </span>
                </label>
                <input className="scp4" type="text" id="h-fullName" name="fullName" placeholder="F.eks. Anders Jensen" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="h-email" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                  {"Email "}
                  <span style={{ color: "#F04438" }}>
                    *
                  </span>
                </label>
                <input className="scp4" type="email" id="h-email" name="email" placeholder="anders@example.dk" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="h-phone" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                  {"Telefonnummer "}
                  <span style={{ color: "#F04438" }}>
                    *
                  </span>
                </label>
                <input className="scp4" type="tel" inputMode="tel" id="h-phone" name="phone" placeholder="+45 12 34 56 78" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="h-age" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                  {"Alder "}
                  <span style={{ color: "#F04438" }}>
                    *
                  </span>
                </label>
                <input className="scp4" type="number" inputMode="numeric" pattern="[0-9]*" id="h-age" name="age" placeholder="28" min="16" max="99" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="h-salesExperience" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                  {"Erfaring med salg "}
                  <span style={{ color: "#F04438" }}>
                    *
                  </span>
                </label>
                <input className="scp4" type="number" inputMode="numeric" pattern="[0-9]*" id="h-salesExperience" name="salesExperience" placeholder="3 år" min="0" max="50" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
              </div>
              {" "}
              {v.showResume ? (
                <>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / -1" }}>
                    <label htmlFor="h-resume" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                      {"CV / Resumé "}
                      <span style={{ color: "#F04438" }}>
                        *
                      </span>
                    </label>
                    <div className="pm-drop">
                      <input className="pm-drop-input" type="file" id="h-resume" name="resume" accept=".pdf,.doc,.docx" />
                      <svg className="pm-drop-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                        <polyline points="16 16 12 12 8 16" />
                        <line x1="12" y1="12" x2="12" y2="21" />
                      </svg>
                      <span className="pm-drop-txt" />
                    </div>
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.noCV ? (
                <>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / -1" }}>
                    <label htmlFor="h-linkedin" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                      {"LinkedIn profil "}
                      <span style={{ color: "#F04438" }}>
                        *
                      </span>
                    </label>
                    <input className="scp4" type="text" inputMode="url" id="h-linkedin" name="linkedin" placeholder="linkedin.com/in/dit-navn" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "10px 13px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              <label style={{ display: "flex", alignItems: "center", gap: "9px", gridColumn: "1 / -1", fontSize: "13px", color: "#415762", cursor: "pointer", userSelect: "none" }}>
                <input type="checkbox" checked={v.noCV} onChange={v.toggleNoCV} style={{ width: "17px", height: "17px", accentColor: "#1F2223", cursor: "pointer" }} />
                Jeg har ikke et CV — brug min LinkedIn profil i stedet
              </label>
              {" "}
            </div>
            {" "}
            <div style={{ marginTop: "18px" }}>
              <button className="scp3" type="submit" disabled={v.submitting} aria-busy={v.submitting} style={{ width: "100%", fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "600", background: "#F8E965", color: "#1F2223", border: "none", padding: "13px 40px", borderRadius: "8px", cursor: "pointer" }}>
                {v.submitting
                  ? <span className="pm-btn-spinner" role="status" aria-label="Sender din ansøgning" />
                  : <span className="sc-interp">{v.submitLabel}</span>}
              </button>
            </div>
            {" "}
            <div role="alert" style={{ marginTop: "10px", fontSize: "13px", fontWeight: "500", textAlign: "center", color: v.statusColor }}>
              <span className="sc-interp">{v.formStatus}</span>
            </div>
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
