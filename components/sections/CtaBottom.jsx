import { Fragment } from 'react';

export default function CtaBottom({ v }) {
  return (
    <section id="cta-bottom" style={{ order: v.ord.cta, display: v.disp.cta, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "inset 0 0 0 1px #EAECF0, 0 24px 60px rgba(16,24,40,0.08)", overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
          {" "}
          <div style={{ background: "#1F2223", padding: "52px 44px", color: "#fff", position: "relative", overflow: "hidden" }}>
            {" "}
            <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "220px", height: "220px", background: "#F8E965", borderRadius: "50%", opacity: "0.12" }} />
            {" "}
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(248,233,101,0.14)", color: "#F8E965", fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "500", padding: "6px 14px", borderRadius: "100px", marginBottom: "24px", position: "relative" }}>
              Søg / hør mere
            </span>
            {" "}
            <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: "1.1", letterSpacing: "-0.02em", marginBottom: "16px", position: "relative" }}>
              Bliv en del af fremtidens rekruttering
            </h2>
            {" "}
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "rgba(255,255,255,0.72)", marginBottom: "30px", maxWidth: "420px", position: "relative" }}>
              Vi ændrer byggebranchen for altid — fra 0 til 100 mio. kr. på 2 år. Kom og voks med os.
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "30px", position: "relative" }}>
              {" "}
              {(v.ctaBullets || []).map((cb, _i0) => (
                <Fragment key={_i0}>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(248,233,101,0.16)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F8E965" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "15px", color: "rgba(255,255,255,0.9)" }}>
                      <span className="sc-interp">{cb}</span>
                    </span>
                  </div>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", position: "relative" }}>
              {" "}
              <div style={{ display: "flex" }}>
                {" "}
                <img src="/landing/assets/c05e6c16.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "2px solid #1F2223", objectFit: "cover" }} />
                {" "}
                <img src="/landing/assets/4706ce10.png" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "2px solid #1F2223", objectFit: "cover", marginLeft: "-12px" }} />
                {" "}
                <img src="/landing/assets/7bfd4bba.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "2px solid #1F2223", objectFit: "cover", marginLeft: "-12px" }} />
                {" "}
                <img src="/landing/assets/ca54e28e.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "2px solid #1F2223", objectFit: "cover", marginLeft: "-12px" }} />
                {" "}
              </div>
              {" "}
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>
                Bliv en del af 20+ kollegaer i København
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div id="ansog-form" style={{ padding: "44px 40px", scrollMarginTop: "80px" }}>
            {" "}
            <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "4px" }}>
              Send din ansøgning
            </h3>
            {" "}
            <p style={{ fontSize: "14px", color: "#667085", marginBottom: "22px" }}>
              Udfyld formularen, så vender vi hurtigt tilbage.
            </p>
            {" "}
            <form onSubmit={v.onSubmit}>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / -1" }}>
                  <label htmlFor="fullName" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                    {"Fulde navn "}
                    <span style={{ color: "#F04438" }}>
                      *
                    </span>
                  </label>
                  <input className="scp4" type="text" id="fullName" name="fullName" placeholder="F.eks. Anders Jensen" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                </div>
                {" "}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="email" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                    {"Email "}
                    <span style={{ color: "#F04438" }}>
                      *
                    </span>
                  </label>
                  <input className="scp4" type="email" id="email" name="email" placeholder="anders@example.dk" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                </div>
                {" "}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="phone" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                    {"Telefonnummer "}
                    <span style={{ color: "#F04438" }}>
                      *
                    </span>
                  </label>
                  <input className="scp4" type="tel" inputMode="tel" id="phone" name="phone" placeholder="+45 12 34 56 78" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                </div>
                {" "}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="age" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                    {"Alder "}
                    <span style={{ color: "#F04438" }}>
                      *
                    </span>
                  </label>
                  <input className="scp4" type="number" inputMode="numeric" pattern="[0-9]*" id="age" name="age" placeholder="28" min="16" max="99" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                </div>
                {" "}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="salesExperience" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                    {"Års erfaring med salg "}
                    <span style={{ color: "#F04438" }}>
                      *
                    </span>
                  </label>
                  <input className="scp4" type="number" inputMode="numeric" pattern="[0-9]*" id="salesExperience" name="salesExperience" placeholder="3" min="0" max="50" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
                </div>
                {" "}
                {v.showResume ? (
                  <>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / -1" }}>
                      <label htmlFor="resume" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                        {"CV / Resumé "}
                        <span style={{ color: "#F04438" }}>
                          *
                        </span>
                      </label>
                      <div className="pm-drop">
                        <input className="pm-drop-input" type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" />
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
                      <label htmlFor="linkedin" style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", color: "#1F2223", marginBottom: "5px" }}>
                        {"LinkedIn profil "}
                        <span style={{ color: "#F04438" }}>
                          *
                        </span>
                      </label>
                      <input className="scp4" type="text" inputMode="url" id="linkedin" name="linkedin" placeholder="linkedin.com/in/dit-navn" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", padding: "11px 14px", border: "1px solid #D0D5DD", borderRadius: "8px", outline: "none", color: "#1F2223", background: "#fff" }} />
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
              <div style={{ marginTop: "20px" }}>
                <button className="scp3" type="submit" disabled={v.submitting} aria-busy={v.submitting} style={{ width: "100%", fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "600", background: "#F8E965", color: "#1F2223", border: "none", padding: "14px 40px", borderRadius: "8px", cursor: "pointer" }}>
                  {v.submitting
                  ? <span className="pm-btn-spinner" role="status" aria-label="Sender din ansøgning" />
                  : <span className="sc-interp">{v.submitLabel}</span>}
                </button>
              </div>
              {" "}
              <div role="alert" style={{ marginTop: "12px", fontSize: "13px", fontWeight: "500", textAlign: "center", color: v.statusColor }}>
                <span className="sc-interp">{v.formStatus}</span>
              </div>
              {" "}
            </form>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
