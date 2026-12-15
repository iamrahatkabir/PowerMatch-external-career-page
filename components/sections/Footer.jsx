export default function Footer({ v }) {
  return (
    <footer style={{ background: "#101828", color: "rgba(255,255,255,0.6)", padding: "60px 24px 32px" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "32px", flexWrap: "wrap", marginBottom: "48px" }}>
          {" "}
          <div>
            {" "}
            <div style={{ marginBottom: "16px" }}>
              <img src="/landing/assets/logo.svg" alt="PowerMatch" style={{ height: "26px", width: "auto", filter: "brightness(0) invert(1)" }} />
            </div>
            {" "}
            <p style={{ maxWidth: "280px", fontSize: "14px", lineHeight: "1.7" }}>
              Vi forbinder virksomheder og kandidater i byggebranchen.
            </p>
            {" "}
            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              {" "}
              <a className="scpd" href="https://www.tiktok.com/@powermatchjob" target="_blank" rel="noopener" aria-label="TikTok" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
              {" "}
              <a className="scpd" href="https://www.instagram.com/powermatchjob/" target="_blank" rel="noopener" aria-label="Instagram" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {" "}
              <a className="scpd" href={v.trustpilotUrl} target="_blank" rel="noopener" aria-label="Trustpilot" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
                </svg>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <h4 style={{ color: "#fff", fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", fontWeight: "600", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Kontakt
            </h4>
            {" "}
            <p style={{ fontSize: "14px", lineHeight: "2" }}>
              Bredgade 33C
              <br />
              København K 1260
            </p>
            {" "}
            <p style={{ fontSize: "14px", lineHeight: "2", marginTop: "8px" }}>
              <a className="scpe" href="tel:+4532223424" style={{ color: "rgba(255,255,255,0.6)" }}>
                +45 32 22 34 24
              </a>
            </p>
            {" "}
            <p style={{ fontSize: "14px", lineHeight: "2" }}>
              <a className="scpe" href="mailto:kontakt@powermatch.dk" style={{ color: "rgba(255,255,255,0.6)" }}>
                kontakt@powermatch.dk
              </a>
            </p>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <h4 style={{ color: "#fff", fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", fontWeight: "600", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Virksomhed
            </h4>
            {" "}
            <p style={{ fontSize: "14px", lineHeight: "2" }}>
              PowerMatch ApS
            </p>
            {" "}
            <p style={{ fontSize: "14px", lineHeight: "2" }}>
              CVR: 44392135
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", fontSize: "13px" }}>
          {" "}
          <span>
            © 2026 PowerMatch ApS. Alle rettigheder forbeholdes.
          </span>
          {" "}
          <span>
            Bredgade 33C, København K 1260
          </span>
          {" "}
        </div>
        {" "}
      </div>
    </footer>
  );
}
