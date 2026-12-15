import { Fragment } from 'react';

export default function Team({ v }) {
  return (
    <section id="team" style={{ order: v.ord.team, display: v.disp.team, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Mød holdet
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Dine kommende "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              kollegaer
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            Vi er 20+ kollegaer — med direkte adgang til alle i virksomheden. Tryk på et ansigt for at se hvem det er.
          </p>
          {" "}
        </div>
        {" "}
        <div className="pm-face-wall">
          {" "}
          {(v.faces || []).map((f, _i0) => (
            <Fragment key={_i0}>
              {" "}
              <button className={f.cls} type="button" onClick={f.tap} aria-label={`${f.name} — ${f.role}`}>
                {" "}
                <img className="pm-face-img" src={f.img} alt={f.name} loading="lazy" />
                {" "}
                <span className="pm-face-cap">
                  <strong>
                    <span className="sc-interp">{f.name}</span>
                  </strong>
                  <span className="pm-face-role">
                    <span className="sc-interp">{f.role}</span>
                  </span>
                </span>
                {" "}
              </button>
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
