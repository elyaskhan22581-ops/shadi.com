import { useState } from "react";

// Dream Celebration Popup - Like Dev Tent House Site
function DreamCelebration({ isOpen, onClose, selectedTheme }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "Classic (200 - 500)",
    theme: selectedTheme || "Royal Red-Gold Jharokha",
    venue: "Mohali, Punjab",
    address: "",
    notes: "",
  });
  const [sent, setSent] = useState(false);

  // Jab popup band ho to dikhao hi mat
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      alert("Please enter Name and Phone");
      return;
    }
    // --- YE MESSAGE TERE WHATSAPP PE JAYEGA ---
    const msg = `Hi Virangna Decor! 🙏 NEW BOOKING REQUEST

*Name:* ${form.name}
*Phone:* ${form.phone}
*Date:* ${form.date || "Not Decided"}
*Guests:* ${form.guests}
*Theme / Service:* ${form.theme}
*Venue / Location:* ${form.venue}
*Full Address:* ${form.address || "Not Given"}
*Message:* ${form.notes || "None"}

Please share quote & availability.`;

    // encodeURIComponent se saara text sahi se WhatsApp pe jayega
    window.open(`https://wa.me/919815513377?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const closePopup = () => {
    setSent(false);
    onClose();
  };

  return (
    <div
      onClick={closePopup}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 100, padding: "16px", backdropFilter: "blur(4px)"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#FFFDF8", width: "100%", maxWidth: "560px",
          borderRadius: "16px", padding: "28px", position: "relative",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)", maxHeight: "90vh", overflowY: "auto"
        }}
      >
        {/* Close Button */}
        <button
          onClick={closePopup}
          style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#888" }}
        >✕</button>

        {sent ? (
          <div style={{ textAlign: "center", padding: "30px 10px" }}>
            <div style={{ fontSize: "48px" }}>✅</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", margin: "12px 0 8px" }}>Request Sent!</h2>
            <p style={{ color: "#666", lineHeight: "1.6" }}>Thank you <b>{form.name}</b>. WhatsApp khul gaya hai.<br />Waha <b>Send ▶</b> dabao, hume tumhara message mil jayega.</p>
            <button onClick={closePopup} style={{ background: "#111", color: "#fff", border: "none", padding: "12px 28px", borderRadius: "30px", fontWeight: "700", cursor: "pointer", marginTop: "16px" }}>Done</button>
          </div>
        ) : (
          <>
            <p style={{ color: "#C9A227", letterSpacing: "3px", fontSize: "11px", fontWeight: "800", margin: "0 0 6px" }}>BESPOKE CONSULTATION</p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "26px", margin: "0 0 6px", fontWeight: "600" }}>Plan Your Dream Celebration</h2>
            <p style={{ color: "#777", fontSize: "13.5px", lineHeight: "1.5", margin: "0 0 20px" }}>Form bharo, Send dabao - tumhari details seedha hamare WhatsApp pe aa jayegi.</p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {/* Row 1 - Name + Phone */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Couple / Contact Name *</label>
                  <input placeholder="e.g. Riya & Aarav" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none" }} />
                </div>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Phone / WhatsApp Number *</label>
                  <input placeholder="e.g. +91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none" }} />
                </div>
              </div>

              {/* Row 2 - Date + Guests */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Tentative Wedding Date</label>
                  <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none" }} />
                </div>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Estimated Guest Count</label>
                  <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none", background: "#fff" }}>
                    <option>Intimate (50 - 200)</option>
                    <option>Classic (200 - 500)</option>
                    <option>Grand (500 - 1000)</option>
                    <option>Royal (1000+)</option>
                  </select>
                </div>
              </div>

              {/* Row 3 - Theme + Venue */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Preferred Theme or Service</label>
                  <select value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none", background: "#fff" }}>
                    <option>Royal Red-Gold Jharokha</option>
                    <option>Maroon Chandelier Stage</option>
                    <option>Ivory White Royal Entry</option>
                    <option>Red-White Outdoor Stage</option>
                    <option>Full Wedding</option>
                    <option>Tent House Only</option>
                    <option>Catering Only</option>
                    <option>Photo & Cinematic Video</option>
                  </select>
                </div>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700" }}>Venue / Location</label>
                  <input placeholder="e.g. Mohali, Punjab" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none" }} />
                </div>
              </div>

              {/* NEW - Full Address */}
              <div>
                <label style={{ fontSize: "12px", fontWeight: "700" }}>Full Address *</label>
                <textarea placeholder="e.g. House No, Street, Village / City, Punjab..." value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none", resize: "vertical" }} />
              </div>

              {/* Notes */}
              <div>
                <label style={{ fontSize: "12px", fontWeight: "700" }}>Special Requests / Vision Notes</label>
                <textarea placeholder="Tell us any specific mandap, lighting, or photography requirements..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} style={{ width: "100%", padding: "11px 12px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", boxSizing: "border-box", outline: "none", resize: "vertical" }} />
              </div>

              <button type="submit" style={{ background: "#25D366", color: "#fff", border: "none", padding: "14px", borderRadius: "30px", fontWeight: "700", fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                ✈ Send Booking on WhatsApp
              </button>
              <p style={{ fontSize: "11px", color: "#888", textAlign: "center", margin: 0 }}>WhatsApp khulega, waha Send dabate hi hume message mil jayega.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default DreamCelebration;