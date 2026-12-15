import { Fragment } from 'react';

export default function RemoteIntro({ v }) {
  return (
    <section id="remote-intro" style={{ order: "0", display: v.disp.remoteintro, padding: "88px 24px", background: "#FFFFFF", borderBottom: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Remote
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            <span className="sc-interp">{v.remoteHeading}</span>
          </h2>
          {" "}
        </div>
        {" "}
        <div style={{ maxWidth: "620px", margin: "0 auto 44px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {" "}
          {(v.taskList || []).map((t, _i0) => (
            <Fragment key={_i0}>
              {" "}
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                {" "}
                <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#F8E965", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: "0", marginTop: "1px" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {" "}
                <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", lineHeight: "1.5", color: "#1F2223" }}>
                  <span className="sc-interp">{t.text}</span>
                </span>
                {" "}
              </div>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "44px" }}>
          {" "}
          {(v.cultureList || []).map((c, _i1) => (
            <Fragment key={_i1}>
              {" "}
              <div style={{ background: "#F9FAFB", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #EAECF0", padding: "22px" }}>
                {" "}
                <h4 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "16px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "6px" }}>
                  <span className="sc-interp">{c.title}</span>
                </h4>
                {" "}
                <p style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "14px", lineHeight: "1.6", color: "#475467" }}>
                  <span className="sc-interp">{c.body}</span>
                </p>
                {" "}
              </div>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <div style={{ position: "relative", overflow: "hidden", background: "#1F2223", color: "#fff", borderRadius: "20px", padding: "34px", textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
          {" "}
          <div style={{ position: "absolute", top: "-50px", right: "-40px", width: "160px", height: "160px", background: "#F8E965", borderRadius: "50%", opacity: "0.1" }} />
          {" "}
          <h3 style={{ position: "relative", fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "20px", letterSpacing: "-0.01em", marginBottom: "10px" }}>
            Karrieremuligheder
          </h3>
          {" "}
          <p style={{ position: "relative", fontFamily: "var(--font-inter), sans-serif", fontSize: "16px", lineHeight: "1.65", color: "rgba(255,255,255,0.82)", maxWidth: "560px", margin: "0 auto" }}>
            <span className="sc-interp">{v.careerText}</span>
          </p>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
