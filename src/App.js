import { useState, useRef } from "react";
import Open from "./Open";
import "./App.css";

const WHATSAPP_NUMBER = "917973640574";
const DISPLAY_PHONE = "+91 7973640574";

function DreamCelebration({ isOpen, onClose, selectedTheme }) {
  const [form, setForm] = useState({ name: "", phone: "", date: "", guests: "Classic (200 - 500)", theme: selectedTheme || "Royal Red-Gold Jharokha", venue: "Delhi", address: "", notes: "", functionType: "Full Wedding" });
  const [sent, setSent] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) { alert("Please enter Name, Phone and Address"); return; }
    const msg = `Hi Kajal Tent & Events! NEW BOOKING REQUEST\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date || "Not Decided"}\nFunction Type: ${form.functionType}\nGuests: ${form.guests}\nTheme: ${form.theme}\nVenue: ${form.venue}\nAddress: ${form.address}\nMessage: ${form.notes || "None"}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };
  const closePopup = () => { setSent(false); onClose(); };
  return (
    <div onClick={closePopup} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "12px" }}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()} style={{ background: "#FFFDF8", width: "100%", maxWidth: "560px", borderRadius: "16px", padding: "28px", position: "relative", maxHeight: "92vh", overflowY: "auto" }}>
        <button onClick={closePopup} style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}>X</button>
        {sent ? (
          <div style={{ textAlign: "center", padding: "30px 10px" }}>
            <div style={{ fontSize: "48px" }}>✅</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }}>Request Sent!</h2>
            <p style={{ color: "#666" }}>Thank you <b>{form.name}</b>. WhatsApp has opened, press <b>Send</b> there.</p>
            <button onClick={closePopup} style={{ background: "#111", color: "#fff", border: "none", padding: "12px 28px", borderRadius: "30px", cursor: "pointer", marginTop: "16px" }}>Done</button>
          </div>
        ) : (
          <>
            <p style={{ color: "#C9A227", letterSpacing: "3px", fontSize: "11px", fontWeight: "800", margin: "0 0 6px" }}>BESPOKE CONSULTATION</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", margin: "0 0 6px" }}>Plan Your Dream Celebration</h2>
            <p style={{ color: "#777", fontSize: "13.5px", margin: "0 0 20px" }}>Fill the form, press Send - your details will come directly to our WhatsApp.</p>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="form-row" style={{ display: "flex", gap: "12px" }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Name *</label><input placeholder="e.g. Riya & Aarav" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px" }} /></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Phone *</label><input placeholder="+91 79736 40574" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px" }} /></div>
              </div>
              <div className="form-row" style={{ display: "flex", gap: "12px" }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Function Type</label><select value={form.functionType} onChange={(e) => setForm({ ...form, functionType: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", background: "#fff" }}><option>Full Wedding</option><option>Engagement / Reception</option><option>Haldi / Mehndi / Sangeet</option><option>Birthday / Anniversary</option><option>Other Function</option></select></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px" }} /></div>
              </div>
              <div className="form-row" style={{ display: "flex", gap: "12px" }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Guests</label><select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", background: "#fff" }}><option>Intimate (50 - 200)</option><option>Classic (200 - 500)</option><option>Grand (500 - 1000)</option><option>Royal (1000+)</option></select></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: "12px", fontWeight: "700" }}>Theme</label><select value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", background: "#fff" }}><option>Royal Red-Gold Jharokha</option><option>Maroon Chandelier Stage</option><option>Royal Jhoomer Chandelier Stage</option><option>Ivory White Royal Entry</option><option>Red-White Outdoor Stage</option><option>Full Wedding</option><option>Tent House Only</option><option>Catering Only</option><option>Photo & Cinematic Video</option><option>Jhoomer / Chandelier Only</option></select></div>
              </div>
              <div><label style={{ fontSize: "12px", fontWeight: "700" }}>Venue</label><select value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px", background: "#fff" }}><option>Delhi</option><option>Chandigarh</option><option>Punjab</option><option>Uttar Pradesh</option><option>Noida</option><option>Rajasthan</option><option>Faridabad</option><option>Other Location</option></select></div>
              <div><label style={{ fontSize: "12px", fontWeight: "700" }}>Full Address *</label><textarea placeholder="House No, Street, Village / City..." value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px" }} /></div>
              <div><label style={{ fontSize: "12px", fontWeight: "700" }}>Special Requests</label><textarea placeholder="Mandap, jhoomer, lighting..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} style={{ width: "100%", padding: "11px", borderRadius: "10px", border: "1px solid #E5DDD0", marginTop: "5px" }} /></div>
              <button type="submit" style={{ background: "#25D366", color: "#fff", border: "none", padding: "14px", borderRadius: "30px", fontWeight: "700", cursor: "pointer" }}>Send Booking on WhatsApp</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function VideoCard({ g }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const fullVideoRef = useRef(null);
  const closeFull = () => { if (fullVideoRef.current) fullVideoRef.current.pause(); setIsOpen(false); };
  const toggleSound = (e) => { e.stopPropagation(); const v = fullVideoRef.current; if (!v) return; v.muted = !v.muted; setIsMuted(v.muted); };
  if (hasError) return (<div style={{ position: "relative", borderRadius: "14px", overflow: "hidden", height: "280px", background: "#000" }}><img src="/virangna-5.jpg" alt={g.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", bottom: "0", left: "0", right: "0", background: "linear-gradient(transparent, rgba(0,0,0,0.75))", color: "#fff", padding: "14px 12px 10px", fontSize: "13px", fontWeight: "600" }}>{g.label}</div></div>);
  return (
    <>
      <div onClick={() => setIsOpen(true)} style={{ position: "relative", borderRadius: "14px", overflow: "hidden", height: "280px", background: "#000", cursor: "pointer" }}>
        <video muted playsInline preload="metadata" poster={g.poster || "/virangna-5.jpg"} onError={() => setHasError(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}><source src={g.src} type="video/mp4" /></video>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: "64px", height: "64px", background: "rgba(255,255,255,0.95)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>▶</div></div>
        <div style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.6)", color: "#fff", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" }}>VIDEO</div>
        <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", background: "linear-gradient(transparent, rgba(0,0,0,0.75))", color: "#fff", padding: "14px 12px 10px", fontSize: "13px", fontWeight: "600" }}>{g.label}</div>
      </div>
      {isOpen && (
        <div onClick={closeFull} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "900px", position: "relative" }}>
            <button onClick={closeFull} style={{ position: "absolute", top: "-42px", right: "0", background: "#fff", color: "#000", border: "none", width: "34px", height: "34px", borderRadius: "50%", fontSize: "18px", fontWeight: "800", cursor: "pointer" }}>X</button>
            <video ref={fullVideoRef} src={g.src} autoPlay controls loop playsInline muted={isMuted} poster={g.poster} style={{ width: "100%", maxHeight: "78vh", borderRadius: "14px", background: "#000", objectFit: "contain" }} />
            <div style={{ display: "flex", gap: "10px", alignItems: "center", justifyContent: "space-between", marginTop: "12px", flexWrap: "wrap" }}>
              <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px" }}>{g.label}</div>
              <button onClick={toggleSound} style={{ background: "#fff", color: "#000", border: "none", padding: "9px 18px", borderRadius: "30px", fontSize: "13px", fontWeight: "800", cursor: "pointer" }}>{isMuted ? "Sound Off" : "Sound On"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SafeImg({ src, alt, style }) {
  return <img src={src} alt={alt} onError={(e) => { e.target.onerror = null; e.target.src = "/virangna-5.jpg"; }} style={style} />;
}

const LOCATIONS = ["Delhi", "Chandigarh", "Punjab", "Uttar Pradesh", "Noida", "Rajasthan", "Faridabad"];

const SERVICES = [
  { name: "Luxury Tent House", title: "TENT HOUSE", subtitle: "All Types of Tent, Decoration, Lights & More", desc: "Complete weather-proof luxury tents, royal shamiana canopies, velvet draperies, and grand guest seating.", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", tag: "TENT HOUSE", includes: ["Waterproof German Hanger Tents", "Luxury Shamiana & Draping", "Seating for 100 to 2000 Guests", "Carpet, Lighting & Fans", "Entry Gate & Walkway Decor", "Complete Setup & Dismantle"] },
  { name: "Jhoomer & Chandelier Decor", title: "JHOOMER DECOR", subtitle: "Royal Jhoomer, Chandelier & Crystal Lighting", desc: "Grand crystal jhoomer, golden chandeliers, fairy lights & royal ceiling decor for all functions.", img: "/virangna-11.jpeg", tag: "NEW - JHOOMER", includes: ["Big Royal Crystal Jhoomer", "Side Chandeliers as per Stage Size", "Golden Ceiling Draping", "Fairy Lights & Warm Lighting", "Small Function Setup", "Big Wedding Full Setup"] },
  { name: "Catering", title: "CATERING", subtitle: "Delicious Food for Weddings & Parties", desc: "Lavish multi-cuisine banquet feasts, authentic Punjabi dishes, live cooking stations.", img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80", tag: "CATERING", includes: ["Multi-Cuisine Menu & Live Counters", "Premium Buffet & Fine Dining", "Snacks & Beverage Stations", "Desserts & Sweets Counter", "Professional Service Staff", "Hygienic Kitchen & Setup"] },
  { name: "Royal Stage Decor", title: "DECORATION", subtitle: "Flower Decoration, Stage, Mandap & All Themes", desc: "Exquisite fresh floral mandaps, grand reception stages, romantic entrance tunnels.", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", tag: "DECORATION", includes: ["Golden Jharokha Backdrop", "Red-Gold Premium Draping", "Crystal Chandeliers", "Royal Sofa & Couple Seating", "Floral & Lantern Decor", "Stage Lighting Setup"] },
  { name: "Photo & Cinematic Video", title: "VIDEO/PHOTOGRAPHY", subtitle: "Candid, Traditional, Pre-Wedding & More", desc: "High-definition cinematic wedding films, candid photography, drone aerials.", img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80", tag: "VIDEOGRAPHY", includes: ["Candid Photography", "Cinematic Wedding Film", "Drone Coverage", "Pre-Wedding Shoot", "Premium Album & Prints", "Same-Day Teaser"] },
  { name: "Sound & DJ", title: "LIGHT SOUND", subtitle: "DJ, Sound, Lighting & LED Wall Setup", desc: "Concert-level sound, professional DJ, stage lighting, LED walls, dance floor.", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80", tag: "LIGHT SOUND", includes: ["Concert-Level Sound System", "Professional DJ Setup", "Stage Lighting & LED Wall", "Dance Floor Setup", "Anchor / MC Available", "Cold Fire & Special Effects"] },
  { name: "Car Decor & Entry", title: "CAR DECORATION", subtitle: "Royal Car Decor, Entry & Varmala Setup", desc: "Beautiful flower car decoration, royal couple entry, flower chadar, varmala.", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80", tag: "CAR DECORATION", includes: ["Flower Car Decoration", "Royal Couple Entry Setup", "Flower Chadar & Varmala", "Cold Fire Entry", "Dhol & Welcome Team", "Photo-Ready Entry Decor"] },
  { name: "Balloon & Room Styling", title: "ROOM DECOR", subtitle: "Honeymoon Room, Haldi, Mehndi & Balloon Decor", desc: "Luxury honeymoon room styling with rose petals, fairy lights, balloon arch.", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80", tag: "ROOM DECOR", includes: ["Haldi & Mehndi Decor", "Balloon Arch & Backdrop", "Sangeet Stage Styling", "Honeymoon Room Styling", "Welcome Board & Props", "Custom Theme Decor"] },
  { name: "Resort & Venue", title: "BALLOON DECOR", subtitle: "Balloon Arch, Entry & Party Decoration", desc: "Premium balloon decoration for birthday, anniversary, Haldi, Sangeet.", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80", tag: "BALLOON DECOR", includes: ["Balloon Arch & Backdrop", "Balloon Entry Gate", "Birthday & Anniversary Decor", "Haldi / Sangeet Balloon Setup", "Custom Colour Theme", "Complete Setup & Dismantle"] },
];

const THEMES = [
  { name: "Royal Red-Gold Jharokha", img: "/virangna-5.jpg", tag: "Most Popular", desc: "Our signature Red-Gold royal setup with golden jharokha, chandeliers, and premium draping.", includes: ["Golden Jharokha Backdrop & Arch", "Red-Gold Premium Draping", "Crystal Chandeliers & Warm Lights", "Royal Sofa & Couple Seating", "Floral & Lantern Decoration", "Complete Stage Lighting Setup"] },
  { name: "Royal Jhoomer Chandelier Stage", img: "/virangna-11.jpeg", tag: "NEW - JHOOMER", desc: "Big crystal jhoomer, golden ceiling, warm lights. For weddings, birthdays, Haldi, Sangeet.", includes: ["Big Crystal Jhoomer (Center)", "Golden Chandelier Side Lights", "Royal Red Sofa & Stage", "Warm Fairy Light Ceiling", "Flower & Lantern Decor", "Setup as per Function Size"] },
  { name: "Maroon Chandelier Stage", img: "/virangna-2.jpg", tag: "Luxury", desc: "Deep maroon drapes with luxury chandeliers and golden royal sofa.", includes: ["Maroon Velvet Draping", "Crystal Chandeliers", "Golden Royal Sofa Setup", "LED Wall & Stage Lighting", "Fresh Flower Decoration", "Walkway & Entry Decor"] },
  { name: "Ivory White Royal Entry", img: "/virangna-1.jpg", tag: "Premium", desc: "Ivory white royal entry with floral arch, fairy lights and clean premium look.", includes: ["White Floral Arch Entry", "Fairy Light Walkway", "White & Gold Draping", "Photo Booth Setup", "Welcome Signage", "Premium Carpet & Lighting"] },
  { name: "Red-White Outdoor Stage", img: "/virangna-6.jpg", tag: "Trending", desc: "Bright Red-White outdoor stage with white sofa and open-air setup.", includes: ["Red-White Draping", "White Sofa & Seating", "Outdoor Lighting Setup", "Floral Decoration", "Haldi / Sangeet Props", "Sound & DJ Setup Available"] },
];

const GALLERY = [
  { type: "image", src: "/virangna-5.jpg", label: "Royal Red-Gold Jharokha", category: "Mandap & Stage" },
  { type: "image", src: "/virangna-1.jpg", label: "Ivory White Entry", category: "Grand Entry" },
  { type: "image", src: "/virangna-2.jpg", label: "Maroon Chandelier Stage", category: "Mandap & Stage" },
  { type: "image", src: "/virangna-3.jpg", label: "White Lounge Setup", category: "Resort" },
  { type: "image", src: "/virangna-4.jpg", label: "Fairy Light Garden", category: "Outdoor Setup" },
  { type: "image", src: "/virangna-6.jpg", label: "Red-White Outdoor Stage", category: "Outdoor Setup" },
  { type: "image", src: "/virangna-9.jpeg", label: "Premium Wedding Stage", category: "Mandap & Stage" },
  { type: "image", src: "/virangna-10.jpeg", label: "Elegant Reception Decor", category: "Grand Entry" },
  { type: "image", src: "/virangna-11.jpeg", label: "Royal Entry Setup", category: "Grand Entry" },
  { type: "image", src: "/virangna-12.jpeg", label: "Luxury Stage & Lighting", category: "Mandap & Stage" },
  { type: "image", src: "/virangna-15.jpeg", label: "Grand Wedding Decor", category: "Mandap & Stage" },
  { type: "image", src: "/virangna-16.jpeg", label: "Royal Celebration Stage", category: "Mandap & Stage" },
  { type: "video", src: "/video-1.mp4", poster: "/virangna-1.jpg", label: "White Royal Entry Walkway", category: "Grand Entry" },
  { type: "video", src: "/video-2.mp4", poster: "/virangna-2.jpg", label: "Luminous Stage Setup", category: "Mandap & Stage" },
  { type: "video", src: "/video-3.mp4", poster: "/virangna-4.jpg", label: "Grand Wedding Celebration", category: "Outdoor Setup" },
];
const FILTERS = ["All", "Videos", "Grand Entry", "Mandap & Stage", "Resort", "Outdoor Setup"];
const REVIEWS = [
  { name: "Simran & Harpreet", text: "Kajal made our dream wedding come true! From the royal stage to the resort arrangements, everything was flawless.", stars: "★★★★★" },
  { name: "Aman & Gurleen", text: "Best decision to book Kajal. Team was on time, decor was premium and guests are still talking about it.", stars: "★★★★★" },
  { name: "Kaur Family, Mohali", text: "Very professional and polite team. Tent, catering, DJ - everything under one roof. Highly recommended.", stars: "★★★★★" },
];

function App() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", guests: "200 Guests", service: "Full Wedding", address: "", functionType: "Full Wedding" });
  const [sent, setSent] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("Royal Red-Gold Jharokha");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showDream, setShowDream] = useState(false);
  const [openData, setOpenData] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { alert("Please enter name and phone"); return; }
    const msg = `Hi Kajal Tent & Events! NEW BOOKING REQUEST\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date || "Not Decided"}\nFunction: ${form.functionType}\nService: ${form.service}\nGuests: ${form.guests}\nAddress: ${form.address || "Not Given"}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };
  const filteredGallery = GALLERY.filter((g) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Videos") return g.type === "video";
    return g.category === activeFilter;
  });
  const serif = "'Playfair Display', Georgia, serif";
  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif", background: "#FFFDF8", color: "#1A1A1A" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 5%", background: "#FFFDF8", position: "sticky", top: 0, zIndex: 20, borderBottom: "1px solid #F0E8D8" }}>
        <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }} onClick={() => scrollTo("home")}>
          <div style={{ width: "44px", height: "44px", background: "#1A1A1A", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#C9A227", fontSize: "22px", fontWeight: "900" }}>K</div>
          <div><div style={{ fontFamily: serif, fontSize: "24px", fontWeight: "700", letterSpacing: "3px", lineHeight: "1" }}>KAJAL</div><div style={{ fontSize: "10px", letterSpacing: "4px", color: "#888", fontWeight: "600" }}>TENT & EVENTS</div></div>
        </div>
        <div className="desktop-nav" style={{ gap: "26px", fontWeight: "500", fontSize: "15px", cursor: "pointer", color: "#333" }}>
          <span onClick={() => scrollTo("home")}>Home</span><span onClick={() => scrollTo("about")}>About</span><span onClick={() => scrollTo("services")}>Services</span><span onClick={() => scrollTo("themes")}>Themes</span><span onClick={() => scrollTo("gallery")}>Gallery</span><span onClick={() => scrollTo("locations")}>Locations</span><span onClick={() => scrollTo("contact")}>Contact</span>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button className="nav-book-btn" onClick={() => setShowDream(true)} style={{ background: "#1A1A1A", color: "#fff", border: "none", padding: "12px 22px", borderRadius: "30px", fontWeight: "600", cursor: "pointer", fontSize: "14px" }}>Plan Your Dream Wedding</button>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "#111", color: "#fff", border: "none", padding: "10px 14px", borderRadius: "10px", fontSize: "20px", cursor: "pointer" }}>☰</button>
        </div>
        {menuOpen && (
          <div style={{ position: "absolute", top: "72px", left: "0", right: "0", background: "#FFFDF8", padding: "18px 5%", display: "flex", flexDirection: "column", gap: "16px", fontWeight: "600", borderBottom: "1px solid #eee", zIndex: 30 }}>
            <span onClick={() => { scrollTo("home"); setMenuOpen(false); }}>Home</span>
            <span onClick={() => { scrollTo("about"); setMenuOpen(false); }}>About</span>
            <span onClick={() => { scrollTo("services"); setMenuOpen(false); }}>Our Services</span>
            <span onClick={() => { scrollTo("themes"); setMenuOpen(false); }}>Wedding Themes</span>
            <span onClick={() => { scrollTo("gallery"); setMenuOpen(false); }}>Gallery</span>
            <span onClick={() => { scrollTo("locations"); setMenuOpen(false); }}>Locations</span>
            <span onClick={() => { scrollTo("contact"); setMenuOpen(false); }}>Contact</span>
            <button onClick={() => { setMenuOpen(false); setShowDream(true); }} style={{ background: "#111", color: "#fff", border: "none", padding: "12px", borderRadius: "30px", fontWeight: "600" }}>Plan Your Dream Wedding</button>
          </div>
        )}
      </nav>

      <section id="home" className="hero-section" style={{ display: "flex", gap: "30px", padding: "30px 5% 60px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: 1.1, minWidth: "280px" }}>
          <p style={{ color: "#C9A227", letterSpacing: "4px", fontSize: "13px", fontWeight: "700", margin: "0 0 16px" }}>LET'S TURN YOUR</p>
          <h1 className="hero-title" style={{ fontFamily: serif, margin: "0 0 16px", fontWeight: "500", color: "#111" }}>Dream Day<br />Into a Timeless<br />Story <span style={{ color: "#C9A227", fontSize: "34px" }}>♡</span></h1>
          <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: "22px", color: "#444", margin: "0 0 16px" }}>Beautifully planned. Perfectly you.</p>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: "1.7", maxWidth: "520px" }}>At Kajal Tent & Events, we don't just plan weddings, we create unforgettable experiences filled with love, beauty, and meaningful moments.</p>
          <p style={{ fontSize: "14px", color: "#111", fontWeight: "700", margin: "16px 0 0" }}>Serving: Delhi • Chandigarh • Punjab • UP • Noida • Rajasthan • Faridabad</p>
          <div style={{ display: "flex", gap: "14px", marginTop: "20px", flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={() => setShowDream(true)} style={{ background: "#111", color: "#fff", border: "none", padding: "15px 28px", borderRadius: "30px", fontWeight: "600", fontSize: "15px", cursor: "pointer" }}>Plan Your Wedding</button>
            <button onClick={() => scrollTo("gallery")} style={{ background: "#fff", border: "1px solid #ddd", padding: "14px 24px", borderRadius: "30px", fontWeight: "600", fontSize: "15px", cursor: "pointer" }}>View Our Work</button>
          </div>
          <div className="stats-row" style={{ display: "flex", gap: "30px", marginTop: "28px" }}>
            <div><b style={{ fontSize: "22px", fontFamily: serif }}>500+</b><br /><span style={{ fontSize: "13px", color: "#888" }}>Weddings Planned</span></div>
            <div><b style={{ fontSize: "22px", fontFamily: serif }}>20+ Years</b><br /><span style={{ fontSize: "13px", color: "#888" }}>Experience</span></div>
            <div><b style={{ fontSize: "22px", fontFamily: serif }}>7 Cities</b><br /><span style={{ fontSize: "13px", color: "#888" }}>We Serve In</span></div>
          </div>
        </div>
        <div className="hero-img-wrap" style={{ flex: 0.9, minWidth: "280px", position: "relative", width: "100%" }}>
          <p style={{ textAlign: "right", fontFamily: serif, fontStyle: "italic", fontSize: "16px", color: "#555", margin: "0 0 4px" }}>Your Love Story<br />Deserves Something</p>
          <p style={{ textAlign: "right", fontFamily: serif, fontSize: "28px", color: "#C9A227", margin: "0 0 10px", fontWeight: "600" }}>Extraordinary</p>
          <div style={{ border: "1px solid #E8D5B5", padding: "12px", borderRadius: "200px 200px 20px 20px", background: "#fff" }}>
            <img src="/virangna-5.jpg" alt="Kajal Royal" style={{ width: "100%", height: "520px", objectFit: "cover", borderRadius: "190px 190px 14px 14px", display: "block" }} />
          </div>
          <div style={{ position: "absolute", bottom: "24px", left: "0", right: "0", margin: "0 auto", maxWidth: "92%", background: "#fff", padding: "12px 14px", borderRadius: "14px", boxShadow: "0 12px 30px rgba(0,0,0,0.12)", display: "flex", gap: "10px", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "24px" }}>💍</span><div><b style={{ fontSize: "14px" }}>Royal Red-Gold Jharokha</b><br /><span style={{ fontSize: "12px", color: "#888" }}>Our Signature Setup</span></div><span style={{ background: "#E6FFEC", color: "#0A7A2F", padding: "5px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" }}>Available</span>
          </div>
        </div>
      </section>

      <section id="services" style={{ padding: "60px 5%" }}>
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 40px" }}>
          <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>— OUR SERVICES —</span>
          <h2 className="section-title" style={{ fontFamily: serif, fontSize: "42px", margin: "12px 0", fontWeight: "500" }}>Complete Wedding & Event Solutions</h2>
          <p style={{ color: "#666", fontSize: "16px" }}>Click any service to see details.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "22px" }}>
          {SERVICES.map((s, i) => (
            <div key={s.title} onClick={() => setOpenData(s)} style={{ background: "#fff", borderRadius: "18px", overflow: "hidden", border: "1px solid #F0E6D6", cursor: "pointer" }}>
              <div style={{ position: "relative", height: "210px" }}>
                <SafeImg src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#C9A227", color: "#fff", width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800" }}>{i + 1}</span>
                <span style={{ position: "absolute", bottom: "10px", left: "12px", background: "rgba(0,0,0,0.65)", color: "#fff", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" }}>{s.tag}</span>
              </div>
              <div style={{ padding: "18px" }}>
                <h3 style={{ margin: "0 0 4px", fontSize: "19px", fontFamily: serif }}>{s.title}</h3>
                <p style={{ color: "#C9A227", fontSize: "12px", fontWeight: "600", margin: "0 0 8px" }}>{s.subtitle}</p>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>{s.desc}</p>
                <p style={{ color: "#111", fontWeight: "700", marginTop: "14px", fontSize: "14px", borderTop: "1px solid #F0E6D6", paddingTop: "12px" }}>View Details →</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{ display: "flex", gap: "40px", padding: "60px 5%", background: "#fff", alignItems: "center", flexWrap: "wrap" }}>
        <img src="/virangna-2.jpg" alt="About Kajal" style={{ flex: 1, minWidth: "280px", maxWidth: "520px", width: "100%", height: "420px", objectFit: "cover", borderRadius: "20px" }} />
        <div style={{ flex: 1, minWidth: "280px" }}>
          <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>ABOUT KAJAL</span>
          <h2 className="section-title" style={{ fontFamily: serif, fontSize: "40px", margin: "12px 0", lineHeight: "1.15", fontWeight: "500" }}>More Than Planners,<br />We're Your Wedding Partners</h2>
          <p style={{ color: "#555", lineHeight: "1.7", fontSize: "16px" }}>We believe every love story is unique, and so should be every wedding. At Kajal Tent & Events, we blend creativity, tradition, and flawless execution to create celebrations that feel like you.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "22px" }}>
            <div style={{ background: "#FFF8EE", padding: "16px", borderRadius: "12px" }}><b>Personalized Approach</b><p style={{ margin: "6px 0 0", color: "#666", fontSize: "14px" }}>Design made around your story & budget.</p></div>
            <div style={{ background: "#FFF8EE", padding: "16px", borderRadius: "12px" }}><b>Creative Designs</b><p style={{ margin: "6px 0 0", color: "#666", fontSize: "14px" }}>Fresh themes, never repeated.</p></div>
            <div style={{ background: "#FFF8EE", padding: "16px", borderRadius: "12px" }}><b>Resorts & Venues</b><p style={{ margin: "6px 0 0", color: "#666", fontSize: "14px" }}>Farmhouses, resorts & lawns.</p></div>
            <div style={{ background: "#FFF8EE", padding: "16px", borderRadius: "12px" }}><b>Stress-Free Experience</b><p style={{ margin: "6px 0 0", color: "#666", fontSize: "14px" }}>One team handles everything.</p></div>
          </div>
        </div>
      </section>

      <section id="themes" style={{ padding: "60px 5%", background: "#FFFBF5" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>WEDDING THEMES & VENUES</span>
          <h2 className="section-title" style={{ fontFamily: serif, fontSize: "40px", margin: "12px 0", fontWeight: "500" }}>Themes That Speak Your Style</h2>
          <p style={{ color: "#666" }}>Selected: <b style={{ color: "#111" }}>{selectedTheme}</b></p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "22px" }}>
          {THEMES.map((t) => (
            <div key={t.name} onClick={() => { setSelectedTheme(t.name); setOpenData(t); }} style={{ background: "#fff", borderRadius: "18px", overflow: "hidden", cursor: "pointer", border: selectedTheme === t.name ? "2px solid #111" : "1px solid #F0E6D6" }}>
              <div style={{ position: "relative" }}><SafeImg src={t.img} alt={t.name} style={{ width: "100%", height: "210px", objectFit: "cover" }} /><span style={{ position: "absolute", top: "12px", left: "12px", background: "#111", color: "#fff", padding: "5px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700" }}>{t.tag}</span></div>
              <div style={{ padding: "18px" }}><h3 style={{ margin: "0 0 6px", fontFamily: serif }}>{t.name}</h3><p style={{ color: "#111", fontWeight: "700", margin: 0, fontSize: "14px" }}>View Details →</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" style={{ padding: "60px 5%", background: "#fff" }}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>OUR GALLERY</span>
          <h2 className="section-title" style={{ fontFamily: serif, fontSize: "40px", margin: "12px 0", fontWeight: "500" }}>Moments of Magic & Splendor</h2>
          <p style={{ color: "#666" }}>Tap on video to watch in Full Screen.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap", marginBottom: "30px" }}>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: "8px 16px", borderRadius: "20px", border: activeFilter === f ? "1px solid #111" : "1px solid #E5E5E5", background: activeFilter === f ? "#111" : "#fff", color: activeFilter === f ? "#fff" : "#555", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{f}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "16px" }}>
          {filteredGallery.map((g, i) => (
            g.type === "video" ? <VideoCard key={i} g={g} /> : (
              <div key={i} style={{ position: "relative", borderRadius: "14px", overflow: "hidden", height: "280px", background: "#000" }}>
                <SafeImg src={g.src} alt={g.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.6)", color: "#fff", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" }}>{g.category.toUpperCase()}</div>
                <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", background: "linear-gradient(transparent, rgba(0,0,0,0.75))", color: "#fff", padding: "14px 12px 10px", fontSize: "13px", fontWeight: "600" }}>{g.label}</div>
              </div>
            )
          ))}
        </div>
      </section>

      <section id="locations" style={{ padding: "60px 5%", background: "#1A1A1A", color: "#fff", textAlign: "center" }}>
        <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>— WE SERVE IN —</span>
        <h2 className="section-title" style={{ fontFamily: serif, fontSize: "38px", margin: "12px 0 8px", fontWeight: "500" }}>We Deal In These Locations</h2>
        <p style={{ color: "#bbb", maxWidth: "600px", margin: "0 auto 28px" }}>Tent House, Stage Decor, Jhoomer, Catering & Full Wedding setup in all these cities.</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          {LOCATIONS.map((loc) => (<div key={loc} onClick={() => setShowDream(true)} style={{ background: "#262626", border: "1px solid #444", padding: "14px 22px", borderRadius: "30px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>{loc}</div>))}
        </div>
        <p style={{ color: "#C9A227", marginTop: "24px", fontWeight: "700" }}>For Booking Call: {DISPLAY_PHONE}</p>
      </section>

      <section style={{ padding: "60px 5%", background: "#FFF8EE" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}><span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>TESTIMONIALS</span><h2 className="section-title" style={{ fontFamily: serif, fontSize: "40px", margin: "12px 0", fontWeight: "500" }}>What Our Clients Say</h2></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "20px" }}>
          {REVIEWS.map((r) => (<div key={r.name} style={{ background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #F0E6D6" }}><div style={{ color: "#FFB800", fontSize: "18px" }}>{r.stars}</div><p style={{ color: "#555", lineHeight: "1.6", fontStyle: "italic" }}>"{r.text}"</p><b>- {r.name}</b></div>))}
        </div>
      </section>

      <section id="contact" style={{ padding: "60px 5%", background: "#1A1A1A", color: "#fff", display: "flex", gap: "40px", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: "280px" }}>
          <span style={{ color: "#C9A227", fontWeight: "800", letterSpacing: "3px", fontSize: "13px" }}>CONNECT WITH US</span>
          <h2 className="section-title" style={{ fontFamily: serif, fontSize: "38px", margin: "12px 0", fontWeight: "500" }}>Let's Plan Your Special Day Together</h2>
          <p style={{ color: "#bbb", lineHeight: "1.7" }}>Complete wedding planning, tent decoration, royal mandap design, or photography in Delhi, Chandigarh, Punjab, UP, Noida, Rajasthan & Faridabad.</p>
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#262626", padding: "16px", borderRadius: "12px" }}><b>Direct Phone & WhatsApp - Kajal</b><br /><span style={{ color: "#bbb" }}>{DISPLAY_PHONE}</span></div>
            <div style={{ background: "#262626", padding: "16px", borderRadius: "12px" }}><b>Instagram</b><br /><a href="https://instagram.com/rawat_light_house79" target="_blank" rel="noreferrer" style={{ color: "#C9A227", fontWeight: "700", textDecoration: "none" }}>@rawat_light_house79 - Follow Us</a></div>
            <div style={{ background: "#262626", padding: "16px", borderRadius: "12px" }}><b>Service Areas</b><br /><span style={{ color: "#bbb" }}>Delhi • Chandigarh • Punjab • UP • Noida • Rajasthan • Faridabad</span></div>
            <div style={{ background: "#262626", padding: "16px", borderRadius: "12px" }}><b>Consultation Hours</b><br /><span style={{ color: "#bbb" }}>Monday to Sunday: 9:00 AM - 9:00 PM</span></div>
          </div>
          <a href="https://instagram.com/rawat_light_house79" target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "18px", background: "#E1306C", color: "#fff", padding: "12px 24px", borderRadius: "30px", fontWeight: "700", textDecoration: "none", fontSize: "14px" }}>Follow on Instagram</a>
        </div>
        <div style={{ flex: 1, minWidth: "280px", background: "#fff", color: "#1A1A1A", padding: "28px", borderRadius: "18px" }}>
          <h3 style={{ marginTop: 0, fontFamily: serif, fontSize: "22px" }}>Send Us a Message</h3>
          {sent ? (<div style={{ background: "#E6FFEC", padding: "20px", borderRadius: "12px", textAlign: "center" }}><h3>Request Sent!</h3><p>Thank you <b>{form.name}</b>. WhatsApp has opened, press <b>Send</b> there.</p><button onClick={() => setSent(false)} style={{ background: "#111", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "20px", cursor: "pointer" }}>Send Another</button></div>) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }} />
              <input placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }} />
              <select value={form.functionType} onChange={(e) => setForm({ ...form, functionType: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }}><option>Full Wedding</option><option>Engagement / Reception</option><option>Haldi / Mehndi / Sangeet</option><option>Birthday / Anniversary</option><option>Other Function</option></select>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }} />
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }}><option>Full Wedding</option><option>Royal Red-Gold Jharokha</option><option>Royal Jhoomer Chandelier Stage</option><option>Maroon Chandelier Stage</option><option>Ivory White Royal Entry</option><option>Red-White Outdoor Stage</option><option>Tent House Only</option><option>Jhoomer / Chandelier Only</option></select>
              <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }}><option>100 Guests</option><option>200 Guests</option><option>400 Guests</option><option>800 Guests</option><option>1000+ Guests</option></select>
              <textarea placeholder="Full Address..." value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} style={{ padding: "13px", borderRadius: "10px", border: "1px solid #ddd" }} />
              <button type="submit" style={{ background: "#25D366", color: "#fff", border: "none", padding: "15px", borderRadius: "10px", fontWeight: "800", fontSize: "16px", cursor: "pointer" }}>Send Booking on WhatsApp</button>
            </form>
          )}
        </div>
      </section>

      <footer style={{ background: "#111", color: "#aaa", padding: "24px 5%", textAlign: "center", fontSize: "13px" }}>
        <p style={{ margin: 0, color: "#fff", fontWeight: "700", fontSize: "16px", fontFamily: serif, letterSpacing: "2px" }}>KAJAL TENT & EVENTS</p>
        <p style={{ margin: "8px 0" }}>Tent House • Stage Decor • Jhoomer • Catering • Photography • Sound • Resorts</p>
        <p style={{ margin: "8px 0" }}>Delhi • Chandigarh • Punjab • UP • Noida • Rajasthan • Faridabad</p>
        <p style={{ margin: "8px 0" }}><a href="https://instagram.com/rawat_light_house79" target="_blank" rel="noreferrer" style={{ color: "#C9A227", fontWeight: "700", textDecoration: "none" }}>Instagram: @rawat_light_house79</a> • {DISPLAY_PHONE}</p>
        <p style={{ margin: 0 }}>© 2026 Kajal Tent & Events. All Rights Reserved.</p>
      </footer>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi Kajal Tent Events, I want to book my wedding decor`} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: "20px", right: "20px", background: "#25D366", color: "#fff", width: "58px", height: "58px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", textDecoration: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.25)", zIndex: 50 }}>💬</a>
      <DreamCelebration isOpen={showDream} onClose={() => setShowDream(false)} selectedTheme={selectedTheme} />
      <Open isOpen={!!openData} onClose={() => setOpenData(null)} data={openData} onInquire={(item) => { setSelectedTheme(item.name); setShowDream(true); }} />
    </div>
  );
}
export default App;