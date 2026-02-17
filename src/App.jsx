import React, { useState } from 'react';
import {
  Globe, ShoppingBag, Cpu, Menu, X,
  FileText, LogOut, Bell,
  Shield, Heart, UserPlus, CheckCircle,
  Briefcase, UserCheck, Vote, Key, Loader2, ArrowRight,
  Facebook, Instagram, Linkedin
} from 'lucide-react';

/* ── Identifiants admin ── */
const ADMIN_EMAIL    = "admin@ahrar.tn";
const ADMIN_PASSWORD = "Ahrar2025!";

const APP_NAME_AR = "أحرار الوطن";
const APP_NAME_FR = "Les Libres de la Nation";
const SLOGAN_AR   = "الالتزام الصادق";
const SLOGAN_FR   = "L'Engagement Sincère";

const USER_ASSETS = {
  logo:       "IMG_2993.png",
  main_image: "IMG_2726.png"
};

const LISTE_GOUVERNORATS = [
  "تونس","أريانة","بن عروس","منوبة","بنزرت","نابل","زغوان","باجة",
  "جندوبة","الكاف","سليانة","سوسة","المنستير","المهدية","صفاقس","القيروان",
  "القصرين","سيدي بوزيد","قابس","مدنين","تطاوين","قفصة","توزر","قبلي"
];

const CONTENT = {
  ar: {
    nav: ["الرئيسية","التشخيص","النظام الجديد","انضم إلينا"],
    heroTitleMain: "أحرار الوطن",
    heroTagline:   "أول ثورة سياسية رقمية",
    heroSubtitle:  "لسنا حزباً تقليدياً.. نحن منظومة حكم جديدة: الشعب يكتب برنامجه، يراقبه، ويحاسبه.",
    heroSlogan:    "الالتزام الصادق",
    ctaJoin:         "أنضم لأحرار الوطن",
    ctaWriteProgram: "نكتب برنامج جهتي",
    authBtn: "دخول المناضلين",
    login: {
      title:"فضاء المناضلين", subtitle:"الولوج الآمن للمنصة السيادية",
      idLabel:"المعرف أو البريد الإلكتروني", passLabel:"كلمة العبور",
      loginBtn:"تسجيل الدخول", googleBtn:"الدخول عبر جوجل",
      forgotPass:"نسيت كلمة العبور؟", error:"خطأ في الاتصال. يرجى التثبت من البيانات."
    },
    programTitle: "النظام الجديد - الشعب يحكم",
    programSectors: [
      { id:1, title:"1. برنامج جهوي تشاركي",           icon:Vote,       intro:"كل جهة تكتب برنامجها الرسمي:",         bullets:["مشاكل يحدّدها المواطنون وتصنّف حسب الأولوية","حلول من الميدان يصادق عليها بالتصويت العلني","متابعة التنفيذ مباشرة وشفافة","لوحة متابعة تفاعلية بمؤشرات الأداء"], punchlines:["الدولة تنفّذ إرادة الشعب ولا تفرض."] },
      { id:2, title:"2. ثورة رقمية كاملة للدولة",       icon:Cpu,        intro:"دولة رقمية = نهاية الإهانة الإدارية",   bullets:["حساب مواطن موحّد متصل بجميع الإدارات","لا ورق، لا طوابير، إشعارات مباشرة","تقييم علني للإدارات وأداء الموظفين","تتبّع كامل للموازنات عبر بلوك تشين"], punchlines:["الفساد يصبح مرئيًا وغير ممكن."] },
      { id:3, title:"3. الأمن: ذكي ومتقدم تقنيًا",     icon:Shield,     intro:"أمن شفاف واستباقي وقابل للقياس:",       bullets:["منصة PNSA: تحليل تنبؤي بالذكاء الاصطناعي","تطبيق الأمن 360°: تبليغ فوري","لوحة متابعة علنية لتقييم الفرق الأمنية","كاميرات جسدية للشرطة لضمان الشفافية"], punchlines:["الداخلية والمواطنون يحكمان معًا."] },
      { id:4, title:"4. الاقتصاد: تونس حلقة وصل 2035", icon:Globe,      intro:"تونس حلقة وصل استراتيجية لرؤية 2035:",  bullets:["منصات لوجستية ومناطق ابتكار رقمي","ممرات التجارة الإلكترونية","مشاريع جهوية بمشاركة المواطنين","طموح 2035: تحول رقمي شامل"], punchlines:["تونس تصبح مركزاً استراتيجياً."] },
      { id:5, title:"5. التشغيل والشباب",               icon:Briefcase,  intro:"تحويل البطالة إلى فرص:",                bullets:["قطب تشغيل رقمي جهوي","مطابقة ذكية بالذكاء الاصطناعي","تكوين سريع مع ضمان مشاركة النساء","الدولة محاسبة على النتائج"], punchlines:["البطالة مؤشر للمسؤولية السياسية."] },
      { id:6, title:"6. التجارة الإلكترونية bii3.com",  icon:ShoppingBag,intro:"bii3.com محرك التجارة التونسية:",       bullets:["سوق رقمية وطنية لجميع المنتجين","واجهة للمناطق المهمشة","تتبع كامل عبر البلوك تشين","تصدير رقمي آمن نحو الأسواق العالمية"], punchlines:["كل منتج تونسي سفير عالمي."] },
      { id:7, title:"7. الحوكمة والمسؤولية الجهوية",    icon:UserCheck,  intro:"المندوبون في خدمة المواطن:",             bullets:["تقييم علني بعدد الملفات المحَلَّة","رضا المواطنين معيار للبقاء في المنصب","مشاركة النساء في كافة التشاورات","تقارير حية على كل إجراء ميداني"], punchlines:["السلطة مرتبطة بالأداء الفعلي."] },
      { id:8, title:"8. المرأة: القلب النابض للتحول",   icon:Heart,      intro:"لا سيادة إلا بطاقة المرأة الكاملة:",   bullets:["تمثيل مضمون في المجالس المواطنة","وصول مباشر لـ bii3.com وتمويل مشاريعها","برامج إرشاد وقيادة رقمية","تطبيق للتبليغ وحماية الحقوق"], punchlines:["المرأة فاعلة ومتخذة قرار."] }
    ],
    finalCallTitle:   "« المواطنون في القيادة »",
    finalCallContent: "هذا الحراك للمواطنين الذين يريدون استعادة السلطة الحقيقية وتغيير جهتهم.",
    finalCallBullets: ["شارك في كتابة تاريخ جهتك.","كن فاعلًا في الثورة الرقمية."],
    finalCallBtn: "ابدأ الآن",
    formSuccess: "تم استلام طلبك بنجاح. تونس الغد تبدأ بك!",
    formTitle:   "طلب انضمام وصياغة البرنامج الجهوي",
    formLabels: {
      firstName:"الاسم", lastName:"اللقب", phone:"رقم الهاتف", email:"البريد الإلكتروني",
      gov:"الولاية", city:"المدينة", job:"المهنة", school:"المستوى الدراسي",
      needs:"احتياجات مدينتك", meeting:"المشاركة في الاجتماعات؟", yes:"نعم", no:"لا"
    },
    newsletter: { title:"النشرة الإخبارية", subtitle:"كن أول من يتلقى تحديثات الثورة الرقمية.", placeholder:"بريدك الإلكتروني", btn:"اشترك الآن" }
  },
  fr: {
    nav: ["Accueil","Diagnostic","Le Système","Adhérer"],
    heroTitleMain: "LES LIBRES DE LA NATION",
    heroTagline:   "La première révolution politique numérique",
    heroSubtitle:  "Ce n'est pas un parti traditionnel. C'est un nouveau système : le peuple écrit son programme, le contrôle et le sanctionne.",
    heroSlogan:    "L'Engagement Sincère",
    ctaJoin:         "Je rejoins Les Libres de la Nation",
    ctaWriteProgram: "Écrire le programme de ma région",
    authBtn: "Espace Militant",
    login: {
      title:"Espace Militant", subtitle:"Accès sécurisé à la plateforme souveraine",
      idLabel:"Identifiant ou Adresse Email", passLabel:"Mot de passe",
      loginBtn:"Se connecter", googleBtn:"Connexion avec Google",
      forgotPass:"Mot de passe oublié ?", error:"Erreur de connexion. Vérifiez vos identifiants."
    },
    programTitle: "LE NOUVEAU SYSTÈME - LE PEUPLE GOUVERNE",
    programSectors: [
      { id:1, title:"1. Programme participatif",          icon:Vote,       intro:"Chaque région construit son programme :",   bullets:["Problèmes identifiés par les citoyens","Solutions locales validées par vote public","Suivi transparent de mise en œuvre","Budget régional avec indicateurs"], punchlines:["L'État exécute ce que le peuple décide."] },
      { id:2, title:"2. Révolution numérique totale",     icon:Cpu,        intro:"État 100% digital = Fin de l'humiliation",  bullets:["Compte Citoyen Unique connecté","Zéro papier, suivi direct en ligne","Évaluation publique des services","Traçabilité blockchain des budgets"], punchlines:["La corruption devient impossible."] },
      { id:3, title:"3. Sécurité intelligente",           icon:Shield,     intro:"Le Ministère collabore avec les citoyens :",bullets:["Plateforme PNSA : IA prédictive","Application Sécurité 360° : signalement","Tableau de bord public des brigades","Bodycams pour chaque intervention"], punchlines:["Ministère et citoyens gouvernent ensemble."] },
      { id:4, title:"4. Économie : Tunisie Hub 2035",     icon:Globe,      intro:"La Tunisie devient un hub stratégique :",   bullets:["Hubs logistiques et innovation","Corridors e-commerce pour l'export","Projets locaux co-conçus","Ambition 2035 : Transformation durable"], punchlines:["La Tunisie devient carrefour futuriste."] },
      { id:5, title:"5. Emploi & Jeunesse",               icon:Briefcase,  intro:"Aucun jeune ni femme sans solution :",      bullets:["Pôle emploi numérique régional","Matching intelligent IA","Formations accélérées avec quotas femmes","Obligation de résultat de l'État"], punchlines:["Le chômage = responsabilité politique."] },
      { id:6, title:"6. Commerce électronique bii3.com",  icon:ShoppingBag,intro:"bii3.com moteur de l'export tunisien :",   bullets:["Marketplace nationale inclusive","Vitrine des régions oubliées","Traçabilité totale blockchain","Export digital sécurisé direct"], punchlines:["Chaque produit devient ambassadeur."] },
      { id:7, title:"7. Gouvernance & Redevabilité",      icon:UserCheck,  intro:"Des délégués au service du public :",       bullets:["Score de résolution des problèmes","Satisfaction citoyenne via vote direct","Inclusion des femmes dans chaque décision","Reporting temps réel sur blockchain"], punchlines:["Pouvoir conditionné par la performance."] },
      { id:8, title:"8. Femmes : Cœur de la Nation",      icon:Heart,      intro:"Souveraineté par le potentiel féminin :",   bullets:["Représentation garantie aux conseils","Accès bii3.com et micro-finance dédié","Mentorat leadership technologique","Protection & signalement des violences"], punchlines:["Actrice, décideuse et bénéficiaire."] }
    ],
    finalCallTitle:   "« Citoyens aux commandes »",
    finalCallContent: "Ce mouvement est pour les citoyens qui veulent transformer leur territoire.",
    finalCallBullets: ["Participe à l'écriture de l'histoire de ta région.","Deviens acteur de la révolution numérique."],
    finalCallBtn: "Commencer maintenant",
    formSuccess: "Candidature reçue. La révolution commence avec vous !",
    formTitle:   "Adhésion et Programme Régional",
    formLabels: {
      firstName:"Prénom", lastName:"Nom", phone:"Téléphone", email:"E-mail",
      gov:"Gouvernorat", city:"Ville", job:"Métier", school:"Niveau scolaire",
      needs:"Besoins de votre ville", meeting:"Participer aux réunions ?", yes:"Oui", no:"Non"
    },
    newsletter: { title:"Newsletter", subtitle:"Recevez les dernières mises à jour.", placeholder:"Votre e-mail", btn:"S'inscrire" }
  }
};

export default function App() {
  const [lang, setLang]             = useState('ar');
  const [view, setView]             = useState('public');
  const [user, setUser]             = useState(null);
  const [loading, setLoading]       = useState(false);
  const [authError, setAuthError]   = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showForm, setShowForm]     = useState(false);
  const [formDone, setFormDone]     = useState(false);

  const t     = CONTENT[lang];
  const isRTL = lang === 'ar';

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError("");
    setTimeout(() => {
      if (e.target.email.value === ADMIN_EMAIL && e.target.password.value === ADMIN_PASSWORD) {
        setUser({ email: ADMIN_EMAIL });
        setView('public');
      } else {
        setAuthError(t.login.error);
      }
      setLoading(false);
    }, 800);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormDone(true);
    setTimeout(() => { setFormDone(false); setShowForm(false); }, 4000);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b from-red-800 via-red-950 to-neutral-950 text-white font-sans ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-[100] px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-black/40 backdrop-blur-xl border border-white/5 rounded-xl px-5 py-2 shadow-2xl">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('public')}>
            <img src={USER_ASSETS.logo} alt="Logo" className="w-8 h-8 object-contain bg-white/10 rounded-lg p-0.5" onError={(e) => { e.target.style.display='none' }} />
            <div className="hidden sm:block">
              <h1 className="text-[11px] font-black uppercase leading-none tracking-tight">{isRTL ? APP_NAME_AR : APP_NAME_FR}</h1>
              <p className="text-[7px] text-white/50 font-bold uppercase mt-0.5">{isRTL ? SLOGAN_AR : SLOGAN_FR}</p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            {t.nav.map((item) => <a key={item} href={`#${item}`} className="text-[10px] font-black uppercase opacity-50 hover:opacity-100 hover:text-red-500 transition-all">{item}</a>)}
            {user && <span className="text-[8px] font-black uppercase bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20 flex items-center gap-1.5"><div className="w-1 h-1 bg-green-400 rounded-full animate-pulse"/>{isRTL ? 'متصل' : 'Connecté'}</span>}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(l => l === 'ar' ? 'fr' : 'ar')} className="w-8 h-8 bg-white/5 rounded-lg border border-white/5 text-[9px] font-black hover:bg-white/10 transition-all">{isRTL ? 'FR' : 'AR'}</button>
            {user
              ? <button onClick={() => { setUser(null); setView('public'); }} className="h-8 px-3 bg-red-600/10 text-red-500 border border-red-500/20 rounded-lg text-[9px] font-black hover:bg-red-600 hover:text-white transition-all flex items-center"><LogOut size={14}/></button>
              : <button onClick={() => setView('login')} className="h-8 px-4 bg-white text-red-950 rounded-lg text-[9px] font-black uppercase tracking-wider hover:bg-red-50 transition-all shadow-lg">{t.authBtn}</button>
            }
            <button className="lg:hidden p-1.5" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
          </div>
        </div>
      </nav>

      {/* MENU MOBILE */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-neutral-950 p-24 lg:hidden flex flex-col items-center gap-8">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white/40"><X size={32}/></button>
          {t.nav.map((item) => <a key={item} onClick={() => setIsMenuOpen(false)} href={`#${item}`} className="text-xl font-black italic uppercase">{item}</a>)}
        </div>
      )}

      {/* VUE PUBLIQUE */}
      {view === 'public' && (
        <main className="pt-16">

          {/* HERO */}
          <section className="relative min-h-[85vh] flex items-center justify-center px-6 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-red-900/60 via-red-950/90 to-red-950 z-10"/>
              <img src={USER_ASSETS.main_image} alt="" className="w-full h-full object-cover scale-105 opacity-50 mix-blend-overlay animate-slow-zoom" onError={(e) => { e.target.style.display='none' }}/>
            </div>
            <div className="relative z-20 w-full max-w-5xl flex flex-col items-center px-4 text-center">
              <div className="mb-6 p-3 bg-white/10 backdrop-blur-3xl rounded-2xl border border-white/20 shadow-2xl">
                <img src={USER_ASSETS.logo} alt="Logo" className="w-16 h-16 object-contain" onError={(e) => { e.target.style.display='none' }}/>
              </div>
              <h1 className="text-3xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80 uppercase drop-shadow-2xl mb-4 tracking-tight">{t.heroTitleMain}</h1>
              <div className="mb-6 h-12 flex items-center justify-center">
                <p className="text-red-400 text-lg md:text-2xl font-black italic uppercase animate-glow-pulse tracking-widest">{t.heroTagline}</p>
              </div>
              <p className="text-[10px] md:text-xs text-white/60 font-medium leading-relaxed max-w-3xl mb-12 italic">{t.heroSubtitle}</p>
              <div className="mb-14 relative group">
                <div className="absolute inset-0 bg-red-600 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"/>
                <p className="text-red-400 text-2xl sm:text-3xl md:text-4xl font-black italic uppercase relative z-10 animate-glow-pulse">{t.heroSlogan}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setShowForm(true)} className="h-14 px-10 bg-white text-red-950 rounded-xl font-black uppercase text-[10px] hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                  <UserPlus size={18}/> {t.ctaJoin}
                </button>
                <button onClick={() => setShowForm(true)} className="h-14 px-10 bg-white/10 border border-white/20 text-white rounded-xl font-black uppercase text-[10px] backdrop-blur-xl hover:bg-white/20 transition-all flex items-center justify-center gap-3">
                  <FileText size={18}/> {t.ctaWriteProgram}
                </button>
              </div>
            </div>
          </section>

          {/* 8 SECTEURS */}
          <section id={t.nav[2]} className="py-24 px-6 bg-red-950/20">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col items-center mb-16 text-center">
                <h3 className="text-sm sm:text-base font-black italic uppercase mb-2 tracking-tighter text-white/50">{t.programTitle}</h3>
                <div className="w-12 h-1 bg-red-600 rounded-full"/>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.programSectors.map((sector) => (
                  <div key={sector.id} className="bg-neutral-900/60 backdrop-blur-md border border-white/5 p-5 rounded-2xl hover:border-red-600/30 transition-all group flex flex-col h-full shadow-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-red-600/10 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all"><sector.icon size={16}/></div>
                      <h4 className="text-[11px] font-black uppercase leading-tight tracking-tight text-white/90">{sector.title}</h4>
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] font-black text-white/30 uppercase mb-3 italic">{sector.intro}</p>
                      <ul className="space-y-1.5 mb-6">
                        {sector.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2 text-[10px] text-white/60 leading-tight">
                            <div className="w-1 h-1 bg-red-600 rounded-full mt-1.5 shrink-0"/>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-white/5">
                      {sector.punchlines.map((pl, i) => (
                        <div key={i} className="text-[9px] font-black uppercase text-red-500/60 group-hover:text-red-500 transition-colors flex items-center gap-1.5">
                          <span>👉</span><span className="italic">{pl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* APPEL FINAL */}
          <section id={t.nav[3]} className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-red-900/40 via-red-950/60 to-black border border-white/10 rounded-[2.5rem] p-8 md:p-14 text-center shadow-[0_40px_100px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-red-600/20 blur-[100px] rounded-full pointer-events-none"/>
                <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter mb-4 text-white">{t.finalCallTitle}</h3>
                <p className="text-[11px] md:text-xs text-white/50 mb-8 max-w-2xl mx-auto leading-relaxed font-bold">{t.finalCallContent}</p>
                <div className="flex flex-wrap justify-center gap-6 mb-12">
                  {t.finalCallBullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] font-black uppercase text-white/90">
                      <span className="text-red-500">👉</span><span className="tracking-wider">{b}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowForm(true)} className="h-14 px-12 bg-white text-red-950 rounded-xl font-black uppercase text-[10px] hover:scale-105 transition-all">
                  {t.finalCallBtn}
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* VUE CONNEXION */}
      {view === 'login' && (
        <div className="min-h-screen flex items-center justify-center p-6 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-950 to-black"/>
          <div className="relative z-10 w-full max-w-sm">
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl">
              <div className="flex flex-col items-center mb-8">
                <img src={USER_ASSETS.logo} className="w-14 h-14 object-contain mb-4 p-1 bg-white/10 rounded-xl" alt="Logo" onError={(e) => { e.target.style.display='none' }}/>
                <h2 className="text-xl font-black uppercase italic tracking-tighter text-white text-center">{t.login.title}</h2>
                <p className="text-[9px] text-white/40 font-bold uppercase mt-1 tracking-widest text-center">{t.login.subtitle}</p>
              </div>
              {authError && <div className="mb-4 p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-[10px] font-bold text-red-400 text-center">{authError}</div>}
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-white/30 px-2 block">{t.login.idLabel}</label>
                  <input name="email" type="email" required className="w-full h-12 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder="email@ahrar.tn"/>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between px-2">
                    <label className="text-[9px] font-black uppercase text-white/30">{t.login.passLabel}</label>
                    <button type="button" className="text-[8px] font-black uppercase text-red-500">{t.login.forgotPass}</button>
                  </div>
                  <input name="password" type="password" required className="w-full h-12 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder="••••••••"/>
                </div>
                <button type="submit" disabled={loading} className="w-full h-12 bg-white text-red-950 rounded-xl font-black uppercase text-[10px] hover:scale-[1.02] transition-all shadow-2xl mt-4 flex items-center justify-center gap-2">
                  {loading ? <Loader2 size={16} className="animate-spin"/> : <Key size={14}/>} {t.login.loginBtn}
                </button>
              </form>
              <button onClick={() => setView('public')} className="w-full text-center text-white/20 text-[9px] font-black mt-8 hover:text-white transition-colors uppercase flex items-center justify-center gap-1.5">
                <ArrowRight size={12} className={isRTL ? "rotate-180" : ""}/> Retour
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODALE FORMULAIRE */}
      {showForm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setShowForm(false)}/>
          <div className="relative w-full max-w-xl bg-neutral-900 border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h2 className="text-sm font-black italic tracking-tighter uppercase">{t.formTitle}</h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-white/10 rounded-full text-white/40"><X size={24}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              {formDone ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <CheckCircle size={48} className="text-green-500 mb-6 animate-bounce"/>
                  <h3 className="text-xl font-black mb-2 text-white italic uppercase">شكراً لك!</h3>
                  <p className="text-[10px] text-white/50">{t.formSuccess}</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.firstName}</label><input type="text" required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.firstName}/></div>
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.lastName}</label><input type="text" required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.lastName}/></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">Email</label><input type="email" required className="w-full h-11 bg-white/5 border border-white/10 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder="E-mail"/></div>
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.phone}</label><input type="tel" required className="w-full h-11 bg-white/5 border border-white/10 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.phone}/></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.gov}</label>
                      <select required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold appearance-none text-white">
                        <option value="">--</option>
                        {LISTE_GOUVERNORATS.map(g => <option key={g} className="bg-neutral-900" value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.city}</label><input type="text" required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.city}/></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.job}</label><input type="text" required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.job}/></div>
                    <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.school}</label><input type="text" required className="w-full h-11 bg-white/5 border border-white/5 px-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white" placeholder={t.formLabels.school}/></div>
                  </div>
                  <div><label className="text-[9px] font-black uppercase text-white/30 px-2 block mb-1">{t.formLabels.needs}</label><textarea rows="2" required className="w-full bg-white/5 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white resize-none" placeholder={t.formLabels.needs}></textarea></div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-[9px] font-black uppercase text-red-500 mb-3">{t.formLabels.meeting}</p>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer text-[10px] font-bold text-white/60 hover:text-white"><input type="radio" name="meeting" value="oui" required className="accent-red-600"/> {t.formLabels.yes}</label>
                      <label className="flex items-center gap-2 cursor-pointer text-[10px] font-bold text-white/60 hover:text-white"><input type="radio" name="meeting" value="non" className="accent-red-600"/> {t.formLabels.no}</label>
                    </div>
                  </div>
                  <button type="submit" className="w-full h-14 bg-red-600 text-white rounded-xl font-black uppercase text-xs hover:bg-white hover:text-red-950 transition-all shadow-xl">
                    {lang === 'ar' ? 'إرسال طلب الانضمام' : 'Envoyer ma demande'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="py-20 px-6 bg-gradient-to-t from-red-950 via-neutral-950 to-neutral-950 border-t border-white/5">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-12 text-center">
          <div className="w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
            <div className="flex flex-col items-center mb-6">
              <Bell size={24} className="text-red-500 mb-3 animate-bounce"/>
              <h3 className="text-lg font-black uppercase italic tracking-tighter text-white">{t.newsletter.title}</h3>
              <p className="text-[10px] text-white/40 font-bold mt-1 uppercase tracking-wide">{t.newsletter.subtitle}</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" required placeholder={t.newsletter.placeholder} className="flex-1 h-12 bg-black/40 border border-white/5 px-6 rounded-xl focus:border-red-600 outline-none text-xs font-bold text-white"/>
              <button type="submit" className="h-12 px-8 bg-white text-red-950 rounded-xl font-black uppercase text-[10px] hover:bg-red-600 hover:text-white transition-all shadow-xl">{t.newsletter.btn}</button>
            </form>
          </div>
          <div className="flex items-center gap-3">
            <img src={USER_ASSETS.logo} alt="" className="w-10 h-10 bg-white/5 p-1 rounded-lg" onError={(e) => { e.target.style.display='none' }}/>
            <span className="text-[10px] font-black uppercase tracking-widest">{isRTL ? APP_NAME_AR : APP_NAME_FR}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[8px] font-black uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Bii3.com</a>
            <a href="#" className="hover:text-white transition-colors">Blockchain Civique</a>
            <a href="#" className="hover:text-white transition-colors">Action Nationale</a>
          </div>
          <div className="flex items-center justify-center gap-6">
            <a href="#" className="text-white/20 hover:text-white hover:scale-110 transition-all"><Facebook size={18}/></a>
            <a href="#" className="text-white/20 hover:text-white hover:scale-110 transition-all"><Instagram size={18}/></a>
            <a href="#" className="text-white/20 hover:text-white hover:scale-110 transition-all"><Linkedin size={18}/></a>
          </div>
          <p className="text-white/10 text-[10px] font-bold uppercase tracking-[0.4em]">© 2025 {isRTL ? SLOGAN_AR : SLOGAN_FR}</p>
        </div>
      </footer>
    </div>
  );
}
