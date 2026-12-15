export default function Nav({ v }) {
  return (
    <nav style={{ position: "fixed", top: "0", left: "0", right: "0", zIndex: "100", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid #EAECF0" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        {" "}
        <a href="#hero" style={{ display: "flex", alignItems: "center", flexShrink: "0" }}>
          {" "}
          <img src="/landing/assets/logo.svg" alt="PowerMatch" style={{ height: "26px", width: "auto", display: "block" }} />
          {" "}
        </a>
        {" "}
        <ul style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 1.5vw, 22px)", listStyle: "none", minWidth: "0" }}>
          {" "}
          <li style={{ whiteSpace: "nowrap" }}>
            <a className="scp0" href="#about" style={{ color: "#415762", fontFamily: "var(--font-onest), sans-serif", fontSize: "clamp(12px, 1.2vw, 14px)", fontWeight: "500" }}>
              Om os
            </a>
          </li>
          {" "}
          <li style={{ display: v.navProduct, whiteSpace: "nowrap" }}>
            <a className="scp0" href="#product" style={{ color: "#415762", fontFamily: "var(--font-onest), sans-serif", fontSize: "clamp(12px, 1.2vw, 14px)", fontWeight: "500" }}>
              Produkt
            </a>
          </li>
          {" "}
          <li style={{ display: v.navProcess, whiteSpace: "nowrap" }}>
            <a className="scp0" href="#process" style={{ color: "#415762", fontFamily: "var(--font-onest), sans-serif", fontSize: "clamp(12px, 1.2vw, 14px)", fontWeight: "500" }}>
              Proces
            </a>
          </li>
          {" "}
          <li style={{ whiteSpace: "nowrap" }}>
            <a className="scp0" href="#salary" style={{ color: "#415762", fontFamily: "var(--font-onest), sans-serif", fontSize: "clamp(12px, 1.2vw, 14px)", fontWeight: "500" }}>
              Løn
            </a>
          </li>
          {" "}
          <li style={{ whiteSpace: "nowrap" }}>
            <a className="scp0" href="#videos" style={{ color: "#415762", fontFamily: "var(--font-onest), sans-serif", fontSize: "clamp(12px, 1.2vw, 14px)", fontWeight: "500" }}>
              Livet hos os
            </a>
          </li>
          {" "}
        </ul>
        {" "}
        <a className="scp1" href={v.trustpilotUrl} target="_blank" rel="noopener" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", flexShrink: "0" }}>
          {" "}
          <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
            {" "}
            <svg width="16" height="16" viewBox="0 0 24 24">
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
            </svg>
            {" "}
            <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "700", color: "#1F2223", letterSpacing: "-0.01em" }}>
              Trustpilot
            </span>
            {" "}
          </span>
          {" "}
          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "12px", color: "#667085", whiteSpace: "nowrap" }}>
              <strong style={{ color: "#1F2223", fontWeight: "600" }}>
                4.7
              </strong>
            </span>
            {" "}
            <span style={{ display: "inline-flex", gap: "2px" }}>
              {" "}
              <span style={{ width: "18px", height: "18px", background: "#00B67A", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#fff" />
                </svg>
              </span>
              {" "}
              <span style={{ width: "18px", height: "18px", background: "#00B67A", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#fff" />
                </svg>
              </span>
              {" "}
              <span style={{ width: "18px", height: "18px", background: "#00B67A", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#fff" />
                </svg>
              </span>
              {" "}
              <span style={{ width: "18px", height: "18px", background: "#00B67A", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#fff" />
                </svg>
              </span>
              {" "}
              <span style={{ position: "relative", width: "18px", height: "18px", background: "#dcdce6", borderRadius: "2px", overflow: "hidden" }}>
                <span style={{ position: "absolute", top: "0", bottom: "0", left: "0", width: "70%", background: "#00B67A" }} />
                <svg width="12" height="12" viewBox="0 0 24 24" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#fff" />
                </svg>
              </span>
              {" "}
            </span>
            {" "}
          </span>
          {" "}
        </a>
        {" "}
      </div>
    </nav>
  );
}
