import { Fragment } from 'react';

export default function Reviews({ v }) {
  return (
    <section id="reviews" style={{ order: v.ord.reviews, display: v.disp.reviews, padding: "88px 24px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Trustpilot
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Folk elsker det vi "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              laver
            </span>
          </h2>
          {" "}
          <a className="scp1" href={v.trustpilotUrl} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
            {" "}
            <span style={{ display: "flex", gap: "2px" }}>
              {(v.bigStars || []).map((s, _i0) => (
                <Fragment key={_i0}>
                  <svg width="22" height="22" viewBox="0 0 24 24">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
                  </svg>
                </Fragment>
              ))}
            </span>
            {" "}
            <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", color: "#1F2223" }}>
              <strong style={{ fontWeight: "700" }}>
                4,7
              </strong>
              {" · 495 anmeldelser"}
            </span>
            {" "}
          </a>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {" "}
          {(v.reviews || []).map((r, _i1) => (
            <Fragment key={_i1}>
              {" "}
              <a className="scp8" href={v.trustpilotUrl} target="_blank" rel="noopener" style={{ display: "block", background: "#F9FAFB", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #EAECF0", padding: "28px" }}>
                {" "}
                <div style={{ display: "flex", gap: "2px", marginBottom: "14px" }}>
                  {(v.bigStars || []).map((s, _i2) => (
                    <Fragment key={_i2}>
                      <svg width="18" height="18" viewBox="0 0 24 24">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
                      </svg>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <div style={{ fontSize: "15px", lineHeight: "1.7", color: "#1F2223" }}>
                  <span className="sc-interp">{r.text}</span>
                </div>
                {" "}
                <div style={{ marginTop: "16px", fontSize: "14px", fontWeight: "600", color: "#667085" }}>
                  <span className="sc-interp">{r.author}</span>
                </div>
                {" "}
              </a>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}
