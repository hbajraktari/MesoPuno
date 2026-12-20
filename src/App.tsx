import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Building2, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Eye, EyeOff,
  FileText, GraduationCap, Heart, LayoutDashboard, LogOut, MapPin, Menu, MessageCircle,
  MoreHorizontal, Plus, Search, Settings, ShieldCheck, SlidersHorizontal, Sparkles, Star, Users,
  Wallet, X, Zap,
} from "lucide-react";
import {
  Application, ApplicationStatus, categories, cities, compatibility, initialJobs, initialSchedule, Job,
  Role, ScheduleEntry, timeSlots, User, weekdays,
} from "./data";

type Notice = { id: string; title: string; detail: string; time: string; read: boolean; icon: "spark" | "file" | "message" };
type AuthMode = "login" | "register";
const initialApplications: Application[] = [
  { id: "a1", jobId: "job-1", status: "Në shqyrtim", date: "12 Dhjetor, 2026" },
  { id: "a2", jobId: "job-4", status: "Intervistë", date: "10 Dhjetor, 2026" },
];
const initialNotices: Notice[] = [
  { id: "n1", title: "Përputhje e re për ty!", detail: "Asistent/e IT te TechKosovo përshtatet me orarin tënd.", time: "15 min më parë", read: false, icon: "spark" },
  { id: "n2", title: "Aplikimi yt është në shqyrtim", detail: "TechKosovo ka parë aplikimin tënd.", time: "Dje", read: false, icon: "file" },
  { id: "n3", title: "Ftesë për intervistë", detail: "Akademia Horizont dëshiron të bisedojë me ty.", time: "2 ditë më parë", read: true, icon: "message" },
];
const demoStudent: User = {
  role: "student", name: "Arta Krasniqi", email: "arta@example.com", university: "Universiteti i Prishtinës",
  program: "Shkenca Kompjuterike", year: "Viti i 2-të", location: "Prishtinë",
  skills: ["IT bazik", "Komunikim", "Anglisht", "Figma"], preferredCategories: ["Teknologji", "Dizajn"],
};
const demoBusiness: User = {
  role: "business", name: "Dren Berisha", email: "dren@techkosovo.com", business: "TechKosovo",
  entityType: "Biznes privat", industry: "Teknologji", location: "Prishtinë", skills: [], preferredCategories: [],
};
const storage = {
  get<T>(key: string, fallback: T): T {
    try { const raw = localStorage.getItem(`mesopuno-${key}`); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
  },
  set<T>(key: string, value: T) { localStorage.setItem(`mesopuno-${key}`, JSON.stringify(value)); },
};

function Logo({ inverse = false }: { inverse?: boolean }) {
  return <div className={`brand ${inverse ? "brand-inverse" : ""}`}><span className="brand-mark"><GraduationCap size={19} strokeWidth={2.4} /></span><span>Mëso<span className="brand-amp">&</span>Puno</span></div>;
}
function Button({ children, variant = "primary", onClick, className = "", type = "button", disabled = false }: {
  children: React.ReactNode; variant?: "primary" | "secondary" | "ghost" | "white" | "danger"; onClick?: () => void; className?: string; type?: "button" | "submit"; disabled?: boolean;
}) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`btn btn-${variant} ${className}`}>{children}</button>;
}
function Avatar({ name, size = "normal" }: { name: string; size?: "normal" | "large" }) {
  const initials = name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return <span className={`avatar avatar-${size}`}>{initials}</span>;
}
function Pill({ children, tone = "blue" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`pill pill-${tone}`}>{children}</span>;
}
function NoticeToast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => { const timer = window.setTimeout(onClose, 3200); return () => window.clearTimeout(timer); }, [message, onClose]);
  return <div className="toast"><CheckCircle2 size={18} /><span>{message}</span><button aria-label="Mbyll njoftimin" onClick={onClose}><X size={15} /></button></div>;
}
function Modal({ title, eyebrow, onClose, children, wide = false }: { title: string; eyebrow?: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey); document.body.classList.add("modal-open");
    return () => { window.removeEventListener("keydown", handleKey); document.body.classList.remove("modal-open"); };
  }, [onClose]);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className={`modal-card ${wide ? "modal-wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby="modal-heading">
      <button className="modal-close" aria-label="Mbyll" onClick={onClose}><X size={19} /></button>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id="modal-heading">{title}</h2>
      {children}
    </div>
  </div>;
}

function Landing({ onAuth }: { onAuth: (mode: AuthMode, role?: Role) => void }) {
  return <div className="landing">
    <header className="public-nav">
      <div className="container nav-inner">
        <a href="#ballina" className="brand-link"><Logo /></a>
        <nav className="desktop-nav">
          <a href="#si-funksionon">Si funksionon?</a><a href="#studentet">Për studentë</a><a href="#entitetet">Për entitete</a>
        </nav>
        <div className="nav-actions"><button className="nav-login" onClick={() => onAuth("login")}>Kyçu</button><Button onClick={() => onAuth("register")}>Regjistrohu <ArrowRight size={16} /></Button></div>
        <button className="mobile-menu" aria-label="Hap navigimin"><Menu size={21} /></button>
      </div>
    </header>
    <main>
      <section className="hero-section" id="ballina">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-label"><span className="label-dot" /> PLATFORMË PËR STUDENTËT E KOSOVËS</div>
            <h1>Studimet nuk duhet të të ndalojnë <span>të punosh.</span></h1>
            <p>Gjej punë që përshtatet me orarin tënd universitar. Fito përvojë, zhvillo aftësitë dhe ndërto të ardhmen tënde.</p>
            <div className="hero-buttons"><Button onClick={() => onAuth("register", "student")}>Gjej punën time <ArrowRight size={17} /></Button><Button variant="secondary" onClick={() => onAuth("register", "business")}>Jam entitet <Building2 size={17} /></Button></div>
            <div className="hero-trust"><div className="mini-avatars"><Avatar name="Arta K" /><Avatar name="Luan B" /><Avatar name="Drita H" /></div><div><div className="trust-stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /> <b>4.9/5</b></div><span>nga studentë të komunitetit</span></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-deco hero-deco-a" /><div className="hero-deco hero-deco-b" />
            <div className="preview-window">
              <div className="preview-top"><div className="window-dots"><i /><i /><i /></div><span>mesopuno.com</span><MoreHorizontal size={18} /></div>
              <div className="preview-body">
                <div className="preview-greeting"><div><span className="muted-label">E HËNË, 14 DHJETOR</span><h3>Mirëdita, Arta <span>✦</span></h3><p>Ja mundësitë e reja për ty.</p></div><Avatar name="Arta Krasniqi" /></div>
                <div className="preview-stats"><div><span className="stat-icon stat-blue"><BriefcaseBusiness size={15} /></span><strong>12</strong><small>Punë për ty</small></div><div><span className="stat-icon stat-green"><Clock3 size={15} /></span><strong>24h</strong><small>Orë të lira</small></div><div><span className="stat-icon stat-purple"><Zap size={15} /></span><strong>94%</strong><small>Përputhje</small></div></div>
                <div className="preview-section-head"><strong>Rekomanduar për ty</strong><span>Shiko të gjitha <ArrowRight size={12} /></span></div>
                <div className="preview-job"><div className="company-logo company-blue">TK</div><div className="preview-job-title"><strong>Asistent/e IT</strong><span>TechKosovo · Prishtinë</span></div><span className="match-chip">92%</span></div>
                <div className="preview-job"><div className="company-logo company-violet">SD</div><div className="preview-job-title"><strong>Krijuese përmbajtjeje</strong><span>Studio Dardania · Remote</span></div><span className="match-chip">86%</span></div>
                <div className="preview-calendar"><div className="preview-section-head"><strong>Orari yt</strong><span>Këtë javë <ChevronDown size={12} /></span></div><div className="mini-week"><span>HËN</span><span>MAR</span><span>MËR</span><span>ENJ</span><span>PRE</span></div><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
              </div>
            </div>
            <div className="floating-card floating-match"><span className="floating-check"><Check size={15} /></span><div><strong>Përputhje perfekte!</strong><small>Orari yt është i lirë</small></div><b>92%</b></div>
            <div className="floating-card floating-calendar"><span className="floating-calendar-icon"><CalendarDays size={18} /></span><div><strong>Pa konflikte</strong><small>Ligjërata + punë</small></div></div>
          </div>
        </div>
        <div className="container hero-bottom"><div><span className="green-dot" /> <b>Orari yt, në radhë të parë.</b> Ne gjejmë punën që të përshtatet.</div><a href="#si-funksionon">Mëso si funksionon <ArrowDown size={15} /></a></div>
      </section>
      <section className="stat-strip"><div className="container stat-strip-inner"><Stat number="2,400+" label="Studentë që kërkojnë mundësi" /><Stat number="180+" label="Entitete lokale të regjistruara" /><Stat number="320+" label="Mundësi pune" /><Stat number="1,800+" label="Aplikime të realizuara" /><span className="sample-note">* Të dhëna demo</span></div></section>
      <section className="section how-section" id="si-funksionon"><div className="container"><div className="section-heading"><span className="eyebrow">THJESHTË. MENÇUR. PËR TY.</span><h2>Dy rrugë. Një mundësi e re.</h2><p>Ti përqendrohesh në studime. Ne ta gjejmë punën që përshtatet.</p></div>
        <div className="how-cards"><HowCard role="student" number="01" title="Për studentë" text="Krijo profilin, shto orarin e ligjëratave dhe gjej punë që nuk pengojnë studimet." steps={["Përfundo profilin tënd", "Shto ligjëratat dhe kohën e lirë", "Apliko me një klik"]} onClick={() => onAuth("register", "student")} /><HowCard role="business" number="02" title="Për entitete" text="Biznese, institucione publike, shkolla, OJQ dhe organizata lokale mund të gjejnë studentë të motivuar." steps={["Regjistro entitetin tënd", "Publiko mundësinë tënde", "Gjej kandidatin e duhur"]} onClick={() => onAuth("register", "business")} /></div>
      </div></section>
      <section className="why-section" id="studentet"><div className="container why-grid"><div className="why-art"><div className="why-art-inner"><div className="why-art-top"><span className="eyebrow">JAVA JOTE, NË BALANCË</span><span className="balance-badge"><Check size={13} /> Pa konflikte</span></div><h3>Studime që ecin.<br /><span>Përvojë që ndërtohet.</span></h3><div className="week-illustration"><div className="week-hours"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div><div className="week-columns">{["HËN", "MAR", "MËR", "ENJ", "PRE"].map((day, i) => <div className="week-col" key={day}><b>{day}</b><i className={`lecture-bar lecture-${i}`} /><i className={`free-bar free-${i}`} /><i className={`work-bar work-${i}`} /></div>)}</div></div><div className="hours-bubble"><Clock3 size={16} /><span><b>24 orë</b><small>kohë e lirë këtë javë</small></span></div></div><div className="why-orb" /></div>
          <div className="why-copy"><span className="eyebrow">PSE MËSO&PUNO?</span><h2>Karriera jote nuk pret diplomimin.</h2><p>Ne besojmë se studimet dhe puna mund të ecin krah për krah. Platforma jonë të ndihmon të marrësh përvojë reale, pa humbur asnjë ligjëratë.</p><div className="benefit-list"><Benefit icon={<CalendarDays size={19} />} title="Orari yt, prioritet" text="Rekomandime që respektojnë ligjëratat dhe kohën tënde të lirë." /><Benefit icon={<Sparkles size={19} />} title="Mundësi që të rritin" text="Puno në fushën tënde, ndërto aftësi dhe krijo lidhje profesionale." /><Benefit icon={<ShieldCheck size={19} />} title="Entitete të besueshme" text="Informacion i qartë për secilën mundësi dhe profile transparente të entiteteve." /></div><Button variant="secondary" onClick={() => onAuth("register", "student")}>Nis profilin tënd <ArrowRight size={16} /></Button></div>
      </div></section>
      <section className="featured-section"><div className="container"><div className="section-heading section-heading-row"><div><span className="eyebrow">MUNDËSI TË REJA</span><h2>Puna jote e ardhshme<br />mund të jetë këtu.</h2></div><button className="text-link" onClick={() => onAuth("register", "student")}>Shiko të gjitha mundësitë <ArrowRight size={16} /></button></div><div className="featured-grid">{initialJobs.slice(0, 3).map((job, i) => <FeaturedJob key={job.id} job={job} score={[92, 86, 81][i]} onClick={() => onAuth("register", "student")} />)}</div></div></section>
      <section className="business-section" id="entitetet"><div className="container business-banner"><div className="business-copy"><span className="eyebrow">PËR ENTITETE</span><h2>Talent i ri. Ide të freskëta.<br />Ekip më i fortë.</h2><p>Bizneseve, institucioneve dhe organizatave lokale u ndihmojmë të gjejnë studentë të motivuar. Orar fleksibil, talent lokal — përputhja e duhur.</p><Button variant="white" onClick={() => onAuth("register", "business")}>Gjej talentin tënd <ArrowRight size={16} /></Button></div><div className="business-visual"><div className="business-candidate"><div className="candidate-top"><div className="candidate-avatar">AK</div><div><strong>Arta Krasniqi</strong><span>Shkenca Kompjuterike · Viti 2</span></div><span className="candidate-match">94% <small>përputhje</small></span></div><div className="candidate-tags"><span>Figma</span><span>Komunikim</span><span>IT bazik</span></div><div className="candidate-footer"><span><MapPin size={13} /> Prishtinë</span><span><Clock3 size={13} /> 24h / javë të lira</span></div></div><div className="business-notification"><span><Check size={15} /></span> Kandidatja u përputh me orarin tënd</div></div></div></section>
      <section className="testimonial-section"><div className="container"><div className="section-heading"><span className="eyebrow">TREGIME NGA KOMUNITETI</span><h2>Një hap i vogël. Një e ardhme e madhe.</h2><p>Shembuj ilustrues nga komuniteti ynë demo.</p></div><div className="testimonial-grid"><Testimonial quote="Më në fund gjeta punë që nuk përplaset me ligjëratat. Tash kam edhe përvojë reale në CV." name="Arta K." meta="Studente e Shkencave Kompjuterike" /><Testimonial quote="Ekipi ynë u rrit me studentë të talentuar që sjellin ide të reja çdo ditë." name="Luan B." meta="Bashkëthemelues, TechKosovo" /><Testimonial quote="E përdor orarin tim për të gjetur turne që më përshtaten. Është kaq e thjeshtë." name="Drita H." meta="Studente e Ekonomisë" /></div></div></section>
      <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow">HAPI YT I RADHËS</span><h2>Mëso sot. Puno sot.<br /><span>Ndërto të ardhmen.</span></h2></div><div><p>Mundësia e duhur të pret — dhe përshtatet me ty.</p><Button onClick={() => onAuth("register", "student")}>Fillo falas <ArrowRight size={16} /></Button></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><div className="footer-brand"><Logo inverse /><p>Platforma që i ndihmon studentët<br />të punojnë pa lënë studimet.</p><div className="social-links"><a href="mailto:pershendetje@mesopuno.com">ig</a><a href="mailto:pershendetje@mesopuno.com">in</a><a href="mailto:pershendetje@mesopuno.com">f</a></div></div><div><h4>Platforma</h4><a href="#si-funksionon">Si funksionon</a><a href="#studentet">Për studentë</a><a href="#entitetet">Për entitete</a></div><div><h4>Komuniteti</h4><a href="#mundesite">Mundësi pune</a><a href="#tregime">Tregime</a><a href="mailto:pershendetje@mesopuno.com">Na kontakto</a></div><div className="footer-contact"><h4>Le të flasim.</h4><p>Pyetje? Jemi këtu për ty.</p><a href="mailto:pershendetje@mesopuno.com">pershendetje@mesopuno.com</a><span>Prishtinë, Kosovë</span></div></div><div className="container footer-bottom"><span>© 2026 Mëso&Puno. Të gjitha të drejtat e rezervuara.</span><span>Ndërtuar me kujdes në Kosovë <span className="kosovo-dot">✦</span></span></div></footer>
  </div>;
}
function Stat({ number, label }: { number: string; label: string }) { return <div className="stat-item"><strong>{number}</strong><span>{label}</span></div>; }
function HowCard({ role, number, title, text, steps, onClick }: { role: Role; number: string; title: string; text: string; steps: string[]; onClick: () => void }) {
  return <article className={`how-card how-${role}`}><div className="how-card-head"><span className="how-icon">{role === "student" ? <GraduationCap size={21} /> : <Building2 size={21} />}</span><span className="how-number">{number}</span></div><h3>{title}</h3><p>{text}</p><ol>{steps.map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol><button className="how-link" onClick={onClick}>{role === "student" ? "Fillo si student" : "Regjistro entitetin"} <ArrowRight size={15} /></button></article>;
}
function Benefit({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <div className="benefit"><span className="benefit-icon">{icon}</span><div><strong>{title}</strong><p>{text}</p></div></div>; }
function FeaturedJob({ job, score, onClick }: { job: Job; score: number; onClick: () => void }) {
  return <article className="featured-job"><div className={`company-logo company-${job.color}`}>{job.initials}</div><div className="featured-job-tags"><Pill>{job.category}</Pill><span className="match-label"><Zap size={13} /> {score}% përputhje</span></div><h3>{job.title}</h3><div className="featured-company">{job.company} {job.verified && <ShieldCheck size={13} />}</div><div className="job-meta"><span><MapPin size={14} />{job.location}</span><span><Wallet size={14} />{job.salary}</span></div><div className="featured-job-foot"><span><Clock3 size={14} />{job.hours} · {job.type}</span><button onClick={onClick} aria-label={`Shiko ${job.title}`}><ArrowUpRight size={17} /></button></div></article>;
}
function Testimonial({ quote, name, meta }: { quote: string; name: string; meta: string }) { return <article className="testimonial"><div className="testimonial-stars">★★★★★</div><p>“{quote}”</p><div className="testimonial-person"><Avatar name={name} /><div><strong>{name}</strong><span>{meta} <i>· demo</i></span></div></div></article>; }

function AuthModal({ mode, defaultRole, onClose, onAuthenticate }: { mode: AuthMode; defaultRole?: Role; onClose: () => void; onAuthenticate: (user: User) => void }) {
  const [formMode, setFormMode] = useState(mode);
  const [role, setRole] = useState<Role>(defaultRole ?? "student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "", university: "", program: "", year: "Viti i 1-rë", business: "", entityType: "Biznes privat", industry: "Teknologji", location: "Prishtinë", contact: "" });
  const update = (key: keyof typeof values, value: string) => setValues((prev) => ({ ...prev, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault(); setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) { setError("Shkruaj një adresë të vlefshme email."); return; }
    if (values.password.length < 6) { setError("Fjalëkalimi duhet të ketë së paku 6 karaktere."); return; }
    if (formMode === "register" && (role === "student" ? !values.name || !values.university || !values.program : !values.business || !values.contact)) { setError("Plotëso të gjitha fushat e kërkuara."); return; }
    setBusy(true);
    window.setTimeout(() => {
      const newUser: User = role === "student"
        ? { role, name: values.name || demoStudent.name, email: values.email, university: values.university || demoStudent.university, program: values.program || demoStudent.program, year: values.year, location: "Prishtinë", skills: demoStudent.skills, preferredCategories: demoStudent.preferredCategories }
        : { role, name: values.contact || values.name || "Përfaqësues i entitetit", email: values.email, business: values.business || demoBusiness.business, entityType: values.entityType, industry: values.industry, location: values.location, skills: [], preferredCategories: [] };
      setBusy(false); onAuthenticate(newUser);
    }, 350);
  };
  const demo = (demoRole: Role) => onAuthenticate(demoRole === "student" ? demoStudent : demoBusiness);
  return <Modal title={formMode === "login" ? "Mirë se u ktheve!" : "Krijo llogarinë tënde"} eyebrow="MËSO&PUNO" onClose={onClose}>
    <p className="auth-intro">{formMode === "login" ? "Kyçu për të vazhduar rrugëtimin tënd." : "Një mundësi e mirë fillon këtu."}</p>
    <div className="auth-tabs"><button className={formMode === "login" ? "active" : ""} onClick={() => { setFormMode("login"); setError(""); }}>Kyçu</button><button className={formMode === "register" ? "active" : ""} onClick={() => { setFormMode("register"); setError(""); }}>Regjistrohu</button></div>
    {formMode === "register" && <><div className="role-picker"><button type="button" className={role === "student" ? "selected" : ""} onClick={() => setRole("student")}><GraduationCap size={17} /> Student</button><button type="button" className={role === "business" ? "selected" : ""} onClick={() => setRole("business")}><Building2 size={17} /> Entitet</button></div><p className="entity-hint">{role === "student" ? "Për studentët e universiteteve në Kosovë." : "Për biznese, institucione publike e arsimore, OJQ dhe organizata lokale."}</p></>}
    <form className="auth-form" onSubmit={submit}>
      {formMode === "register" && role === "student" && <><label>Emri dhe mbiemri<input required placeholder="p.sh. Arta Krasniqi" value={values.name} onChange={(e) => update("name", e.target.value)} /></label><label>Universiteti<input required placeholder="Universiteti i Prishtinës" value={values.university} onChange={(e) => update("university", e.target.value)} /></label><div className="form-row"><label>Programi i studimit<input required placeholder="p.sh. Informatikë" value={values.program} onChange={(e) => update("program", e.target.value)} /></label><label>Viti<select value={values.year} onChange={(e) => update("year", e.target.value)}><option>Viti i 1-rë</option><option>Viti i 2-të</option><option>Viti i 3-të</option><option>Viti i 4-të</option><option>Master</option></select></label></div></>}
      {formMode === "register" && role === "business" && <><label>Emri i entitetit<input required placeholder="p.sh. TechKosovo, Komuna e Prishtinës" value={values.business} onChange={(e) => update("business", e.target.value)} /></label><div className="form-row"><label>Lloji i entitetit<select value={values.entityType} onChange={(e) => update("entityType", e.target.value)}><option>Biznes privat</option><option>Institucion publik</option><option>Komunë / institucion komunal</option><option>Institucion arsimor</option><option>Organizatë joqeveritare (OJQ)</option><option>Organizatë lokale</option><option>Tjetër</option></select></label><label>Fusha / sektori<select value={values.industry} onChange={(e) => update("industry", e.target.value)}>{categories.slice(1).filter((category) => category !== "Arsim").map((category) => <option key={category}>{category}</option>)}<option>Administratë publike</option><option>Arsim</option><option>Shëndetësi</option><option>Kulturë</option><option>Shërbime lokale</option></select></label></div><label>Lokacioni<select value={values.location} onChange={(e) => update("location", e.target.value)}>{cities.slice(1).map((city) => <option key={city}>{city}</option>)}</select></label><label>Personi kontaktues<input required placeholder="Emri dhe mbiemri" value={values.contact} onChange={(e) => update("contact", e.target.value)} /></label></>}
      <label>Email<input required type="email" placeholder="ti@email.com" value={values.email} onChange={(e) => update("email", e.target.value)} /></label>
      <label>Fjalëkalimi<span className="password-wrap"><input required type={showPassword ? "text" : "password"} placeholder="Së paku 6 karaktere" value={values.password} onChange={(e) => update("password", e.target.value)} /><button type="button" aria-label={showPassword ? "Fshih fjalëkalimin" : "Shfaq fjalëkalimin"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
      {formMode === "login" && <div className="auth-hint">Përdor cilindo email dhe fjalëkalim 6+ karaktere për demo.</div>}
      {error && <div className="form-error">{error}</div>}
      <Button type="submit" className="auth-submit" disabled={busy}>{busy ? "Duke vazhduar..." : formMode === "login" ? "Kyçu në llogari" : "Krijo llogari"} <ArrowRight size={16} /></Button>
    </form>
    {formMode === "login" && <div className="demo-options"><span>Ose provo panelin demo</span><div><button onClick={() => demo("student")}><GraduationCap size={14} /> Student</button><button onClick={() => demo("business")}><Building2 size={14} /> Entitet</button></div></div>}
    <p className="auth-legal">Duke vazhduar, pajtohesh me <a href="#kushtet">Kushtet e përdorimit</a> dhe <a href="#privatesia">Politikën e privatësisë</a>.</p>
  </Modal>;
}

const studentNav = [
  { id: "overview", label: "Përmbledhje", icon: LayoutDashboard },
  { id: "jobs", label: "Gjej punë", icon: Search },
  { id: "schedule", label: "Orari im", icon: CalendarDays },
  { id: "applications", label: "Aplikimet e mia", icon: FileText },
  { id: "profile", label: "Profili im", icon: Users },
  { id: "experience", label: "Përvoja ime", icon: Star },
  { id: "notifications", label: "Njoftimet", icon: Bell },
];
const businessNav = [
  { id: "overview", label: "Përmbledhje", icon: LayoutDashboard },
  { id: "my-jobs", label: "Shpalljet e mia", icon: BriefcaseBusiness },
  { id: "post-job", label: "Publiko punë", icon: Plus },
  { id: "candidates", label: "Kandidatët", icon: Users },
  { id: "schedule", label: "Orari", icon: CalendarDays },
  { id: "profile", label: "Profili i entitetit", icon: Building2 },
];

export default function App() {
  const [user, setUser] = useState<User | null>(() => storage.get<User | null>("user", null));
  const [page, setPage] = useState("overview");
  const [auth, setAuth] = useState<{ mode: AuthMode; role?: Role } | null>(null);
  const [jobs, setJobs] = useState<Job[]>(() => storage.get("jobs", initialJobs));
  const [applications, setApplications] = useState<Application[]>(() => storage.get("applications", initialApplications));
  const [schedule, setSchedule] = useState<ScheduleEntry[]>(() => storage.get("schedule", initialSchedule));
  const [favorites, setFavorites] = useState<string[]>(() => storage.get("favorites", ["job-2"]));
  const [notices, setNotices] = useState<Notice[]>(() => storage.get("notices", initialNotices));
  const [toast, setToast] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Të gjitha");
  const [location, setLocation] = useState("Të gjitha");
  const [jobType, setJobType] = useState("Të gjitha");
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortMode, setSortMode] = useState("Përputhja më e lartë");
  const [scheduleModal, setScheduleModal] = useState(false);
  const [jobModal, setJobModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  useEffect(() => { storage.set("user", user); }, [user]);
  useEffect(() => { storage.set("jobs", jobs); }, [jobs]);
  useEffect(() => { storage.set("applications", applications); }, [applications]);
  useEffect(() => { storage.set("schedule", schedule); }, [schedule]);
  useEffect(() => { storage.set("favorites", favorites); }, [favorites]);
  useEffect(() => { storage.set("notices", notices); }, [notices]);

  const allUser = user ?? demoStudent;
  const studentJobs = jobs.filter((job) => job.active !== false && (user?.role !== "business" || job.company !== user.business));
  const rankedJobs = useMemo(() => studentJobs.map((job) => ({ job, score: compatibility(job, allUser, schedule) })).sort((a, b) => b.score - a.score), [studentJobs, allUser, schedule]);
  const matchingJobs = rankedJobs.filter(({ job, score }) =>
    score > 0 &&
    (category === "Të gjitha" || job.category === category) &&
    (location === "Të gjitha" || job.location === location) &&
    (jobType === "Të gjitha" || job.type === jobType) &&
    (!savedOnly || favorites.includes(job.id)) &&
    (!query || `${job.title} ${job.company} ${job.category} ${job.location} ${job.skills.join(" ")}`.toLowerCase().includes(query.toLowerCase())),
  );
  const sortedMatching = sortMode === "Paga më e lartë" ? [...matchingJobs].sort((a, b) => Number(b.job.salary.match(/\d+/)?.[0] ?? 0) - Number(a.job.salary.match(/\d+/)?.[0] ?? 0)) : matchingJobs;
  const unread = notices.filter((notice) => !notice.read).length;
  const activeApplications = applications.filter((app) => !["Pranuar", "Refuzuar"].includes(app.status)).length;
  const login = (nextUser: User) => { setUser(nextUser); setPage("overview"); setAuth(null); setMobileSidebar(false); };
  const logout = () => { setUser(null); setPage("overview"); setAuth(null); setMobileSidebar(false); };
  const showToast = (message: string) => setToast(message);
  const applyToJob = (job: Job) => {
    if (applications.some((application) => application.jobId === job.id && application.status !== "Refuzuar")) { showToast("Ke aplikuar tashmë për këtë mundësi."); return; }
    setApplications((prev) => [{ id: `a-${Date.now()}`, jobId: job.id, status: "Në pritje", date: new Intl.DateTimeFormat("sq-XK", { day: "numeric", month: "long", year: "numeric" }).format(new Date()) }, ...prev]);
    setNotices((prev) => [{ id: `n-${Date.now()}`, title: "Aplikimi u dërgua!", detail: `Aplikimi yt për ${job.title} është dërguar.`, time: "Tani", read: false, icon: "file" }, ...prev]);
    setSelectedJob(null); showToast("Aplikimi yt u dërgua me sukses!");
  };
  const toggleFavorite = (id: string) => setFavorites((prev) => prev.includes(id) ? prev.filter((favorite) => favorite !== id) : [...prev, id]);
  const changeStatus = (applicationId: string, status: ApplicationStatus) => {
    setApplications((prev) => prev.map((application) => application.id === applicationId ? { ...application, status } : application));
    showToast(`Statusi u ndryshua: ${status}`);
  };
  const updateJobs = (job: Job) => {
    setJobs((prev) => prev.some((item) => item.id === job.id) ? prev.map((item) => item.id === job.id ? job : item) : [job, ...prev]);
    setJobModal(false); setEditingJob(null); setPage("my-jobs"); showToast("Shpallja u ruajt me sukses.");
  };
  const updateSchedule = (entry: Omit<ScheduleEntry, "id">) => { setSchedule((prev) => [...prev, { ...entry, id: `s-${Date.now()}` }]); setScheduleModal(false); showToast("Orari u përditësua."); };
  const removeSchedule = (id: string) => { setSchedule((prev) => prev.filter((entry) => entry.id !== id)); showToast("Ngjarja u fshi nga orari."); };

  if (!user) return <>{<Landing onAuth={(mode, role) => setAuth({ mode, role })} />}{auth && <AuthModal mode={auth.mode} defaultRole={auth.role} onClose={() => setAuth(null)} onAuthenticate={login} />}{toast && <NoticeToast message={toast} onClose={() => setToast("")} />}</>;
  const nav = user.role === "student" ? studentNav : businessNav;
  const pageTitle = nav.find((item) => item.id === page)?.label ?? (page === "settings" ? "Cilësimet" : page === "post-job" ? "Publiko punë" : "Përmbledhje");
  return <div className="app-shell">
    <aside className={`sidebar ${mobileSidebar ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand"><Logo /><button className="sidebar-close" onClick={() => setMobileSidebar(false)} aria-label="Mbyll menynë"><X size={19} /></button></div>
      <div className="workspace-switch"><span className="workspace-icon">{user.role === "student" ? <GraduationCap size={16} /> : <Building2 size={16} />}</span><span><small>HAPËSIRA JOTE</small><b>{user.role === "student" ? "Student" : user.business}</b></span><ChevronDown size={15} /></div>
      <div className="sidebar-label">MENYJA KRYESORE</div>
      <nav className="side-nav">{nav.map(({ id, label, icon: Icon }) => <button key={id} className={`side-link ${page === id ? "active" : ""}`} onClick={() => { setPage(id); setMobileSidebar(false); }}><Icon size={18} strokeWidth={1.9} /><span>{label}</span>{id === "applications" && activeApplications > 0 && <em>{activeApplications}</em>}{id === "notifications" && unread > 0 && <em>{unread}</em>}</button>)}</nav>
      <div className="sidebar-spacer" />
      {user.role === "student" && <div className="sidebar-tip"><div className="tip-icon"><Sparkles size={17} /></div><strong>Një hap më afër</strong><p>Plotëso profilin për rekomandime edhe më të mira.</p><button onClick={() => setPage("profile")}>Plotëso profilin <ArrowRight size={13} /></button><div className="tip-progress"><i /></div><small>70% e përfunduar</small></div>}
      <button className={`side-link side-settings ${page === "settings" ? "active" : ""}`} onClick={() => setPage("settings")}><Settings size={18} /><span>Cilësimet</span></button>
      <div className="sidebar-profile"><Avatar name={user.name} /><div><b>{user.name}</b><span>{user.role === "student" ? user.program : user.business}</span></div><button aria-label="Dil nga llogaria" onClick={logout}><LogOut size={17} /></button></div>
    </aside>
    {mobileSidebar && <button className="sidebar-scrim" aria-label="Mbyll menynë" onClick={() => setMobileSidebar(false)} />}
    <div className="main-column">
      <header className="app-topbar"><div className="topbar-left"><button className="mobile-menu topbar-menu" aria-label="Hap menynë" onClick={() => setMobileSidebar(true)}><Menu size={21} /></button><span className="breadcrumb">Hapësira jote <ChevronRight size={14} /> <b>{pageTitle}</b></span></div><div className="topbar-right"><button className="help-button" onClick={() => showToast("Na shkruaj në pershendetje@mesopuno.com")}><CircleHelp size={17} /><span>Ndihmë</span></button><button className="top-icon-button" aria-label="Njoftimet" onClick={() => setPage("notifications")}><Bell size={19} />{unread > 0 && <i />}</button><div className="top-divider" /><div className="top-user"><Avatar name={user.name} /><div><b>{user.name}</b><span>{user.role === "student" ? "Student" : "Entitet"}</span></div><button aria-label="Dil nga llogaria" onClick={logout}><ChevronDown size={15} /></button></div></div></header>
      <main className="app-content">
        {page === "overview" && user.role === "student" && <StudentOverview user={user} jobs={rankedJobs} applications={applications} schedule={schedule} onPage={setPage} onJob={setSelectedJob} />}
        {page === "jobs" && user.role === "student" && <JobsPage jobs={sortedMatching} query={query} setQuery={setQuery} category={category} setCategory={setCategory} location={location} setLocation={setLocation} jobType={jobType} setJobType={setJobType} savedOnly={savedOnly} setSavedOnly={setSavedOnly} sortMode={sortMode} setSortMode={setSortMode} favorites={favorites} onFavorite={toggleFavorite} onJob={setSelectedJob} onApply={applyToJob} applications={applications} />}
        {page === "schedule" && <SchedulePage schedule={schedule} role={user.role} onAdd={() => setScheduleModal(true)} onRemove={removeSchedule} />}
        {page === "applications" && user.role === "student" && <ApplicationsPage applications={applications} jobs={jobs} onJob={setSelectedJob} onPage={setPage} onWithdraw={(id) => { setApplications((prev) => prev.filter((application) => application.id !== id)); showToast("Aplikimi u tërhoq."); }} />}
        {page === "profile" && <ProfilePage user={user} onSave={(updated) => { setUser(updated); showToast("Profili u përditësua."); }} />}
        {page === "notifications" && <NotificationsPage notices={notices} onRead={(id) => setNotices((prev) => prev.map((notice) => ({ ...notice, read: id ? notice.id === id ? true : notice.read : true })))} />}
        {page === "experience" && <ExperiencePage />}
        {page === "settings" && <SettingsPage user={user} onLogout={logout} onToast={showToast} />}
        {user.role === "business" && page === "overview" && <BusinessOverview user={user} jobs={jobs} applications={applications} onPage={setPage} onJob={setSelectedJob} />}
        {user.role === "business" && page === "my-jobs" && <BusinessJobs jobs={jobs.filter((job) => job.company === user.business || job.company === demoBusiness.business)} applications={applications} onPost={() => { setEditingJob(null); setJobModal(true); }} onEdit={(job) => { setEditingJob(job); setJobModal(true); }} onDelete={(id) => { setJobs((prev) => prev.filter((job) => job.id !== id)); showToast("Shpallja u fshi."); }} onToggle={(id) => setJobs((prev) => prev.map((job) => job.id === id ? { ...job, active: job.active === false } : job))} />}
        {user.role === "business" && page === "post-job" && <PostJobPage business={user.business ?? "Entiteti im"} onSubmit={updateJobs} />}
        {user.role === "business" && page === "candidates" && <CandidatesPage jobs={jobs} applications={applications} onStatus={changeStatus} />}
        {user.role === "business" && page === "profile" && <ProfilePage user={user} onSave={(updated) => { setUser(updated); showToast("Profili u përditësua."); }} />}
      </main>
    </div>
    {selectedJob && <JobDetails job={selectedJob} score={compatibility(selectedJob, allUser, schedule)} favorite={favorites.includes(selectedJob.id)} applied={applications.some((application) => application.jobId === selectedJob.id)} onClose={() => setSelectedJob(null)} onFavorite={() => toggleFavorite(selectedJob.id)} onApply={() => applyToJob(selectedJob)} />}
    {scheduleModal && <ScheduleModal onClose={() => setScheduleModal(false)} onSave={updateSchedule} />}
    {jobModal && <Modal title={editingJob ? "Përditëso mundësinë" : "Publiko një mundësi të re"} eyebrow="SHALLJE PUNE" wide onClose={() => { setJobModal(false); setEditingJob(null); }}><JobForm business={user.business ?? "Entiteti im"} existing={editingJob} onSubmit={updateJobs} /></Modal>}
    {toast && <NoticeToast message={toast} onClose={() => setToast("")} />}
  </div>;
}

function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-intro"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function MetricCard({ icon, label, value, note, tone }: { icon: React.ReactNode; label: string; value: string; note: string; tone: string }) {
  return <article className="metric-card"><div className={`metric-icon metric-${tone}`}>{icon}</div><span className="metric-label">{label}</span><strong>{value}</strong><small>{note}</small></article>;
}
function StudentOverview({ user, jobs, applications, schedule, onPage, onJob }: {
  user: User; jobs: { job: Job; score: number }[]; applications: Application[]; schedule: ScheduleEntry[]; onPage: (page: string) => void; onJob: (job: Job) => void;
}) {
  const availableHours = schedule.filter((entry) => entry.kind === "Disponueshmëri").reduce((total, entry) => total + Math.max(0, Number(entry.end.split(":")[0]) - Number(entry.start.split(":")[0])), 0);
  const topJobs = jobs.slice(0, 3);
  return <div className="dashboard-page">
    <div className="welcome-banner"><div className="welcome-text"><span className="eyebrow">E HËNË, 14 DHJETOR 2026</span><h1>Mirëdita, {user.name.split(" ")[0]} <span>✦</span></h1><p>Një ditë e re, mundësi të reja për të ecur përpara.</p><Button variant="white" onClick={() => onPage("jobs")}>Eksploro mundësitë <ArrowRight size={15} /></Button></div><div className="welcome-art"><div className="welcome-ring ring-one" /><div className="welcome-ring ring-two" /><div className="welcome-art-icon"><GraduationCap size={44} /></div><div className="welcome-note"><Sparkles size={14} /> Java jote po duket mirë!</div></div></div>
    <div className="metric-grid">
      <MetricCard icon={<Zap size={18} />} label="Përputhje për ty" value={String(jobs.filter((item) => item.score >= 50).length)} note="Mundësi sipas profilit" tone="blue" />
      <MetricCard icon={<FileText size={18} />} label="Aplikime aktive" value={String(applications.filter((application) => !["Pranuar", "Refuzuar"].includes(application.status)).length)} note="Në proces shqyrtimi" tone="purple" />
      <MetricCard icon={<Clock3 size={18} />} label="Orë të lira këtë javë" value={`${availableHours}h`} note="Pa konflikte me ligjëratat" tone="green" />
      <MetricCard icon={<Heart size={18} />} label="Punë të ruajtura" value="1" note="Ruaji për t'i parë më vonë" tone="orange" />
    </div>
    <div className="dashboard-grid">
      <section className="panel recommended-panel"><div className="panel-heading"><div><span className="eyebrow">PËRZGJEDHJE E MENÇUR</span><h2>Rekomanduar për ty</h2></div><button className="text-link" onClick={() => onPage("jobs")}>Shiko të gjitha <ArrowRight size={14} /></button></div><p className="panel-subtitle">Mundësi që përshtaten me aftësitë dhe orarin tënd.</p>{topJobs.map(({ job, score }) => <JobRow key={job.id} job={job} score={score} onClick={() => onJob(job)} />)}</section>
      <div className="dashboard-side">
        <section className="panel profile-progress"><div className="panel-heading"><div><h2>Profili yt</h2><p className="panel-subtitle">Plotësoje për përputhje më të mira.</p></div><span className="progress-ring"><b>70</b><small>%</small></span></div><div className="progress-track"><i /></div><div className="completion-todo"><span className="todo-check"><Check size={12} /></span> Informacionet bazë</div><div className="completion-todo"><span className="todo-check"><Check size={12} /></span> Aftësitë e tua</div><button className="complete-profile-link" onClick={() => onPage("profile")}>Përfundo profilin <ArrowRight size={14} /></button></section>
        <section className="panel week-panel"><div className="panel-heading"><div><span className="eyebrow">JAVA E KËSAJ JAVE</span><h2>Orari yt</h2></div><button className="icon-soft" aria-label="Shiko orarin" onClick={() => onPage("schedule")}><ArrowUpRight size={17} /></button></div><div className="week-compact"><div className="week-days">{["H", "M", "M", "E", "P", "S", "D"].map((day, i) => <div key={`${day}-${i}`}><span>{day}</span><b className={i === 0 ? "today" : ""}>{14 + i}</b></div>)}</div><div className="week-compact-lines"><div><span>09:00</span><i className="schedule-stripe stripe-class" /><i className="schedule-stripe stripe-free" /></div><div><span>13:00</span><i className="schedule-stripe stripe-class short" /><i className="schedule-stripe stripe-work" /></div><div><span>17:00</span><i className="schedule-stripe stripe-free" /><i className="schedule-stripe stripe-work short" /></div></div><div className="schedule-legend"><span><i className="legend-lecture" /> Ligjërata</span><span><i className="legend-free" /> Kohë e lirë</span><span><i className="legend-work" /> Punë</span></div></div></section>
      </div>
    </div>
    <div className="career-tip"><span className="career-tip-icon"><Sparkles size={19} /></span><div><b>Këshillë karriere për ty</b><p>Shto një projekt në profilin tënd — bizneset vlerësojnë punën konkrete po aq sa notat.</p></div><button onClick={() => onPage("experience")}>Përvoja ime <ArrowRight size={14} /></button></div>
  </div>;
}
function JobRow({ job, score, onClick }: { job: Job; score: number; onClick: () => void }) {
  return <div className="job-row"><div className={`company-logo company-${job.color}`}>{job.initials}</div><div className="job-row-info"><strong>{job.title}</strong><span>{job.company} {job.verified && <ShieldCheck size={13} />} · {job.location}</span><small><Clock3 size={12} /> {job.hours} · {job.type}</small></div><div className="job-row-score"><div className="score-meter"><i style={{ width: `${score}%` }} /></div><b>{score}%</b></div><button className="row-arrow" onClick={onClick} aria-label={`Shiko ${job.title}`}><ArrowRight size={16} /></button></div>;
}

function JobsPage({ jobs, query, setQuery, category, setCategory, location, setLocation, jobType, setJobType, savedOnly, setSavedOnly, sortMode, setSortMode, favorites, onFavorite, onJob, onApply, applications }: {
  jobs: { job: Job; score: number }[]; query: string; setQuery: (value: string) => void; category: string; setCategory: (value: string) => void; location: string; setLocation: (value: string) => void; jobType: string; setJobType: (value: string) => void; savedOnly: boolean; setSavedOnly: (value: boolean) => void; sortMode: string; setSortMode: (value: string) => void; favorites: string[]; onFavorite: (id: string) => void; onJob: (job: Job) => void; onApply: (job: Job) => void; applications: Application[];
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  return <div className="dashboard-page">
    <PageIntro eyebrow="PUNA E DUHUR PËR TY" title="Gjej punë që të përshtatet." description="Çdo mundësi përputhet me aftësitë, interesat dhe orarin tënd universitar." action={<div className="smart-match-badge"><Sparkles size={15} /><span>Rekomandime të mençura</span></div>} />
    <div className="search-panel"><div className="job-search"><Search size={19} /><input placeholder="Kërko punë, kompani ose aftësi..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div><div className="search-select"><MapPin size={16} /><select value={location} onChange={(e) => setLocation(e.target.value)}>{cities.map((city) => <option key={city}>{city}</option>)}</select></div><Button onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} /> Filtro</Button></div>
    {filtersOpen && <div className="filters-panel"><label>Kategoria<select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Orari<select value={jobType} onChange={(e) => setJobType(e.target.value)}><option>Të gjitha</option><option>Part-time</option><option>Fleksibile</option><option>Fundjavë</option></select></label><button className={`saved-filter ${savedOnly ? "saved-active" : ""}`} onClick={() => setSavedOnly(!savedOnly)}><Heart size={15} fill={savedOnly ? "currentColor" : "none"} /> Të ruajturat</button><button className="clear-filters" onClick={() => { setCategory("Të gjitha"); setLocation("Të gjitha"); setJobType("Të gjitha"); setSavedOnly(false); setQuery(""); }}>Pastro filtrat</button></div>}
    <div className="results-bar"><div><b>{jobs.length}</b> mundësi për ty <span>· Përditësuar sot</span></div><label>Rendit sipas <select value={sortMode} onChange={(e) => setSortMode(e.target.value)}><option>Përputhja më e lartë</option><option>Paga më e lartë</option></select></label><button className={`saved-filter saved-inline ${savedOnly ? "saved-active" : ""}`} onClick={() => setSavedOnly(!savedOnly)}><Heart size={15} fill={savedOnly ? "currentColor" : "none"} /> Të ruajturat ({favorites.length})</button></div>
    {jobs.length > 0 ? <div className="job-discovery-grid">{jobs.map(({ job, score }) => <JobCard key={job.id} job={job} score={score} favorite={favorites.includes(job.id)} applied={applications.some((application) => application.jobId === job.id)} onFavorite={() => onFavorite(job.id)} onDetails={() => onJob(job)} onApply={() => onApply(job)} />)}</div> : <div className="empty-state"><span><Search size={23} /></span><h3>Nuk gjetëm mundësi të përshtatshme</h3><p>Ndrysho filtrat ose kërko me një fjalë tjetër.</p><Button variant="secondary" onClick={() => { setCategory("Të gjitha"); setLocation("Të gjitha"); setJobType("Të gjitha"); setSavedOnly(false); setQuery(""); }}>Pastro filtrat</Button></div>}
    <div className="matching-note"><Sparkles size={16} /><span><b>Si funksionon përputhja?</b> Vlerësojmë aftësitë, fushën e studimit, lokacionin dhe përputhjen e orarit — duke respektuar ligjëratat.</span></div>
  </div>;
}
function JobCard({ job, score, favorite, applied, onFavorite, onDetails, onApply }: { job: Job; score: number; favorite: boolean; applied: boolean; onFavorite: () => void; onDetails: () => void; onApply: () => void }) {
  return <article className="job-card"><div className="job-card-top"><div className={`company-logo company-${job.color}`}>{job.initials}</div><button className={`favorite-button ${favorite ? "is-favorite" : ""}`} aria-label={favorite ? "Hiq nga të ruajturat" : "Ruaj punën"} onClick={onFavorite}><Heart size={18} fill={favorite ? "currentColor" : "none"} /></button></div><div className="job-card-meta"><Pill>{job.category}</Pill><span className="match-label"><Zap size={13} /> {score}% përputhje</span></div><h3>{job.title}</h3><div className="job-company-line">{job.company} {job.verified && <ShieldCheck size={14} className="verified-icon" />}<span>· {job.posted}</span></div><div className="job-card-facts"><span><MapPin size={14} />{job.location}</span><span><Wallet size={14} />{job.salary}</span><span><Clock3 size={14} />{job.hours} · {job.days.length} ditë</span></div><div className="job-card-tags">{job.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div><div className="job-card-actions"><Button variant="secondary" onClick={onDetails}>Detajet</Button><Button onClick={onApply} disabled={applied}>{applied ? <><Check size={15} /> Aplikuar</> : <>Apliko <ArrowRight size={15} /></>}</Button></div></article>;
}

function JobDetails({ job, score, favorite, applied, onClose, onFavorite, onApply }: { job: Job; score: number; favorite: boolean; applied: boolean; onClose: () => void; onFavorite: () => void; onApply: () => void }) {
  return <Modal title={job.title} eyebrow="DETAJET E MUNDËSISË" onClose={onClose} wide>
    <div className="job-detail-company"><div className={`company-logo company-${job.color}`}>{job.initials}</div><div><strong>{job.company} {job.verified && <ShieldCheck size={15} className="verified-icon" />}</strong><span>{job.category} · {job.location}</span></div><div className="detail-match"><b>{score}%</b><span>Përputhje</span></div></div>
    <div className="detail-chips"><Pill>{job.type}</Pill><Pill tone="green">{job.salary}</Pill><Pill tone="gray"><Clock3 size={12} /> {job.hours}</Pill></div>
    <div className="detail-section"><h3>Rreth kësaj mundësie</h3><p>{job.description}</p></div>
    <div className="detail-two-col"><div className="detail-section"><h3>Orari i punës</h3><p>{job.days.join(", ")} · {job.hours}</p></div><div className="detail-section"><h3>Aftësitë e kërkuara</h3><div className="job-card-tags">{job.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div>
    <div className="detail-trust"><ShieldCheck size={16} /><span>{job.verified ? "Biznes i verifikuar nga ekipi Mëso&Puno." : "Ky biznes nuk e ka përfunduar ende verifikimin."}</span><button onClick={() => window.alert("Raportimi demo u regjistrua. Ekipi ynë do ta shqyrtojë shpalljen.")}>Raporto shpalljen</button></div>
    <div className="modal-actions"><Button variant="secondary" onClick={onFavorite}><Heart size={16} fill={favorite ? "currentColor" : "none"} /> {favorite ? "Ruajtur" : "Ruaj punën"}</Button><Button onClick={onApply} disabled={applied}>{applied ? "Ke aplikuar" : "Apliko tani"} <ArrowRight size={16} /></Button></div>
  </Modal>;
}

function ApplicationsPage({ applications, jobs, onJob, onPage, onWithdraw }: { applications: Application[]; jobs: Job[]; onJob: (job: Job) => void; onPage: (page: string) => void; onWithdraw: (id: string) => void }) {
  const [filter, setFilter] = useState("Të gjitha");
  const filtered = applications.filter((application) => filter === "Të gjitha" || application.status === filter);
  const statusTone = (status: ApplicationStatus) => status === "Pranuar" ? "green" : status === "Refuzuar" ? "red" : status === "Intervistë" ? "purple" : status === "Në shqyrtim" ? "blue" : "orange";
  return <div className="dashboard-page"><PageIntro eyebrow="HAPI YT I RADHËS" title="Aplikimet e mia" description="Ndiq aplikimet dhe qëndro pranë mundësisë tënde të radhës." action={<Button onClick={() => onPage("jobs")}>Gjej punë <ArrowRight size={15} /></Button>} />
    <div className="applications-summary"><div><strong>{applications.length}</strong><span>Aplikime gjithsej</span></div><div><strong>{applications.filter((item) => item.status === "Në shqyrtim" || item.status === "Intervistë").length}</strong><span>Në proces</span></div><div><strong>{applications.filter((item) => item.status === "Pranuar").length}</strong><span>Pranuar</span></div></div>
    <div className="application-filters">{["Të gjitha", "Në pritje", "Në shqyrtim", "Intervistë", "Pranuar", "Refuzuar"].map((status) => <button key={status} className={filter === status ? "active" : ""} onClick={() => setFilter(status)}>{status}</button>)}</div>
    <div className="application-list">{filtered.map((application) => { const job = jobs.find((item) => item.id === application.jobId); if (!job) return null; return <article className="application-card" key={application.id}><div className="application-card-head"><div className={`company-logo company-${job.color}`}>{job.initials}</div><div className="application-job"><h3>{job.title}</h3><span>{job.company} · {job.location}</span><small>Aplikuar më {application.date}</small></div><Pill tone={statusTone(application.status)}>{application.status}</Pill></div><div className="application-progress"><div className="application-progress-line"><i className={["Në pritje", "Në shqyrtim", "Intervistë", "Pranuar"].indexOf(application.status) > 0 ? "done" : ""} /><i className={["Intervistë", "Pranuar"].includes(application.status) ? "done" : ""} /><i className={application.status === "Pranuar" ? "done" : ""} /></div><div className="application-progress-labels"><span className={application.status !== "Refuzuar" ? "current" : ""}>Dërguar</span><span className={["Në shqyrtim", "Intervistë", "Pranuar"].includes(application.status) ? "current" : ""}>Në shqyrtim</span><span className={["Intervistë", "Pranuar"].includes(application.status) ? "current" : ""}>Intervistë</span><span className={application.status === "Pranuar" ? "current" : ""}>Përfunduar</span></div>{application.status === "Refuzuar" && <div className="status-message status-rejected">Këtë herë nuk ishte përputhja e duhur. Vazhdo të eksplorosh!</div>}{application.status === "Intervistë" && <div className="status-message"><MessageCircle size={14} /> Biznesi dëshiron të bisedojë me ty — kontrollo email-in tënd.</div>}</div><div className="application-card-actions"><button onClick={() => onJob(job)}>Shiko mundësinë <ArrowRight size={14} /></button>{["Në pritje", "Në shqyrtim"].includes(application.status) && <button className="withdraw-link" onClick={() => onWithdraw(application.id)}>Tërhiq aplikimin</button>}</div></article>; })}{filtered.length === 0 && <div className="empty-state"><span><FileText size={22} /></span><h3>Nuk ka aplikime në këtë kategori</h3><p>Aplikimet e reja do të shfaqen këtu.</p></div>}</div>
  </div>;
}

function SchedulePage({ schedule, role, onAdd, onRemove }: { schedule: ScheduleEntry[]; role: Role; onAdd: () => void; onRemove: (id: string) => void }) {
  const [activeDay, setActiveDay] = useState("Hënë");
  const displayedDays = weekdays;
  const startHour = 8;
  const endHour = 22;
  const totalFreeHours = schedule.filter((entry) => entry.kind === "Disponueshmëri").reduce((sum, entry) => sum + Number(entry.end.slice(0, 2)) - Number(entry.start.slice(0, 2)), 0);
  const topPosition = (time: string) => (Number(time.slice(0, 2)) - startHour) * 55 + Number(time.slice(3, 5)) * 55 / 60;
  const entryHeight = (entry: ScheduleEntry) => Math.max(28, (topPosition(entry.end) - topPosition(entry.start)));
  return <div className="dashboard-page">
    <PageIntro eyebrow={role === "student" ? "STUDIMET DHE KOHA JOTE" : "PLANIFIKIMI I EKIPIT"} title={role === "student" ? "Orari im" : "Orari i ekipit"} description={role === "student" ? "Planifiko ligjëratat dhe kohën e lirë — ne kujdesemi që puna të përshtatet." : "Shiko orarin dhe planifiko turnet e ardhshme të ekipit."} action={<Button onClick={onAdd}><Plus size={16} /> Shto në orar</Button>} />
    <div className="schedule-summary"><div><span className="schedule-summary-icon lecture-summary"><GraduationCap size={18} /></span><div><b>{schedule.filter((entry) => entry.kind === "Ligjëratë").length}</b><span>Ligjërata këtë javë</span></div></div><div><span className="schedule-summary-icon available-summary"><Clock3 size={18} /></span><div><b>{totalFreeHours}h</b><span>Kohë e lirë në dispozicion</span></div></div><div><span className="schedule-summary-icon work-summary"><BriefcaseBusiness size={18} /></span><div><b>{schedule.filter((entry) => entry.kind === "Punë").length}</b><span>Turne pune</span></div></div><div className="schedule-week-select"><button><ChevronLeft size={16} /></button><b>14 – 20 Dhjetor 2026</b><button><ChevronRight size={16} /></button><button className="today-btn">Sot</button></div></div>
    <div className="calendar-mobile-tabs">{displayedDays.map((day) => <button className={activeDay === day ? "active" : ""} key={day} onClick={() => setActiveDay(day)}>{day.slice(0, 2)}</button>)}</div>
    <div className="calendar-panel"><div className="calendar-grid"><div className="calendar-time-head">GMT+1</div>{displayedDays.map((day, i) => <div className={`calendar-day-head ${activeDay === day ? "day-selected" : ""}`} key={day}><span>{day.slice(0, 3).toUpperCase()}</span><b className={i === 0 ? "calendar-today" : ""}>{14 + i}</b></div>)}<div className="calendar-time-col">{Array.from({ length: endHour - startHour }, (_, i) => startHour + i).map((hour) => <div className="calendar-hour-label" key={hour}>{`${String(hour).padStart(2, "0")}:00`}</div>)}</div>{displayedDays.map((day) => <div className={`calendar-day-column ${activeDay === day ? "day-selected" : ""}`} key={day}>{Array.from({ length: endHour - startHour }, (_, i) => <i className="calendar-hour-line" key={i} />)}{schedule.filter((entry) => entry.day === day).map((entry) => <div className={`calendar-event event-${entry.kind === "Ligjëratë" ? "lecture" : entry.kind === "Disponueshmëri" ? "available" : "work"}`} style={{ top: topPosition(entry.start), height: entryHeight(entry) }} key={entry.id}><b>{entry.title}</b><span>{entry.start} – {entry.end}</span><button aria-label={`Fshi ${entry.title}`} onClick={() => onRemove(entry.id)}><X size={12} /></button></div>)}</div>)}</div></div>
    <div className="calendar-legend"><span><i className="legend-lecture" /> Ligjëratë</span><span><i className="legend-free" /> Kohë e lirë</span><span><i className="legend-work" /> Turn pune</span><span className="calendar-tip"><Sparkles size={14} /> Mundësitë për punë nuk përplasen me ligjëratat e tua.</span></div>
  </div>;
}
function ScheduleModal({ onClose, onSave }: { onClose: () => void; onSave: (entry: Omit<ScheduleEntry, "id">) => void }) {
  const [title, setTitle] = useState("");
  const [day, setDay] = useState("Hënë");
  const [start, setStart] = useState("15:00");
  const [end, setEnd] = useState("17:00");
  const [kind, setKind] = useState<ScheduleEntry["kind"]>("Ligjëratë");
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => { event.preventDefault(); if (!title.trim()) { setError("Shkruaj emrin e ngjarjes."); return; } if (start >= end) { setError("Ora e përfundimit duhet të jetë pas orës së fillimit."); return; } onSave({ title: title.trim(), day, start, end, kind }); };
  return <Modal title="Shto në orarin tënd" eyebrow="PLANIFIKIMI JAVOR" onClose={onClose}><form className="auth-form" onSubmit={submit}><label>Emri i ngjarjes<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="p.sh. Ligjëratë, kohë e lirë..." /></label><label>Lloji<select value={kind} onChange={(e) => setKind(e.target.value as ScheduleEntry["kind"])}><option>Ligjëratë</option><option>Disponueshmëri</option><option>Punë</option></select></label><label>Dita<select value={day} onChange={(e) => setDay(e.target.value)}>{weekdays.map((weekday) => <option key={weekday}>{weekday}</option>)}</select></label><div className="form-row"><label>Fillimi<select value={start} onChange={(e) => setStart(e.target.value)}>{timeSlots.map((time) => <option key={time}>{time}</option>)}</select></label><label>Përfundimi<select value={end} onChange={(e) => setEnd(e.target.value)}>{timeSlots.map((time) => <option key={time}>{time}</option>)}</select></label></div>{error && <div className="form-error">{error}</div>}<Button type="submit" className="auth-submit">Ruaj në orar <Check size={16} /></Button></form></Modal>;
}

function ProfilePage({ user, onSave }: { user: User; onSave: (user: User) => void }) {
  const [values, setValues] = useState(user);
  const [skills, setSkills] = useState(user.skills.join(", "));
  const [categoriesValue, setCategoriesValue] = useState(user.preferredCategories.join(", "));
  const [saved, setSaved] = useState(false);
  const update = (key: keyof User, value: string) => setValues((prev) => ({ ...prev, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const updated = { ...values, skills: skills.split(",").map((item) => item.trim()).filter(Boolean), preferredCategories: categoriesValue.split(",").map((item) => item.trim()).filter(Boolean) };
    onSave(updated); setSaved(true); window.setTimeout(() => setSaved(false), 2200);
  };
  return <div className="dashboard-page"><PageIntro eyebrow="IDENTITETI YT PROFESIONAL" title={user.role === "student" ? "Profili im" : "Profili i entitetit"} description={user.role === "student" ? "Ndihmo entitetet të kuptojnë kush je dhe çfarë mund të ofrosh." : "Ndaje informacionin e entitetit dhe krijo besim me kandidatët."} />
    <div className="profile-layout"><div className="panel profile-side-card"><div className="profile-cover"><span className="cover-orb" /></div><Avatar name={values.name} size="large" /><h2>{values.role === "student" ? values.name : values.business}</h2><p>{values.role === "student" ? values.program : values.entityType ?? values.industry}</p><div className="profile-location"><MapPin size={14} />{values.location} · Kosovë</div>{values.role === "business" && <div className="verification-card"><ShieldCheck size={17} /><div><b>Verifikimi i entitetit</b><span>Ende i paverifikuar</span></div></div>}<div className="profile-score"><span>Plotësimi i profilit</span><strong>70%</strong><i><b /></i><small>Shto aftësitë dhe preferencat për përputhje më të mira.</small></div></div>
      <form className="panel profile-form" onSubmit={submit}><div className="profile-form-head"><div><h2>Informacionet bazë</h2><p>Përditëso detajet e profilit tënd.</p></div><Pill tone="green"><ShieldCheck size={12} /> Profili yt</Pill></div>
        {user.role === "student" ? <><div className="form-row"><label>Emri dhe mbiemri<input required value={values.name} onChange={(e) => update("name", e.target.value)} /></label><label>Email<input type="email" required value={values.email} onChange={(e) => update("email", e.target.value)} /></label></div><div className="form-row"><label>Universiteti<input value={values.university ?? ""} onChange={(e) => update("university", e.target.value)} /></label><label>Programi i studimit<input value={values.program ?? ""} onChange={(e) => update("program", e.target.value)} /></label></div><div className="form-row"><label>Viti i studimit<select value={values.year ?? "Viti i 1-rë"} onChange={(e) => update("year", e.target.value)}><option>Viti i 1-rë</option><option>Viti i 2-të</option><option>Viti i 3-të</option><option>Viti i 4-të</option><option>Master</option></select></label><label>Qyteti<select value={values.location} onChange={(e) => update("location", e.target.value)}>{cities.slice(1).map((city) => <option key={city}>{city}</option>)}</select></label></div><label>Aftësitë <span className="label-hint">Ndaji me presje</span><input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="p.sh. Figma, Komunikim, Excel" /></label><label>Kategoritë e preferuara <span className="label-hint">Ndaji me presje</span><input value={categoriesValue} onChange={(e) => setCategoriesValue(e.target.value)} placeholder="p.sh. Teknologji, Marketing" /></label><label className="textarea-label">Rreth meje<textarea placeholder="Shkruaj disa fjali rreth vetes, synimeve dhe përvojës sate..." rows={4} /></label></> : <><div className="form-row"><label>Emri i entitetit<input required value={values.business ?? ""} onChange={(e) => update("business", e.target.value)} /></label><label>Email i entitetit<input required type="email" value={values.email} onChange={(e) => update("email", e.target.value)} /></label></div><div className="form-row"><label>Lloji i entitetit<select value={values.entityType ?? "Biznes privat"} onChange={(e) => update("entityType", e.target.value)}><option>Biznes privat</option><option>Institucion publik</option><option>Komunë / institucion komunal</option><option>Institucion arsimor</option><option>Organizatë joqeveritare (OJQ)</option><option>Organizatë lokale</option><option>Tjetër</option></select></label><label>Fusha / sektori<select value={values.industry ?? "Teknologji"} onChange={(e) => update("industry", e.target.value)}>{categories.slice(1).filter((item) => item !== "Arsim").map((item) => <option key={item}>{item}</option>)}<option>Administratë publike</option><option>Arsim</option><option>Shëndetësi</option><option>Kulturë</option><option>Shërbime lokale</option></select></label></div><div className="form-row"><label>Lokacioni<select value={values.location} onChange={(e) => update("location", e.target.value)}>{cities.slice(1).map((city) => <option key={city}>{city}</option>)}</select></label><label>Personi kontaktues<input value={values.name} onChange={(e) => update("name", e.target.value)} /></label></div><label className="textarea-label">Për entitetin<textarea rows={4} placeholder="Trego për entitetin dhe mundësitë që ofron për studentë..." /></label><div className="verification-info"><ShieldCheck size={18} /><div><b>Verifiko entitetin tënd</b><p>Verifikimi rrit besimin dhe dukshmërinë te studentët. Ekipi ynë do të kontaktojë për dokumentacionin.</p></div><Button variant="secondary" onClick={() => window.alert("Kërkesa për verifikim u regjistrua në demo.")}>Kërko verifikim</Button></div></>}
        <div className="profile-save-row"><span><ShieldCheck size={14} /> Informacioni yt është i sigurt.</span><Button type="submit">{saved ? <><Check size={15} /> U ruajt</> : <>Ruaj ndryshimet <ArrowRight size={15} /></>}</Button></div>
      </form></div>
  </div>;
}

function NotificationsPage({ notices, onRead }: { notices: Notice[]; onRead: (id?: string) => void }) {
  const icons = { spark: Sparkles, file: FileText, message: MessageCircle };
  const unreadCount = notices.filter((notice) => !notice.read).length;
  return <div className="dashboard-page"><PageIntro eyebrow="QËNDRON I INFORMUAR" title="Njoftimet" description={`${unreadCount ? `${unreadCount} njoftime të palexuara` : "Je i/e përditësuar — nuk ke njoftime të reja."}`} action={unreadCount > 0 ? <Button variant="secondary" onClick={() => onRead()}>Shëno të gjitha si të lexuara <Check size={15} /></Button> : undefined} /><div className="notifications-list">{notices.length ? notices.map((notice) => { const Icon = icons[notice.icon]; return <button className={`notification-card ${notice.read ? "notification-read" : ""}`} key={notice.id} onClick={() => onRead(notice.id)}><span className={`notification-icon notification-${notice.icon}`}><Icon size={18} /></span><span className="notification-content"><strong>{notice.title}</strong><span>{notice.detail}</span><small>{notice.time}</small></span>{!notice.read && <i className="unread-dot" />}</button>; }) : <div className="empty-state"><span><Bell size={22} /></span><h3>Nuk ke njoftime ende</h3><p>Njoftimet e reja do të shfaqen këtu.</p></div>}</div><div className="notification-setting"><Bell size={17} /><div><b>Mbaj njoftimet aktive</b><span>Do të të njoftojmë për përputhje dhe përditësime të aplikimeve.</span></div><span className="toggle-switch"><i /></span></div></div>;
}

function ExperiencePage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [entries, setEntries] = useState<{ title: string; company: string; detail: string }[]>([
    { title: "Vullnetare, Java e Inovacionit", company: "Universiteti i Prishtinës · Tetor 2026", detail: "Ndihmova në organizimin e punëtorive teknologjike dhe koordinimin e pjesëmarrësve." },
  ]);
  const submit = (event: FormEvent) => { event.preventDefault(); if (!title.trim()) return; setEntries((prev) => [{ title, company: "Projekt personal · 2026", detail: "Përvojë e shtuar nga profili yt." }, ...prev]); setTitle(""); setShowForm(false); };
  return <div className="dashboard-page"><PageIntro eyebrow="RRITJA JOTE, E REGJISTRUAR" title="Përvoja ime" description="Ndërto historinë tënde profesionale — një aftësi, projekt dhe përvojë në të njëjtën kohë." action={<Button onClick={() => setShowForm(!showForm)}><Plus size={16} /> Shto përvojë</Button>} />
    <div className="experience-banner"><span><Star size={20} /></span><div><b>Çdo përvojë ka vlerë.</b><p>Projektet, vullnetarizmi dhe puna jote tregojnë më shumë se një CV.</p></div><span className="experience-count">{entries.length} shënime</span></div>
    {showForm && <form className="panel experience-form" onSubmit={submit}><label>Emri i përvojës<input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="p.sh. Projekt web, punë vullnetare..." /></label><Button type="submit">Shto në profil <Check size={15} /></Button></form>}
    <div className="experience-timeline">{entries.map((entry, index) => <article className="experience-item" key={`${entry.title}-${index}`}><span className="timeline-dot"><BriefcaseBusiness size={15} /></span><div className="panel experience-card"><span className="eyebrow">{index === 0 ? "PËRVOJË E SHTUAR" : "PROJEKT PERSONAL"}</span><h3>{entry.title}</h3><span className="experience-company">{entry.company}</span><p>{entry.detail}</p></div></article>)}</div>
    <div className="experience-empty-prompt"><Sparkles size={18} /><span><b>Hapi yt i ardhshëm?</b> Shto aftësi, projekte dhe punë vullnetare për një profil që bie në sy.</span></div>
  </div>;
}

function SettingsPage({ user, onLogout, onToast }: { user: User; onLogout: () => void; onToast: (message: string) => void }) {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [matchingUpdates, setMatchingUpdates] = useState(true);
  return <div className="dashboard-page"><PageIntro eyebrow="LLOGARIA JOTE" title="Cilësimet" description="Menaxho llogarinë dhe preferencat e tua." /><div className="settings-layout"><section className="panel settings-card"><div className="settings-card-head"><div><h2>Llogaria</h2><p>Detajet bazë të hyrjes.</p></div><Avatar name={user.name} /></div><div className="settings-line"><span>Email</span><b>{user.email}</b></div><div className="settings-line"><span>Lloji i llogarisë</span><Pill>{user.role === "student" ? "Student" : "Biznes"}</Pill></div><button className="settings-action" onClick={() => onToast("Për ndryshimin e fjalëkalimit, na kontakto në pershendetje@mesopuno.com.")}>Ndrysho fjalëkalimin <ArrowRight size={15} /></button></section>
    <section className="panel settings-card"><div><h2>Njoftimet</h2><p>Zgjidh çfarë dëshiron të marrësh.</p></div><ToggleSetting title="Përditësime me email" detail="Njoftime të rëndësishme për llogarinë" value={emailUpdates} onChange={setEmailUpdates} /><ToggleSetting title="Përputhje të reja" detail="Mundësi pune sipas profilit tënd" value={matchingUpdates} onChange={setMatchingUpdates} /></section>
    <section className="panel settings-card privacy-card"><ShieldCheck size={20} /><div><h2>Privatësia dhe të dhënat</h2><p>Profili yt përdoret vetëm për të të përputhur me mundësi të përshtatshme. Prototipi ruan të dhënat lokalisht në këtë shfletues.</p><Button variant="secondary" onClick={() => onToast("Kërkesa u regjistrua. Ekipi do të të kontaktojë.")}>Kërko eksportimin e të dhënave</Button></div></section>
    <section className="panel settings-card logout-card"><div><h2>Dil nga llogaria</h2><p>Do të duhet të kyçesh sërish për të parë panelin.</p></div><Button variant="danger" onClick={onLogout}><LogOut size={15} /> Dil nga llogaria</Button></section></div></div>;
}
function ToggleSetting({ title, detail, value, onChange }: { title: string; detail: string; value: boolean; onChange: (value: boolean) => void }) {
  return <div className="toggle-setting"><div><b>{title}</b><span>{detail}</span></div><button className={`switch ${value ? "switch-on" : ""}`} aria-label={title} aria-pressed={value} onClick={() => onChange(!value)}><i /></button></div>;
}

function BusinessOverview({ user, jobs, applications, onPage, onJob }: { user: User; jobs: Job[]; applications: Application[]; onPage: (page: string) => void; onJob: (job: Job) => void }) {
  const ownJobs = jobs.filter((job) => job.company === user.business || job.company === demoBusiness.business);
  const ownIds = ownJobs.map((job) => job.id);
  const ownApplications = applications.filter((application) => ownIds.includes(application.jobId));
  const activeJobs = ownJobs.filter((job) => job.active !== false);
  const pending = ownApplications.filter((application) => application.status === "Në pritje").length;
  return <div className="dashboard-page"><div className="welcome-banner business-welcome"><div className="welcome-text"><span className="eyebrow">PANELI I ENTITETIT · 14 DHJETOR 2026</span><h1>Mirë se erdhe, {user.business ?? user.name} <span>✦</span></h1><p>Gjej talentin e duhur për ekipin tënd.</p><Button variant="white" onClick={() => onPage("post-job")}><Plus size={15} /> Publiko mundësi</Button></div><div className="welcome-art"><div className="welcome-ring ring-one" /><div className="welcome-ring ring-two" /><div className="welcome-art-icon"><Building2 size={40} /></div><div className="welcome-note"><Users size={14} /> Talenti i radhës po pret!</div></div></div>
    <div className="metric-grid"><MetricCard icon={<BriefcaseBusiness size={18} />} label="Shpallje aktive" value={String(activeJobs.length)} note="Mundësi të publikuara" tone="blue" /><MetricCard icon={<FileText size={18} />} label="Aplikime gjithsej" value={String(ownApplications.length)} note="Për të gjitha shpalljet" tone="purple" /><MetricCard icon={<Users size={18} />} label="Kandidatë të përshtatshëm" value="6" note="Bazuar në orar dhe aftësi" tone="green" /><MetricCard icon={<Clock3 size={18} />} label="Në pritje" value={String(pending)} note="Kërkojnë vëmendjen tënde" tone="orange" /></div>
    <div className="dashboard-grid"><section className="panel recommended-panel"><div className="panel-heading"><div><span className="eyebrow">MENAXHO MUNDËSITË</span><h2>Shpalljet e tua</h2></div><button className="text-link" onClick={() => onPage("my-jobs")}>Të gjitha <ArrowRight size={14} /></button></div>{ownJobs.slice(0, 3).map((job) => <div className="business-job-row" key={job.id}><div className={`company-logo company-${job.color}`}>{job.initials}</div><div className="job-row-info"><strong>{job.title}</strong><span>{job.location} · {job.type === "Mbyllur" || job.active === false ? "Joaktive" : "Aktive"}</span></div><div className="business-row-apps"><b>{applications.filter((application) => application.jobId === job.id).length}</b><small>Aplikime</small></div><button className="row-arrow" onClick={() => onJob(job)} aria-label={`Shiko ${job.title}`}><ArrowRight size={16} /></button></div>)}{ownJobs.length === 0 && <div className="inline-empty"><p>Ende nuk ke publikuar një mundësi.</p><Button onClick={() => onPage("post-job")}><Plus size={15} /> Publiko punën e parë</Button></div>}</section>
      <section className="panel business-shortcuts"><span className="eyebrow">FILLIM I SHPEJTË</span><h2>Çfarë dëshiron të bësh?</h2><button onClick={() => onPage("post-job")}><span className="shortcut-icon shortcut-blue"><Plus size={17} /></span><span><b>Publiko një mundësi</b><small>Gjej studentin e duhur</small></span><ArrowRight size={15} /></button><button onClick={() => onPage("candidates")}><span className="shortcut-icon shortcut-green"><Users size={17} /></span><span><b>Shiko kandidatët</b><small>6 përputhje të reja</small></span><ArrowRight size={15} /></button><div className="trust-reminder"><ShieldCheck size={16} /><span>Verifiko entitetin për t'u dalluar te studentët.</span><button onClick={() => onPage("profile")}>Verifiko</button></div></section></div>
    <section className="candidate-highlight panel"><div className="panel-heading"><div><span className="eyebrow">TALENT I PËRSHTATUR</span><h2>Kandidatë të sugjeruar</h2><p className="panel-subtitle">Studentë me aftësitë dhe orarin e duhur për ekipin tënd.</p></div><button className="text-link" onClick={() => onPage("candidates")}>Shiko kandidatët <ArrowRight size={14} /></button></div><CandidatePreview name="Arta Krasniqi" program="Shkenca Kompjuterike · Viti 2" skills={["Figma", "Komunikim", "IT bazik"]} score={94} /></section>
  </div>;
}

function BusinessJobs({ jobs, applications, onPost, onEdit, onDelete, onToggle }: { jobs: Job[]; applications: Application[]; onPost: () => void; onEdit: (job: Job) => void; onDelete: (id: string) => void; onToggle: (id: string) => void }) {
  return <div className="dashboard-page"><PageIntro eyebrow="MENAXHIMI I MUNDËSIVE" title="Shpalljet e mia" description="Publiko, përditëso dhe menaxho mundësitë e punës për studentë." action={<Button onClick={onPost}><Plus size={16} /> Publiko punë</Button>} />
    <div className="business-listings">{jobs.map((job) => <article className={`business-listing panel ${job.active === false ? "listing-inactive" : ""}`} key={job.id}><div className="listing-main"><div className={`company-logo company-${job.color}`}>{job.initials}</div><div><div className="listing-title-line"><h3>{job.title}</h3><Pill tone={job.active === false ? "gray" : "green"}>{job.active === false ? "Joaktive" : "Aktive"}</Pill></div><span>{job.location} · {job.type === "Mbyllur" ? "Part-time" : job.type} · Publikuar {job.posted.toLowerCase()}</span></div></div><div className="listing-stats"><div><b>{applications.filter((application) => application.jobId === job.id).length}</b><span>Aplikime</span></div><div><b>{job.days.length}</b><span>Ditë / javë</span></div><div><b>{job.salary}</b><span>Kompensimi</span></div></div><div className="listing-actions"><button onClick={() => onToggle(job.id)}>{job.active === false ? "Aktivizo" : "Çaktivizo"}</button><button onClick={() => onEdit(job)}>Ndrysho</button><button className="delete-action" onClick={() => { if (window.confirm(`A dëshiron ta fshish shpalljen “${job.title}”?`)) onDelete(job.id); }}>Fshi</button></div></article>)}{jobs.length === 0 && <div className="empty-state"><span><BriefcaseBusiness size={22} /></span><h3>Nuk ke shpallje ende</h3><p>Publiko mundësinë e parë për të gjetur studentin e duhur.</p><Button onClick={onPost}><Plus size={15} /> Publiko punë</Button></div>}</div>
  </div>;
}

function PostJobPage({ business, onSubmit }: { business: string; onSubmit: (job: Job) => void }) {
  return <div className="dashboard-page"><PageIntro eyebrow="PUNËSIMI I TALENTIT TË RI" title="Publiko një mundësi" description="Shpallja jote do të shfaqet te studentët që përputhen me orarin dhe aftësitë e kërkuara." /><div className="posting-layout"><JobForm business={business} onSubmit={onSubmit} /><aside className="posting-aside"><div className="posting-tip"><span><Sparkles size={17} /></span><h3>Shpallje që tërheqin talent</h3><p>Shpjego orarin qartë, përmend aftësitë që duhen dhe trego si mund të rritet studenti në këtë rol.</p><div><CheckCircle2 size={15} /> Orar i përshtatshëm për studentë</div><div><CheckCircle2 size={15} /> Përshkrim i qartë dhe miqësor</div><div><CheckCircle2 size={15} /> Pagë dhe lokacion transparent</div></div><div className="posting-trust"><ShieldCheck size={18} /><b>Ndërto besim</b><p>Bizneset e verifikuara marrin më shumë aplikime të përshtatshme.</p><span>Verifikimi është falas.</span></div></aside></div></div>;
}

function JobForm({ business, existing, onSubmit }: { business: string; existing?: Job | null; onSubmit: (job: Job) => void }) {
  const [title, setTitle] = useState(existing?.title ?? "");
  const [description, setDescription] = useState(existing?.description ?? "");
  const [category, setCategory] = useState(existing?.category ?? "Teknologji");
  const [location, setLocation] = useState(existing?.location ?? "Prishtinë");
  const [salary, setSalary] = useState(existing?.salary ?? "");
  const [hours, setHours] = useState(existing?.hours ?? "15:00–19:00");
  const [skills, setSkills] = useState(existing?.skills.join(", ") ?? "");
  const [days, setDays] = useState<string[]>(existing?.days ?? ["Hënë", "Martë", "Mërkurë", "Enjte", "Premte"]);
  const [type, setType] = useState(existing?.type === "Mbyllur" ? "Part-time" : existing?.type ?? "Part-time");
  const [error, setError] = useState("");
  const toggleDay = (day: string) => setDays((prev) => prev.includes(day) ? prev.filter((item) => item !== day) : [...prev, day]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !description.trim() || !salary.trim() || !skills.trim() || days.length === 0) { setError("Plotëso të gjitha fushat e kërkuara dhe zgjidh së paku një ditë."); return; }
    const companyInitials = business.split(" ").slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    onSubmit({ id: existing?.id ?? `custom-${Date.now()}`, title: title.trim(), company: business, initials: companyInitials, category, location, salary: salary.trim(), hours, days, type, skills: skills.split(",").map((item) => item.trim()).filter(Boolean), field: category, description: description.trim(), verified: false, color: existing?.color ?? "blue", posted: existing?.posted ?? "Sot", active: existing?.active ?? true });
  };
  return <form className="panel job-form" onSubmit={submit}><div className="job-form-section"><h2><span>01</span> Detajet e mundësisë</h2><label>Titulli i punës<input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="p.sh. Asistent/e i marketingut" /></label><label>Përshkrimi i punës<textarea required rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Përshkruaj rolin, ekipin dhe çfarë do të mësojë studenti..." /></label><div className="form-row"><label>Kategoria<select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label><label>Lokacioni<select value={location} onChange={(e) => setLocation(e.target.value)}>{cities.slice(1).map((city) => <option key={city}>{city}</option>)}</select></label></div></div>
    <div className="job-form-section"><h2><span>02</span> Orari dhe kompensimi</h2><div className="form-row"><label>Orari<select value={hours} onChange={(e) => setHours(e.target.value)}>{["08:00–12:00", "09:00–13:00", "12:00–16:00", "13:00–17:00", "14:00–18:00", "15:00–19:00", "16:00–20:00", "17:00–21:00", "14:00–22:00"].map((item) => <option key={item}>{item}</option>)}</select></label><label>Tipi i punës<select value={type} onChange={(e) => setType(e.target.value)}><option>Part-time</option><option>Fleksibile</option><option>Fundjavë</option><option>Praktikë</option></select></label></div><label>Ditët e punës</label><div className="day-picker">{weekdays.map((day) => <button type="button" className={days.includes(day) ? "day-picked" : ""} onClick={() => toggleDay(day)} key={day}>{day.slice(0, 3)}</button>)}</div><div className="form-row"><label>Paga / kompensimi<input required value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="p.sh. €5 / orë ose €300 / muaj" /></label><label>Aftësitë e kërkuara <span className="label-hint">Ndaji me presje</span><input required value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Komunikim, Excel..." /></label></div></div>
    <div className="job-form-section job-form-final"><h2><span>03</span> Përvoja</h2><label>Përvoja e kërkuar<select><option>Nuk kërkohet — trajnim ofrohet</option><option>0–1 vit</option><option>1–2 vite</option><option>2+ vite</option></select></label><div className="verified-hint"><ShieldCheck size={16} /><span>Biznesi yt nuk është i verifikuar ende. Kjo shpallje do të shfaqet si e paverifikuar.</span></div>{error && <div className="form-error">{error}</div>}<div className="job-form-actions"><span><ShieldCheck size={14} /> Mund ta ndryshosh shpalljen kurdo.</span><Button type="submit">{existing ? "Ruaj ndryshimet" : "Publiko shpalljen"} <ArrowRight size={15} /></Button></div></div></form>;
}

type CandidateData = { name: string; initials: string; program: string; year: string; city: string; skills: string[]; hours: string; color: string };
const candidatePool: CandidateData[] = [
  { name: "Arta Krasniqi", initials: "AK", program: "Shkenca Kompjuterike", year: "Viti 2", city: "Prishtinë", skills: ["Figma", "Komunikim", "IT bazik"], hours: "24h / javë", color: "blue" },
  { name: "Luan Berisha", initials: "LB", program: "Ekonomi", year: "Viti 3", city: "Prishtinë", skills: ["Excel", "Analizë", "Anglisht"], hours: "20h / javë", color: "green" },
  { name: "Drita Hoxha", initials: "DH", program: "Marketing Digjital", year: "Viti 2", city: "Prizren", skills: ["Canva", "Rrjete sociale", "Shkrim"], hours: "18h / javë", color: "violet" },
  { name: "Arben Gashi", initials: "AG", program: "Matematikë", year: "Viti 3", city: "Prishtinë", skills: ["Matematikë", "Komunikim", "Mësimdhënie"], hours: "16h / javë", color: "orange" },
];
function CandidatesPage({ jobs, applications, onStatus }: { jobs: Job[]; applications: Application[]; onStatus: (id: string, status: ApplicationStatus) => void }) {
  const [selected, setSelected] = useState("Të gjithë");
  const ownJobs = jobs.filter((job) => job.company === demoBusiness.business || !job.id.startsWith("job-"));
  const candidates = candidatePool.filter((candidate) => selected === "Të gjithë" || candidate.city === selected);
  return <div className="dashboard-page"><PageIntro eyebrow="GJEJ NJERËZIT E DUHUR" title="Kandidatët" description="Studentë të përputhur me kërkesat dhe orarin e shpalljeve të tua." action={<div className="candidate-filter"><MapPin size={15} /><select value={selected} onChange={(e) => setSelected(e.target.value)}><option>Të gjithë</option>{cities.slice(1).map((city) => <option key={city}>{city}</option>)}</select></div>} />
    <div className="candidate-intro-banner"><Sparkles size={17} /><span>6 studentë përputhen me shpalljet e tua. Përputhja merr parasysh aftësitë, fushën e studimit, lokacionin dhe kohën e lirë.</span></div>
    <div className="candidate-list">{candidates.map((candidate) => {
      const topJob = [...ownJobs].map((job) => ({ job, score: compatibility(job, { ...demoStudent, name: candidate.name, program: candidate.program, location: candidate.city, skills: candidate.skills }, initialSchedule) })).sort((a, b) => b.score - a.score)[0];
      const app = applications.find((application) => application.jobId === topJob?.job.id);
      return <article className="candidate-card panel" key={candidate.name}><div className="candidate-card-main"><div className={`candidate-avatar candidate-${candidate.color}`}>{candidate.initials}</div><div className="candidate-info"><div className="candidate-name-line"><h3>{candidate.name}</h3><Pill tone="green"><span className="pill-dot" /> E disponueshme</Pill></div><p>{candidate.program} · {candidate.year}</p><div className="candidate-profile-meta"><span><MapPin size={13} />{candidate.city}</span><span><Clock3 size={13} />{candidate.hours}</span></div><div className="job-card-tags">{candidate.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="candidate-score"><div className="score-orb"><b>{topJob?.score ?? 72}%</b></div><span>Përputhje</span></div></div><div className="candidate-card-bottom"><span>{topJob ? <>Përputhja më e mirë: <b>{topJob.job.title}</b></> : "Përputhje sipas profilit dhe orarit"}</span><div>{app ? <select className="status-select" value={app.status} onChange={(e) => onStatus(app.id, e.target.value as ApplicationStatus)} aria-label="Ndrysho statusin"><option>Në pritje</option><option>Në shqyrtim</option><option>Intervistë</option><option>Pranuar</option><option>Refuzuar</option></select> : <button className="candidate-contact" onClick={() => window.alert(`Ftesa për ${candidate.name} u dërgua në demo.`)}><MessageCircle size={14} /> Fto për bisedë</button>}<button className="candidate-details" onClick={() => window.alert(`${candidate.name}\n${candidate.program} · ${candidate.city}\nAftësitë: ${candidate.skills.join(", ")}\nDisponueshmëria: ${candidate.hours}`)}>Shiko profilin <ArrowRight size={14} /></button></div></div></article>;
    })}</div>
    <div className="candidate-trust-note"><ShieldCheck size={16} /> Profilet e studentëve shfaqen vetëm pasi kanë zgjedhur të jenë të dukshme për entitetet.</div>
  </div>;
}
function CandidatePreview({ name, program, skills, score }: { name: string; program: string; skills: string[]; score: number }) {
  return <div className="candidate-preview"><div className="candidate-avatar candidate-blue">AK</div><div className="candidate-preview-info"><b>{name}</b><span>{program}</span><div className="job-card-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="candidate-preview-score"><b>{score}%</b><span>përputhje</span></div><button className="row-arrow" aria-label="Shiko kandidatët"><ArrowRight size={16} /></button></div>;
}
