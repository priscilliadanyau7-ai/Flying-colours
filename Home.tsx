import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Crown,
  FileQuestion,
  Flame,
  Headphones,
  Home as House,
  LockKeyhole,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  UsersRound,
  Video,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

type Section = "Home" | "Past questions" | "Quick quiz" | "Community" | "My progress" | "Profile" | "Admin setup";
type Exam = "JAMB" | "WAEC" | "NECO";

const exams: { name: Exam; title: string; meta: string; color: string; icon: string }[] = [
  { name: "JAMB", title: "JAMB UTME", meta: "Practice by subject", color: "mint", icon: "J" },
  { name: "WAEC", title: "WAEC WASSCE", meta: "Build exam confidence", color: "peach", icon: "W" },
  { name: "NECO", title: "NECO SSCE", meta: "Stay ahead of the curve", color: "lavender", icon: "N" },
];

const demoQuestions = [
  { exam: "JAMB" as Exam, subject: "English Language", year: 2024, text: "Choose the option nearest in meaning to the word 'meticulous'.", options: ["Careless", "Thorough", "Hasty", "Ordinary"], answer: 1 },
  { exam: "WAEC" as Exam, subject: "Biology", year: 2023, text: "Which cell structure is primarily responsible for releasing energy during respiration?", options: ["Ribosome", "Mitochondrion", "Vacuole", "Cell wall"], answer: 1 },
  { exam: "NECO" as Exam, subject: "Mathematics", year: 2022, text: "If 3x − 5 = 16, what is the value of x?", options: ["5", "6", "7", "8"], answer: 2 },
  { exam: "JAMB" as Exam, subject: "Chemistry", year: 2021, text: "At standard conditions, one mole of any gas occupies approximately…", options: ["2.24 dm³", "22.4 dm³", "224 dm³", "0.224 dm³"], answer: 1 },
];

const nav: { section: Section; icon: LucideIcon }[] = [
  { section: "Home", icon: House },
  { section: "Past questions", icon: BookOpen },
  { section: "Quick quiz", icon: Zap },
  { section: "Community", icon: MessageCircle },
  { section: "My progress", icon: Trophy },
];

function Brand() {
  return <div className="brand-lockup"><div className="brand-mark"><Sparkles size={19} strokeWidth={2.6} /></div><div><span className="brand-name">flying colours</span><span className="brand-caption">YOUR STUDY COMPANION</span></div></div>;
}

function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export default function Home() {
  const auth = useAuth();
  const [section, setSection] = useState<Section>("Home");
  const [selectedExam, setSelectedExam] = useState<Exam>("JAMB");
  const [selectedYear, setSelectedYear] = useState("2024");
  const [search, setSearch] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [modal, setModal] = useState<"premium" | "entry" | "profile" | "feeEdit" | null>(null);
  const [entryFee, setEntryFee] = useState("");
  const [feeSaved, setFeeSaved] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [subject, setSubject] = useState("All subjects");

  const currentQuestion = demoQuestions[quizIndex % demoQuestions.length];
  const filteredQuestions = useMemo(() => demoQuestions.filter((q) => q.exam === selectedExam && (subject === "All subjects" || q.subject === subject) && String(q.year) === selectedYear && q.text.toLowerCase().includes(search.toLowerCase())), [selectedExam, selectedYear, subject, search]);
  const subjects = Array.from(new Set(demoQuestions.filter(q => q.exam === selectedExam).map(q => q.subject)));

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }
  function joinQuiz() {
    if (!feeSaved || !entryFee || Number(entryFee) <= 0) {
      setModal("entry");
      return;
    }
    notify("Payments are not connected yet. No charge was made and entry was not granted.");
  }
  function chooseSection(next: Section) {
    if (next === "Quick quiz") { joinQuiz(); return; }
    setSection(next);
    setMobileNav(false);
    setChosen(null);
    setAnswered(false);
  }
  function chooseAnswer(index: number) {
    if (answered) return;
    setChosen(index);
    setAnswered(true);
  }

  const userName = auth.user?.name?.split(" ")[0] || "there";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <Brand />
        <div className="nav-label">STUDY SPACE</div>
        <nav className="main-nav">
          {nav.map(({ section: item, icon: Icon }) => <button key={item} className={`nav-item ${section === item ? "active" : ""}`} onClick={() => chooseSection(item)}><Icon size={18} /><span>{item}</span>{item === "Quick quiz" && <span className="nav-new">NEW</span>}</button>)}
        </nav>
        <div className="sidebar-spacer" />
        <div className="premium-mini"><div className="premium-mini-icon"><Crown size={17} /></div><div><strong>Unlock more</strong><p>Make every study hour count.</p></div><button aria-label="View premium" onClick={() => setModal("premium")}><ArrowRight size={16} /></button></div>
        <button className={`nav-item ${section === "Profile" ? "active" : ""}`} onClick={() => chooseSection("Profile")}><UserRound size={18} /><span>My profile</span></button>
        <div className="sidebar-user"><div className="avatar">{auth.user?.name?.charAt(0)?.toUpperCase() || "F"}</div><div className="sidebar-user-copy"><strong>{auth.user?.name || "Guest learner"}</strong><span>{auth.isAuthenticated ? "Free plan" : "Preview mode"}</span></div><button className="icon-button" title="Admin setup" onClick={() => { setSection("Admin setup"); }}><Settings2 size={17} /></button></div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileNav(true)}><Menu size={21} /></button>
          <div className="breadcrumb">Study space <ChevronRight size={14} /> <strong>{section}</strong></div>
          <div className="top-actions"><div className="streak"><span className="streak-flame"><Flame size={16} fill="currentColor" /></span><strong>3</strong><span>day sample streak</span></div><button className="icon-button notification-button" aria-label="Notifications" onClick={() => notify("You’re all caught up!")}><Bell size={19} /><i /></button>{auth.isAuthenticated ? <button className="top-profile" onClick={() => setModal("profile")}><span className="avatar avatar-small">{auth.user?.name?.charAt(0)?.toUpperCase() || "F"}</span><ChevronDown size={14} /></button> : <button className="login-button" onClick={() => startLogin()}>Sign in <ArrowRight size={15} /></button>}</div>
        </header>

        <div className="page-content">
          {section === "Home" && <>
            <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div><h1>Let’s make today <span>count{userName === "there" ? "." : `, ${userName}.`}</span></h1><p className="welcome-sub">A little practice goes a long way. Pick up where you left off.</p></div><div className="week-pill"><span className="week-dot" /> DEMO WEEK <ChevronDown size={14} /></div></section>

            <section className="hero-panel">
              <div className="hero-copy"><Badge tone="dark"><Sparkles size={12} /> YOUR DAILY STUDY PLAN</Badge><h2>Ready to put your<br />knowledge to the test?</h2><p>Try four sample questions. Get a clearer picture of what you know.</p><button className="button-lime" onClick={joinQuiz}>Start a quick quiz <ArrowRight size={17} /></button><div className="hero-note"><Clock3 size={14} /> 4 sample questions · no timer</div></div>
              <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-sun"><Sparkles size={35} /></div><div className="floating-card card-paper"><div className="paper-top"><span>SAMPLE PROGRESS</span><MoreHorizontal size={16} /></div><div className="paper-score">72<span>%</span></div><div className="paper-bar"><i /></div><div className="paper-foot"><span>This week</span><span className="paper-up"><ArrowUpRight size={13} /> 12%</span></div></div><div className="floating-card card-check"><div className="check-mark"><Check size={17} /></div><div><strong>Nice work!</strong><span>3 day streak</span></div></div><span className="sparkle s-one">✳</span><span className="sparkle s-two">✦</span><span className="sparkle s-three">✧</span></div>
            </section>

            <div className="sample-data-label"><Sparkles size={12} /> SAMPLE DASHBOARD DATA · NOT SAVED TO AN ACCOUNT</div><section className="stats-strip"><div className="stat-cell"><div className="stat-icon stat-green"><BookOpen size={18} /></div><div><span>DEMO · QUESTIONS ANSWERED</span><strong>128</strong></div><small><ArrowUpRight size={13} /> 18 this week</small></div><div className="stat-cell"><div className="stat-icon stat-yellow"><Trophy size={18} /></div><div><span>DEMO · ACCURACY RATE</span><strong>76%</strong></div><small><ArrowUpRight size={13} /> 4% this week</small></div><div className="stat-cell"><div className="stat-icon stat-lilac"><Clock3 size={18} /></div><div><span>DEMO · STUDY TIME</span><strong>6.5 hrs</strong></div><small>This week</small></div></section>

            <section className="section-heading"><div><span className="eyebrow muted-eyebrow">CHOOSE YOUR PATH</span><h2>What are you preparing for?</h2></div><button className="text-link" onClick={() => chooseSection("Past questions")}>Browse all <ArrowRight size={15} /></button></section>
            <section className="exam-grid">{exams.map((exam) => <button key={exam.name} className={`exam-card exam-${exam.color}`} onClick={() => { setSelectedExam(exam.name); setSection("Past questions"); }}><div className="exam-card-top"><span className="exam-symbol">{exam.icon}</span><span className="exam-arrow"><ArrowUpRight size={17} /></span></div><span className="exam-name">{exam.title}</span><span className="exam-meta">{exam.meta}</span><span className="exam-card-bottom"><Badge tone="light">PAST QUESTIONS</Badge><span className="exam-subjects">Explore <ArrowRight size={14} /></span></span></button>)}</section>

            <section className="bottom-grid"><div className="continue-panel"><div className="section-heading compact"><div><span className="eyebrow muted-eyebrow">PICK UP THE PACE</span><h2>Continue learning</h2></div><button className="dots-button" onClick={() => notify("Your study plan is up to date.")}><MoreHorizontal size={19} /></button></div><div className="continue-item"><div className="subject-icon chemistry">C</div><div className="continue-info"><strong>Chemistry</strong><span>JAMB · 2024 question practice</span><div className="progress-line"><i style={{ width: "62%" }} /></div></div><div className="continue-percent">62%</div><button className="round-arrow" onClick={() => { setSelectedExam("JAMB"); setSection("Past questions"); }}> <ArrowRight size={16} /></button></div><div className="continue-item"><div className="subject-icon english">E</div><div className="continue-info"><strong>English Language</strong><span>JAMB · 2023 question practice</span><div className="progress-line"><i style={{ width: "34%" }} /></div></div><div className="continue-percent">34%</div><button className="round-arrow" onClick={() => { setSelectedExam("JAMB"); setSection("Past questions"); }}> <ArrowRight size={16} /></button></div></div>
              <div className="challenge-panel"><div className="challenge-top"><div className="challenge-icon"><Trophy size={18} /></div><Badge tone="coral">COMING SOON</Badge></div><h3>Think you’ve got what it takes?</h3><p>Quiz battles and exciting prizes are on the way. Entry fee will be set by the admin.</p><button className="button-outline" onClick={joinQuiz}>Explore competitions <ArrowRight size={15} /></button><div className="challenge-decoration">✳</div></div></section>
            <div className="demo-disclaimer"><CircleHelp size={15} /><span>Sample dashboard and demonstration questions. Past-paper content, accounts, payments, and competitions need real data and service setup.</span></div>
          </>}

          {section === "Past questions" && <section className="feature-view"><div className="eyebrow"><BookOpen size={14} /> THE QUESTION LIBRARY</div><h1>Past questions, <span>your way.</span></h1><p className="welcome-sub">Choose an exam, narrow it down, and practise at your own pace.</p><div className="library-toolbar"><div className="exam-tabs">{(["JAMB", "WAEC", "NECO"] as Exam[]).map(exam => <button key={exam} className={selectedExam === exam ? "selected" : ""} onClick={() => { setSelectedExam(exam); setSubject("All subjects"); }}>{exam}</button>)}</div><label className="search-field"><Search size={17} /><input aria-label="Search questions" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search topics or questions" /></label></div><div className="filter-row"><label><span>YEAR</span><select value={selectedYear} onChange={e => setSelectedYear(e.target.value)}>{Array.from({ length: 9 }, (_, i) => 2026 - i).map(year => <option key={year}>{year}</option>)}</select></label><label><span>SUBJECT</span><select value={subject} onChange={e => setSubject(e.target.value)}><option>All subjects</option>{subjects.map(item => <option key={item}>{item}</option>)}</select></label><div className="library-count"><FileQuestion size={16} /> {filteredQuestions.length} demo questions available</div></div><div className="content-note"><CircleHelp size={16} /><span>These are original demonstration questions—not official WAEC, NECO, or JAMB past-paper questions. Verified question-bank content has not been loaded yet.</span></div><div className="question-list">{filteredQuestions.length ? filteredQuestions.map((question, i) => <article className="question-card" key={`${question.exam}-${question.subject}-${question.year}`}><div className="question-meta"><Badge tone="green">{question.exam}</Badge><span>{question.subject}</span><span>·</span><span>{question.year}</span><span className="question-demo">DEMO</span></div><h3>{String(i + 1).padStart(2, "0")} <span>{question.text}</span></h3><button className="text-link" onClick={() => { setQuizIndex(demoQuestions.indexOf(question)); joinQuiz(); }}>Practise this question <ArrowRight size={15} /></button></article>) : <div className="empty-state"><Search size={24} /><strong>No demo questions match these filters</strong><span>Try a different year or subject.</span></div>}</div></section>}

          {section === "Quick quiz" && <section className="feature-view quiz-view"><button className="back-link" onClick={() => chooseSection("Home")}><ChevronLeft size={16} /> Back to dashboard</button><div className="quiz-kicker"><Badge tone="green">{currentQuestion.exam}</Badge><span>{currentQuestion.subject}</span><span>·</span><span>Practice set</span><Badge tone="neutral">DEMO QUESTION</Badge></div><h1>Quick quiz</h1><p className="welcome-sub">A little practice, a lot more confidence.</p><div className="quiz-progress-head"><span>SAMPLE QUESTION {quizIndex + 1} <span className="soft-text">OF {demoQuestions.length}</span></span><span>ABOUT 5 MINUTES</span></div><div className="quiz-progress"><i style={{ width: `${((quizIndex % demoQuestions.length) + 1) / demoQuestions.length * 100}%` }} /></div><article className="quiz-card"><div className="quiz-card-head"><span>QUESTION {String(quizIndex + 1).padStart(2, "0")}</span><span>Untimed practice</span></div><h2>{currentQuestion.text}</h2><div className="answer-options">{currentQuestion.options.map((option, index) => { const isCorrect = index === currentQuestion.answer; const isWrong = answered && chosen === index && !isCorrect; return <button key={option} onClick={() => chooseAnswer(index)} className={`answer-option ${answered && isCorrect ? "answer-correct" : ""} ${isWrong ? "answer-wrong" : ""} ${chosen === index && !answered ? "answer-selected" : ""}`}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{answered && isCorrect && <CheckCircle2 size={18} />}{isWrong && <X size={18} />}</button>; })}</div>{answered && <div className={`answer-feedback ${chosen === currentQuestion.answer ? "feedback-good" : "feedback-review"}`}><strong>{chosen === currentQuestion.answer ? "You got it!" : "Not quite—keep going."}</strong><span>{chosen === currentQuestion.answer ? "Great work. Keep that momentum going." : `The correct answer is ${String.fromCharCode(65 + currentQuestion.answer)}. Review this topic and try again.`}</span></div>}<div className="quiz-footer"><span><ShieldCheck size={15} /> Learning mode · Your progress is for practice</span><button className="button-primary" disabled={!answered} onClick={() => { setQuizIndex((quizIndex + 1) % demoQuestions.length); setChosen(null); setAnswered(false); }}>Next question <ArrowRight size={16} /></button></div></article><div className="content-note"><CircleHelp size={16} /><span>Demonstration quiz only. Questions are not represented as official past-paper content. Progress is displayed for demo purposes and is not saved to an account.</span></div></section>}

          {section === "Community" && <section className="feature-view"><div className="eyebrow"><UsersRound size={14} /> LEARN BETTER TOGETHER</div><h1>Your study <span>community.</span></h1><p className="welcome-sub">Connect with fellow learners, share a win, and stay motivated.</p><div className="social-grid"><article className="social-card"><div className="social-card-head"><div className="social-icon"><MessageCircle size={19} /></div><Badge tone="green">ALL LEARNERS</Badge></div><h2>Community chat</h2><p>Chat with other learners and swap study tips.</p><button className="button-outline" onClick={() => notify("Chat service is not connected yet. No message was sent.")}>Open chat <ArrowRight size={15} /></button><div className="setup-caption">Messaging setup required</div></article><article className="social-card premium-social"><div className="social-card-head"><div className="social-icon"><Crown size={19} /></div><Badge tone="gold">PREMIUM</Badge></div><h2>Groups & communities</h2><p>Create a study group, find your people, and prepare together.</p><button className="button-outline" onClick={() => setModal("premium")}>Explore premium <ArrowRight size={15} /></button><div className="setup-caption">Group service not connected</div></article><article className="social-card"><div className="social-card-head"><div className="social-icon social-purple"><Video size={19} /></div><Badge tone="gold">PREMIUM</Badge></div><h2>Share your study wins</h2><p>Post photos and videos to celebrate progress and encourage others.</p><button className="button-outline" onClick={() => notify("Media posts are not available until storage and moderation are set up.")}><Plus size={15} /> Create a post</button><div className="setup-caption">Media and moderation setup required</div></article><article className="social-card"><div className="social-card-head"><div className="social-icon"><Sparkles size={19} /></div><Badge tone="green">INVITE & EARN</Badge></div><h2>Bring a study buddy</h2><p>Refer a friend. When they upgrade to Premium, you’ll receive a referral gift.</p><button className="button-outline" onClick={() => notify("Referral links and reward tracking are not connected yet. No referral was recorded.")}>View referral details <ArrowRight size={15} /></button><div className="setup-caption">Referral links and gift fulfilment not active</div></article><article className="social-card challenge-social"><div className="social-card-head"><div className="social-icon"><Trophy size={19} /></div><Badge tone="coral">ENTRY FEE REQUIRED</Badge></div><h2>Quiz competitions</h2><p>Test your skills. Top three players can win prizes when competitions launch.</p><button className="button-outline" onClick={joinQuiz}>View entry details <ArrowRight size={15} /></button><div className="setup-caption">{feeSaved ? `Admin-set entry price: ₦${Number(entryFee).toLocaleString()}` : "Entry price has not been set"}</div></article></div></section>}

          {section === "My progress" && <section className="feature-view"><div className="eyebrow"><Trophy size={14} /> EVERY STEP FORWARD COUNTS</div><h1>Look how far <span>you’ve come.</span></h1><p className="welcome-sub">Your study momentum, one practice session at a time.</p><div className="content-note progress-demo-note"><CircleHelp size={16} /><span>Sample analytics only. These figures are not this learner’s saved results.</span></div><div className="progress-summary"><div className="progress-score-card"><span>DEMO · OVERALL ACCURACY</span><strong>76<span>%</span></strong><div className="trend-positive"><ArrowUpRight size={15} /> 4% more than last week</div><div className="score-dots"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><small>YOUR LAST 5 WEEKS</small></div><div className="progress-details"><div className="section-heading compact"><div><span className="eyebrow muted-eyebrow">SUBJECT BREAKDOWN</span><h2>Growing stronger</h2></div><button className="select-period" onClick={() => notify("Showing your sample weekly progress.")}>This week <ChevronDown size={14} /></button></div>{[{ name: "English Language", pct: 82, color: "green" }, { name: "Mathematics", pct: 68, color: "yellow" }, { name: "Chemistry", pct: 74, color: "purple" }, { name: "Biology", pct: 57, color: "coral" }].map(item => <div className="subject-progress" key={item.name}><div><span>{item.name}</span><strong>{item.pct}%</strong></div><div className={`wide-progress ${item.color}`}><i style={{ width: `${item.pct}%` }} /></div></div>)}</div></div><div className="content-note"><CircleHelp size={16} /><span>Progress shown is sample data for this demo. Sign-in, saved attempts, and personal analytics are not connected yet.</span></div></section>}

          {section === "Profile" && <section className="feature-view"><div className="eyebrow"><UserRound size={14} /> YOUR LEARNER PROFILE</div><h1>A little about <span>you.</span></h1><p className="welcome-sub">Your details help make your study space yours.</p><div className="profile-panel"><div className="profile-big-avatar">{auth.user?.name?.charAt(0)?.toUpperCase() || "F"}</div><div className="profile-main"><h2>{auth.user?.name || "Guest learner"}</h2><p>{auth.user?.email || "Sign in to connect your learner profile."}</p><Badge tone="green">{auth.isAuthenticated ? "FREE LEARNER" : "PREVIEW PROFILE"}</Badge></div><button className="button-outline" onClick={() => auth.isAuthenticated ? notify("Profile editing and image storage are not connected yet.") : startLogin()}>{auth.isAuthenticated ? "Edit profile" : "Sign in to save profile"}</button><div className="profile-fields"><label>Full name<input defaultValue={auth.user?.name || ""} placeholder="Your name" disabled /></label><label>Bio<input placeholder="What are you studying for?" disabled /></label><div className="content-note"><CircleHelp size={16} /><span>Profile photo upload, bio-data editing, saved profile, and password-change OTP delivery require connected account, storage, and email/SMS services; they are not active.</span></div></div></div></section>}

          {section === "Admin setup" && <section className="feature-view"><div className="eyebrow"><Settings2 size={14} /> ADMIN CONTROL CENTRE</div><h1>App <span>settings.</span></h1><p className="welcome-sub">Configure pricing and review your learning community.</p><div className="admin-warning"><LockKeyhole size={18} /><div><strong>Admin access is not configured.</strong><span>This preview does not verify administrator identity. Changes here are demonstration-only and are not saved or applied to users.</span></div></div><div className="admin-grid"><article className="admin-card"><div className="admin-card-icon"><Settings2 size={18} /></div><Badge tone="coral">REQUIRED</Badge><h2>Quiz & competition entry fee</h2><p>Set a separate amount students must pay before joining any quiz or competition. Premium does not waive this fee.</p><div className="admin-setting-value">{feeSaved ? `₦${Number(entryFee).toLocaleString()}` : "Not set"}</div><button className="button-outline" onClick={() => setModal("feeEdit")}>{feeSaved ? "Edit demo price" : "Set demo price"} <ArrowRight size={15} /></button><div className="setup-caption">Demo only · not persisted or charged</div></article><article className="admin-card"><div className="admin-card-icon"><Crown size={18} /></div><Badge tone="gold">PREMIUM PLAN</Badge><h2>Premium subscription</h2><p>Premium membership is separate from per-quiz entry payment.</p><div className="admin-setting-value">₦1,500</div><button className="button-outline" onClick={() => notify("Premium price shown for preview; checkout and entitlement are not connected.")}>Review plan <ArrowRight size={15} /></button><div className="setup-caption">Payment provider setup required</div></article><article className="admin-card"><div className="admin-card-icon"><ShieldCheck size={18} /></div><Badge tone="neutral">PAYMENT SETTLEMENT</Badge><h2>Payment account</h2><p>Configure settlement details securely with the payment provider. Do not store bank details in this preview.</p><button className="button-outline" onClick={() => notify("No settlement details stored. Configure the payment provider securely before launch.")}>Provider setup <ArrowRight size={15} /></button></article><article className="admin-card"><div className="admin-card-icon"><ArrowUpRight size={18} /></div><Badge tone="neutral">ANALYTICS</Badge><h2>Student activity</h2><p>See signups, practice activity, upgrades, and competition participation after analytics are connected.</p><button className="button-outline" onClick={() => notify("Analytics are sample UI only; no learner activity is stored.")}>View dashboard <ArrowRight size={15} /></button></article></div></section>}

          <footer className="page-footer"><span>© 2026 Flying Colours</span><span>Study smart. Go further.</span><button onClick={() => notify("Help centre is being prepared.")}><Headphones size={14} /> Need help?</button></footer>
        </div>
      </main>

      <nav className="mobile-bottom-nav" aria-label="Primary navigation">{nav.map(({ section: item, icon: Icon }) => <button key={item} className={section === item ? "mobile-nav-active" : ""} onClick={() => chooseSection(item)}><Icon size={17} /><span>{item === "Past questions" ? "Questions" : item === "Quick quiz" ? "Quiz" : item === "My progress" ? "Progress" : item}</span></button>)}</nav>
      {modal === "premium" && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(null); }}><section className="modal-card"><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={19} /></button><div className="modal-mark"><Crown size={21} /></div><Badge tone="gold">FLYING COLOURS PREMIUM</Badge><h2>Go further with Premium.</h2><p>More past questions, quiz competitions, media posts, and your own study groups and communities.</p><div className="price-row"><strong>₦1,500</strong><span>/ plan price<br />payment period to be confirmed</span></div><div className="plan-comparison"><div><strong>FREE</strong><span>Browse the basic study catalog</span><span>Practice after paid entry is configured</span><span>Student chat access</span></div><div><strong>PREMIUM · ₦1,500</strong><span>More past questions</span><span>Competitions, games, and referral gifts</span><span>Photo/video posts and groups</span></div></div><div className="entry-separation"><ShieldCheck size={17} /><span>Quiz and competition entry still requires a separate payment set by the admin.</span></div><button className="button-primary modal-action" onClick={() => { setModal(null); notify("Checkout is not connected. No payment was taken and Premium was not activated."); }}>Continue to premium <ArrowRight size={16} /></button><small className="modal-disclaimer">Preview only · checkout and premium access are not active</small></section></div>}
      {modal === "entry" && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(null); }}><section className="modal-card modal-admin"><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={19} /></button><div className="modal-mark modal-coral"><LockKeyhole size={21} /></div><Badge tone="coral">PAID ENTRY REQUIRED</Badge><h2>Entry price not active.</h2><p>Every quiz and competition requires a separate entry payment. An admin must set the price before anyone can join.</p><div className="entry-current">{feeSaved ? <>Preview price: <strong>₦{Number(entryFee).toLocaleString()}</strong></> : <>Current setting: <strong>Not set</strong></>}</div><button className="button-primary modal-action" onClick={() => { setModal(null); setSection("Admin setup"); }}>Go to admin setup <ArrowRight size={16} /></button><small className="modal-disclaimer">Payments and administrator verification are not connected in this preview.</small></section></div>}
      {modal === "feeEdit" && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(null); }}><section className="modal-card modal-admin"><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={19} /></button><div className="modal-mark modal-coral"><Settings2 size={21} /></div><Badge tone="coral">DEMO ADMIN SETTING</Badge><h2>Set the entry price.</h2><p>Every quiz and competition requires this fee before a learner can join. This is separate from the ₦1,500 premium plan.</p><label className="fee-input-label">ENTRY PRICE IN NAIRA<div className="fee-input-wrap"><span>₦</span><input type="number" min="1" step="1" inputMode="numeric" value={entryFee} onChange={e => setEntryFee(e.target.value)} placeholder="e.g. 500" /></div></label><button className="button-primary modal-action" disabled={!entryFee || Number(entryFee) <= 0} onClick={() => { setFeeSaved(true); setModal(null); notify("Demo price saved for this page only. It is not persisted or charged."); }}>{feeSaved ? "Save demo price" : "Set demo price"} <ArrowRight size={16} /></button><small className="modal-disclaimer">Preview only · admin identity is not verified · setting resets on refresh</small></section></div>}
      {modal === "profile" && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(null); }}><section className="modal-card modal-small"><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={19} /></button><div className="profile-big-avatar profile-avatar-small">{auth.user?.name?.charAt(0)?.toUpperCase() || "F"}</div><h2>{auth.user?.name || "Guest learner"}</h2><p>{auth.user?.email || "Sign in to save your progress."}</p><button className="button-primary modal-action" onClick={() => auth.isAuthenticated ? (setModal(null), chooseSection("Profile")) : startLogin()}>{auth.isAuthenticated ? "View profile" : "Sign in with Manus"}<ArrowRight size={16} /></button></section></div>}
      {toast && <div className="toast-message"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}
