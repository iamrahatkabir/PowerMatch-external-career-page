import { Fragment } from 'react';

export default function Videos({ v }) {
  return (
    <section id="videos" style={{ order: v.ord.videos, display: v.disp.videos, padding: "88px 24px", background: "#FFFFFF" }}>
      {" "}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {" "}
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#415762" }}>
            Bag kulisserne
          </span>
          {" "}
          <h2 style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#1F2223" }}>
            {"Se kontoret og "}
            <span style={{ background: "url('/landing/assets/highlight.svg') no-repeat center 82%", backgroundSize: "100% 58%", padding: "0 0.14em" }}>
              holdet
            </span>
            {" på video"}
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "400", fontSize: "16px", lineHeight: "1.4", color: "#415762" }}>
            Hverdagen fra kontoret i København — PowerDays, fredagsbar og livet som sælger hos PowerMatch.
          </p>
          {" "}
        </div>
        {" "}
        {v.videoStrip ? (
          <>
            {" "}
            <div style={{ display: "flex", gap: "20px", alignItems: "stretch", flexWrap: "wrap" }}>
              {" "}
              <div style={{ flex: "1 1 300px", minWidth: "280px", maxWidth: "380px", background: "#fff", borderRadius: "20px", boxShadow: "inset 0 0 0 1px #EAECF0", padding: "28px", display: "flex", flexDirection: "column", minHeight: "480px" }}>
                {" "}
                <span style={{ fontFamily: "var(--font-onest), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", color: "#667085" }}>
                  Fra holdet
                </span>
                {" "}
                <div style={{ display: "flex", gap: "2px", margin: "16px 0 14px" }}>
                  {(v.bigStars || []).map((s, _i0) => (
                    <Fragment key={_i0}>
                      <svg width="16" height="16" viewBox="0 0 24 24">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A" />
                      </svg>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <p style={{ flex: "1", fontFamily: "var(--font-onest), sans-serif", fontSize: "18px", lineHeight: "1.5", fontWeight: "500", color: "#1F2223" }}>
                  {"\""}<span className="sc-interp">{v.teamQuote.text}</span>{"\""}
                </p>
                {" "}
                <div style={{ borderTop: "1px solid #EAECF0", marginTop: "20px", paddingTop: "18px", display: "flex", alignItems: "center", gap: "12px" }}>
                  {" "}
                  <img src="/landing/assets/ba18088e.png" alt={v.teamQuote.name} style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} />
                  {" "}
                  <div>
                    <div style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "600", color: "#1F2223" }}>
                      <span className="sc-interp">{v.teamQuote.name}</span>
                    </div>
                    <div style={{ fontSize: "13px", color: "#667085" }}>
                      <span className="sc-interp">{v.teamQuote.role}</span>
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="pm-noscroll" style={{ flex: "2 1 480px", minWidth: "0", overflowX: "auto", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", paddingBottom: "4px" }}>
                {" "}
                <div style={{ display: "flex", gap: "16px", minHeight: "480px" }}>
                  {" "}
                  {(v.reels || []).map((reel, _i1) => (
                    <Fragment key={_i1}>
                      {" "}
                      <div className="scp5" onClick={v.playInline} style={{ flex: "0 0 auto", width: "clamp(220px, 26vw, 272px)", scrollSnapAlign: "start", position: "relative", borderRadius: "20px", overflow: "hidden", background: "#1F2223", cursor: "pointer" }}>
                        {" "}
                        {reel.src ? (
                          <>
                            <video src={reel.src} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                          </>
                        ) : null}
                        {" "}
                        <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, transparent 40%, rgba(0,0,0,0.7) 100%)", pointerEvents: "none" }} />
                        {" "}
                        <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "54px", height: "54px", borderRadius: "50%", background: "rgba(255,255,255,0.94)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", boxShadow: "0 6px 20px rgba(0,0,0,0.25)" }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1F2223" style={{ marginLeft: "2px" }}>
                            <polygon points="6 4 20 12 6 20 6 4" />
                          </svg>
                        </span>
                        {" "}
                        <div style={{ position: "absolute", left: "16px", bottom: "16px", right: "16px", fontFamily: "var(--font-onest), sans-serif", fontSize: "15px", fontWeight: "600", color: "#fff", pointerEvents: "none" }}>
                          <span className="sc-interp">{reel.label}</span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <p style={{ fontSize: "14px", color: "#667085", lineHeight: "1.7", marginTop: "20px", textAlign: "center" }}>
              Scroll gennem vores reels og klik på et for at se det her på siden.
            </p>
            {" "}
          </>
        ) : null}
        {" "}
        {v.videoCarousel ? (
          <>
            {" "}
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", minHeight: "560px" }}>
              {" "}
              <div className="scp6" onClick={v.carouselGoPrev} style={{ flexShrink: "0", width: "clamp(120px, 18vw, 220px)", aspectRatio: "9/16", borderRadius: "20px", overflow: "hidden", background: "#1F2223", opacity: "0.45", transform: "scale(0.88)", cursor: "pointer", transition: "opacity 0.3s, transform 0.3s" }}>
                {" "}
                {v.carouselPrev.src ? (
                  <>
                    <video src={v.carouselPrev.src} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              <div className="scp7" onClick={v.playInline} style={{ flexShrink: "0", width: "clamp(260px, 32vw, 340px)", aspectRatio: "9/16", borderRadius: "24px", overflow: "hidden", background: "#1F2223", cursor: "pointer", boxShadow: "0 30px 70px rgba(16,24,40,0.22)", position: "relative", zIndex: "2", transform: `translateX(${v.cx})`, opacity: v.co, transition: v.tr }}>
                {" "}
                {v.carouselActive.src ? (
                  <>
                    <video src={v.carouselActive.src} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </>
                ) : null}
                {" "}
                <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, transparent 40%, rgba(0,0,0,0.7) 100%)", pointerEvents: "none" }} />
                {" "}
                <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "58px", height: "58px", borderRadius: "50%", background: "rgba(255,255,255,0.94)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", boxShadow: "0 6px 20px rgba(0,0,0,0.25)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#1F2223" style={{ marginLeft: "2px" }}>
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </span>
                {" "}
                <div style={{ position: "absolute", left: "18px", bottom: "18px", right: "18px", fontFamily: "var(--font-onest), sans-serif", fontSize: "16px", fontWeight: "600", color: "#fff", pointerEvents: "none" }}>
                  <span className="sc-interp">{v.carouselActive.label}</span>
                </div>
                {" "}
              </div>
              {" "}
              <div className="scp6" onClick={v.carouselGoNext} style={{ flexShrink: "0", width: "clamp(120px, 18vw, 220px)", aspectRatio: "9/16", borderRadius: "20px", overflow: "hidden", background: "#1F2223", opacity: "0.45", transform: "scale(0.88)", cursor: "pointer", transition: "opacity 0.3s, transform 0.3s" }}>
                {" "}
                {v.carouselNext.src ? (
                  <>
                    <video src={v.carouselNext.src} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", marginTop: "24px" }}>
              {" "}
              <button className="scp2" type="button" onClick={v.carouselGoPrev} aria-label="Forrige" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid #D0D5DD", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 2px rgba(16,24,40,0.05)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              {" "}
              <span style={{ fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", fontWeight: "600", color: "#667085", minWidth: "56px", textAlign: "center" }}>
                <span className="sc-interp">{v.carouselPos}</span>
              </span>
              {" "}
              <button className="scp2" type="button" onClick={v.carouselGoNext} aria-label="Næste" style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid #D0D5DD", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 2px rgba(16,24,40,0.05)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              {" "}
            </div>
            {" "}
          </>
        ) : null}
        {" "}
      </div>
    </section>
  );
}
