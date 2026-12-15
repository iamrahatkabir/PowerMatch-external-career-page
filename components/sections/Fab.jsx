export default function Fab({ v }) {
  return (
    <a className="pm-fab" href="#ansog-form" style={{ position: "fixed", left: "16px", right: "16px", bottom: "16px", zIndex: "150", alignItems: "center", justifyContent: "center", background: "#F8E965", color: "#1F2223", fontFamily: "var(--font-onest), sans-serif", fontSize: "14px", fontWeight: "600", padding: "13px", borderRadius: "100px", boxShadow: "0 8px 24px rgba(16,24,40,0.22)", opacity: v.fabOpacity, transform: v.fabTransform, transition: "opacity 0.25s ease, transform 0.25s ease", pointerEvents: v.fabEvents }}>
      Søg nu
    </a>
  );
}
