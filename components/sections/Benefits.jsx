import { Fragment } from 'react';

export default function Benefits({ v }) {
  return (
    <section id="benefits" style={{ order: v.ord.benefits, display: v.disp.benefits, padding: "88px 24px", background: "#F9FAFB", borderTop: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Fordele
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Hvorfor vælge "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              PowerMatch
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762", maxWidth: "560px" }}>
            Vi gør en stor indsats for at sikre at vores team trives og har det sjovt på arbejdet.
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {" "}
          {(v.benefits || []).map((b, _i0) => (
            <Fragment key={_i0}>
              {" "}
              <div style={{ background: "#fff", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #EAECF0", padding: "28px" }}>
                {" "}
                <div style={{ width: "44px", height: "44px", background: "#FEFCE9", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px", color: "#1F2223" }}>
                  {" "}
                  <span dangerouslySetInnerHTML={b.iconSvg} style={{ display: "inline-flex" }} />
                  {" "}
                </div>
                {" "}
                <h3 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "600", fontSize: "18px", letterSpacing: "-0.01em", color: "#1F2223", marginBottom: "8px" }}>
                  <span className="sc-interp">{b.title}</span>
                </h3>
                {" "}
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475467" }}>
                  <span className="sc-interp">{b.body}</span>
                </p>
                {" "}
              </div>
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
