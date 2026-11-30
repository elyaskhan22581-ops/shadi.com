// Open.js - Theme / Service Detail Popup - Like Dev Site
function Open({ isOpen, onClose, data, onInquire }) {
  if (!isOpen || !data) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 100, padding: "16px", backdropFilter: "blur(3px)"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff", width: "100%", maxWidth: "560px",
          borderRadius: "16px", overflow: "hidden", position: "relative",
          maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
        }}
      >
        {/* TOP IMAGE */}
        <div style={{ position: "relative", height: "260px" }}>
          <img src={data.img} alt={data.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 30%, rgba(0,0,0,0.75))" }} />
          <button onClick={onClose} style={{ position: "absolute", top: "12px", right: "12px", background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", fontSize: "16px" }}>✕</button>
          <div style={{ position: "absolute", bottom: "16px", left: "20px", right: "20px", color: "#fff" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ background: "#C9A227", color: "#111", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "800" }}>{data.tag}</span>
              <span style={{ fontSize: "12px", fontWeight: "600" }}>Virangna Decor & Tent House</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", margin: "0", textTransform: "uppercase", letterSpacing: "1px" }}>{data.name}</h2>
            <p style={{ margin: "4px 0 0", fontSize: "13px", opacity: "0.9" }}>{data.tagline}</p>
          </div>
        </div>

        {/* BODY */}
        <div style={{ padding: "22px 22px 20px" }}>
          <p style={{ color: "#555", fontSize: "14px", lineHeight: "1.7", margin: "0 0 18px" }}>{data.desc}</p>

          <p style={{ color: "#C9A227", letterSpacing: "3px", fontSize: "11px", fontWeight: "800", margin: "0 0 12px" }}>WHAT IS INCLUDED</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {data.includes.map((item, i) => (
              <div key={i} style={{ border: "1px solid #F0E6D6", borderRadius: "10px", padding: "10px 12px", fontSize: "12.5px", color: "#444", lineHeight: "1.4", display: "flex", gap: "7px", alignItems: "flex-start" }}>
                <span style={{ color: "#C9A227", fontSize: "13px" }}>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "22px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Available in Mohali & throughout Punjab</p>
              <p style={{ margin: "4px 0 0", fontWeight: "800", fontSize: "16px" }}>{data.price}</p>
            </div>
            <button
              onClick={() => { onClose(); onInquire(data); }}
              style={{ background: "#111", color: "#fff", border: "none", padding: "12px 20px", borderRadius: "30px", fontWeight: "700", fontSize: "13px", cursor: "pointer" }}
            >
              Inquire About {data.name.split(" ")[0].toUpperCase()} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Open;