export default function Salary({ v }) {
  return (
    <section id="salary" style={{ order: v.ord.salary, display: v.disp.salary, padding: "88px 24px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Løn
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Se hvad du kan "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              tjene
            </span>
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            <span className="sc-interp">{v.salarySub}</span>
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ position: "relative", overflow: "hidden", background: "#FFFFFF", borderRadius: "24px", boxShadow: "inset 0 0 0 1px #EAECF0, 0 24px 60px rgba(16,24,40,0.08)", maxWidth: "760px", margin: "0 auto" }}>
          {" "}
          <div style={{ position: "absolute", top: "0", left: "0", right: "0", height: "180px", background: "radial-gradient(120% 140% at 50% 0%, rgba(248,233,101,0.22) 0%, transparent 70%)", pointerEvents: "none" }} />
          {" "}
          <div style={{ position: "relative", padding: "44px 44px 0", textAlign: "center" }}>
            {" "}
            <span style={{ display: "inline-block", fontFamily: "var(--font-onest), sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.05em", textTransform: "uppercase", color: "#667085" }}>
              <span className="sc-interp">{v.salaryEyebrow}</span>
            </span>
            {" "}
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "10px", marginTop: "6px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "72px", fontWeight: "700", letterSpacing: "-0.03em", color: "#1F2223", lineHeight: "1" }}>
                <span className="sc-interp">{v.sales}</span>
              </span>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "500", color: "#98A2B3" }}>
                / mo
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", marginTop: "14px", background: v.tierPill.bg, borderRadius: "100px", padding: "5px 14px" }}>
              {" "}
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: v.tierColor }} />
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600", color: v.tierColor }}>
                <span className="sc-interp">{v.tierLabel}</span>
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ position: "relative", height: "28px", display: "flex", alignItems: "center", margin: "28px 0 6px" }}>
              {" "}
              <div style={{ position: "absolute", left: "0", right: "0", height: "8px", borderRadius: "999px", background: "#EFF1F4" }} />
              {" "}
              <div style={{ position: "absolute", left: "0", height: "8px", borderRadius: "999px", background: "linear-gradient(90deg, #F8E965 0%, #E6D84E 100%)", width: v.sliderPct }} />
              {" "}
              <input type="range" min="0" max={v.sliderMax} step="1" value={v.sales} onChange={v.onSlider} onInput={v.onSlider} style={{ position: "relative", zIndex: "2" }} />
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-onest), sans-serif", fontSize: "11px", color: "#98A2B3", padding: "0 2px" }}>
              {" "}
              <span>
                0
              </span>
              <span>
                <span className="sc-interp">{v.salaryScaleMax}</span>
              </span>
              {" "}
            </div>
            {" "}
            <div className="pm-hide-mobile" style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "22px", flexWrap: "wrap" }}>
              {" "}
              <button type="button" onClick={v.setMin} style={{ padding: "9px 18px", borderRadius: "100px", fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600", cursor: "pointer", background: v.minC.bg, color: v.minC.fg, border: `1px solid ${v.minC.bd}`, transition: "all 0.15s" }}>
                <span className="sc-interp">{v.chipMin}</span>
              </button>
              {" "}
              <button type="button" onClick={v.setAvg} style={{ padding: "9px 18px", borderRadius: "100px", fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600", cursor: "pointer", background: v.avgC.bg, color: v.avgC.fg, border: `1px solid ${v.avgC.bd}`, transition: "all 0.15s" }}>
                <span className="sc-interp">{v.chipAvg}</span>
              </button>
              {" "}
              <button type="button" onClick={v.setTop} style={{ padding: "9px 18px", borderRadius: "100px", fontFamily: "var(--font-onest), sans-serif", fontSize: "13px", fontWeight: "600", cursor: "pointer", background: v.topC.bg, color: v.topC.fg, border: `1px solid ${v.topC.bd}`, transition: "all 0.15s" }}>
                <span className="sc-interp">{v.chipTop}</span>
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ position: "relative", margin: "32px", padding: "28px", background: "#1F2223", borderRadius: "18px", color: "#fff", overflow: "hidden" }}>
            {" "}
            <div style={{ position: "absolute", top: "-60px", right: "-50px", width: "180px", height: "180px", background: "#F8E965", borderRadius: "50%", opacity: "0.1" }} />
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" }}>
              {" "}
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                Grundløn
              </span>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "17px", fontWeight: "600" }}>
                <span className="sc-interp">{v.baseFmt}</span>
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" }}>
              {" "}
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                <span className="sc-interp">{v.commissionLabel}</span>{" · "}<span className="sc-interp">{v.sales}</span>{" "}<span className="sc-interp">{v.commissionUnit}</span>
              </span>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "17px", fontWeight: "600", color: "#F8E965" }}>
                {"+ "}<span className="sc-interp">{v.commission}</span>
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "16px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", fontWeight: "500", color: "rgba(255,255,255,0.85)", paddingBottom: "6px" }}>
                Samlet månedsløn
              </span>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "38px", fontWeight: "700", letterSpacing: "-0.02em", color: "#F8E965", lineHeight: "1" }}>
                <span className="sc-interp">{v.total}</span>
              </span>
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
