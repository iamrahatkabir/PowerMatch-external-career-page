import { Fragment } from 'react';

export default function Stats({ v }) {
  return (
    <section id="stats" style={{ order: v.ord.stats, display: v.disp.stats, padding: "56px 24px 72px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
        {" "}
        {(v.stats || []).map((st, _i0) => (
          <Fragment key={_i0}>
            {" "}
            <div style={{ textAlign: "center" }}>
              {" "}
              <div style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "40px", letterSpacing: "-0.02em", color: "#1F2223" }}>
                <span className="sc-interp">{st.value}</span>
              </div>
              {" "}
              <div style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", color: "#667085", marginTop: "4px" }}>
                <span className="sc-interp">{st.label}</span>
              </div>
              {" "}
            </div>
            {" "}
          </Fragment>
        ))}
        {" "}
      </div>
    </section>
  );
}
