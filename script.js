const SUPABASE_URL = "https://tqvvkfoyribueueddncj.supabase.co";
const SUPABASE_KEY = "sb_publishable_60hsgVLbVEssJ_5ZXG9fkg_JcdSKzH1";

const translations = {
  en: {
    navFeatures:"Features",navHow:"How it works",signIn:"Sign in",
    eyebrow:"YOUR EVERYDAY AI COMPANION",
    headline:'One mind.<br><span>Many possibilities.</span>',
    lead:"Bring your everyday life into focus. Plan, organise, explore and get things done — all in one intelligent space.",
    cta:"Discover POSSIMIND <span>↗</span>",explore:"Explore features <span>↓</span>",
    trust:"One place for the things that matter.",appSub:"Your space. Your possibilities.",
    welcome:"WELCOME BACK",greeting:"Hello",question:"What would you like to do today?",ask:"Ask POSSIMIND anything...",
    yourSpace:"Your space",seeAll:"See all",smart:"A little more organised",smartSub:"Your day, in one place",
    reminders:"Never miss a moment",remindersSub:"Helpful reminders",
    featuresEyebrow:"ONE CONNECTED EXPERIENCE",featuresTitle:'More clarity.<br><span>Less switching.</span>',
    featuresLead:"The tools you need, thoughtfully brought together in one place.",
    travelDesc:"Keep trips, bookings and travel plans organised in one place.",
    dailyDesc:"Bring tasks, meetings and reminders into a clearer daily flow.",
    aiDesc:"A helpful AI space for questions, ideas and everyday tasks.",
    financeDesc:"Follow the markets and the information that matters to you.",
    weatherDesc:"Check conditions and forecasts wherever life takes you.",
    sportDesc:"Keep up with scores, fixtures, standings and your favourites.",
    lifeDesc:"Keep important documents, dates, warranties and personal reminders close at hand.",
    chargeDesc:"Find electric vehicle charging stations on a map.",
    howEyebrow:"SIMPLE BY DESIGN",howTitle:'Your world.<br><span>One intelligent space.</span>',
    howLead:"POSSIMIND is being designed to make everyday organisation feel simpler, more connected and more personal.",
    step1:"Bring it together",step1p:"Keep your everyday tools and information in one place.",
    step2:"Make it yours",step2p:"Choose what matters to you and shape your own experience.",
    step3:"Move forward",step3p:"Spend less time switching between apps and more time on life.",
    premiumEyebrow:"MORE POSSIBILITIES",premiumTitle:'Your way. <span>Your choice.</span>',
    premiumLead:"Start with the essentials. Upgrade when you want more from POSSIMIND.",
    noAds:"No advertising. Your experience stays yours.",
    earlyEyebrow:"BE PART OF WHAT'S NEXT",earlyTitle:'A new way to organise<br><span>what matters.</span>',
    earlyLead:"POSSIMIND is taking shape. Join the early access list and follow the journey.",
    join:"Join the list ↗",formNote:"Early access interest form preview.",
    footer:"All rights reserved."
  },
  bg: {
    navFeatures:"Функции",navHow:"Как работи",signIn:"Вход",
    eyebrow:"ТВОЯТ ЕЖЕДНЕВЕН AI ПОМОЩНИК",
    headline:'Един ум.<br><span>Безброй възможности.</span>',
    lead:"Подреди ежедневието си. Планирай, организирай, откривай и изпълнявай задачи — на едно интелигентно място.",
    cta:"Открий POSSIMIND <span>↗</span>",explore:"Разгледай функциите <span>↓</span>",
    trust:"Едно място за важните неща.",appSub:"Твоето пространство. Твоите възможности.",
    welcome:"ОТНОВО СИ ТУК",greeting:"Здравей",question:"Какво искаш да направиш днес?",ask:"Попитай POSSIMIND...",
    yourSpace:"Твоето пространство",seeAll:"Виж всички",smart:"По-добра организация",smartSub:"Денят ти на едно място",
    reminders:"Не пропускай важното",remindersSub:"Полезни напомняния",
    featuresEyebrow:"ЕДНО СВЪРЗАНО ПРЕЖИВЯВАНЕ",featuresTitle:'Повече яснота.<br><span>По-малко превключване.</span>',
    featuresLead:"Инструментите, от които имаш нужда, събрани на едно място.",
    travelDesc:"Пътувания, резервации и планове — организирани на едно място.",
    dailyDesc:"Задачи, срещи и напомняния в по-ясен дневен план.",
    aiDesc:"AI пространство за въпроси, идеи и ежедневни задачи.",
    financeDesc:"Следи пазарите и информацията, която е важна за теб.",
    weatherDesc:"Проверявай времето и прогнозите, където и да си.",
    sportDesc:"Следи резултати, програми, класирания и любимите си отбори.",
    lifeDesc:"Съхранявай важни документи, дати, гаранции и лични напомняния.",
    chargeDesc:"Намери зарядни станции за електромобили на интерактивна карта.",
    howEyebrow:"СЪЗДАДЕНО ДА Е ЛЕСНО",howTitle:'Твоят свят.<br><span>Едно интелигентно място.</span>',
    howLead:"POSSIMIND се създава, за да направи ежедневната организация по-лесна, свързана и лична.",
    step1:"Събери всичко",step1p:"Дръж ежедневните си инструменти и информация на едно място.",
    step2:"Направи го свое",step2p:"Избери кое е важно за теб и оформи своето преживяване.",
    step3:"Продължи напред",step3p:"По-малко време между приложенията и повече време за живота.",
    premiumEyebrow:"ПОВЕЧЕ ВЪЗМОЖНОСТИ",premiumTitle:'По твоя начин. <span>Твой избор.</span>',
    premiumLead:"Започни с основните функции. Премини към Premium, когато поискаш повече.",
    noAds:"Без реклами. Преживяването остава твое.",
    earlyEyebrow:"БЪДИ ЧАСТ ОТ СЛЕДВАЩОТО",earlyTitle:'Нов начин да подредиш<br><span>важните неща.</span>',
    earlyLead:"POSSIMIND се изгражда. Запиши се за ранен достъп и следи развитието.",
    join:"Запиши се ↗",formNote:"Демонстрационна форма за ранен достъп.",
    footer:"Всички права запазени."
  }
};

let language = localStorage.getItem("possimind-language") || "en";
let supabaseClient = null;
let supabaseInitError = null;
let authMode = "signup";
let recoveryMode = false;

const $ = id => document.getElementById(id);
const authOverlay = $("authOverlay");
const authForm = $("authForm");
const authStatus = $("authStatus");

function status(message, isError = false, success = false) {
  if (!authStatus) return;
  authStatus.textContent = message;
  authStatus.classList.toggle("is-error", Boolean(isError));
  authStatus.classList.toggle("is-success", Boolean(success));
  authStatus.hidden = !message;
  authStatus.setAttribute("role", "status");
  authStatus.setAttribute("aria-live", "polite");
}

function clearAuthFields() {
  ["authEmail", "authPassword", "authConfirm"].forEach(id => {
    const field = $(id);
    if (field) field.value = "";
  });
}

const localeText = {
 en:{dashboard:"Dashboard",profile:"My profile",edit:"Edit profile",close:"Close",save:"Save profile",notifications:"Notifications",markRead:"Mark all read",noNotifications:"No notifications yet.",language:"Language",first:"First name",last:"Last name",username:"Username",country:"Country",email:"Email",created:"Account created",upload:"Change profile photo",photoError:"Photo upload failed. Check that the possimind-avatars Storage bucket exists and has owner-only policies.",notifError:"Notifications are not connected yet. Create the user_notifications table and its owner-only RLS policies in Supabase.",saved:"Profile saved."},
 bg:{dashboard:"Табло",profile:"Моят профил",edit:"Редактирай профила",close:"Затвори",save:"Запази профила",notifications:"Известия",markRead:"Маркирай всички като прочетени",noNotifications:"Все още няма известия.",language:"Език",first:"Собствено име",last:"Фамилия",username:"Потребителско име",country:"Държава",email:"Имейл",created:"Дата на регистрация",upload:"Смени снимката",photoError:"Качването не успя. Провери дали в Supabase има Storage bucket possimind-avatars с политики само за собственика.",notifError:"Известията още не са свързани. Създай таблица user_notifications и RLS политики за собственика в Supabase.",saved:"Профилът е запазен."},
 de:{dashboard:"Dashboard",profile:"Mein Profil",edit:"Profil bearbeiten",close:"Schließen",save:"Profil speichern",notifications:"Benachrichtigungen",markRead:"Alle als gelesen markieren",noNotifications:"Noch keine Benachrichtigungen.",language:"Sprache",first:"Vorname",last:"Nachname",username:"Benutzername",country:"Land",email:"E-Mail",created:"Konto erstellt",upload:"Profilfoto ändern",photoError:"Upload fehlgeschlagen. Storage-Bucket und Eigentümerregeln prüfen.",notifError:"Benachrichtigungen sind noch nicht verbunden.",saved:"Profil gespeichert."},
 fr:{dashboard:"Tableau de bord",profile:"Mon profil",edit:"Modifier le profil",close:"Fermer",save:"Enregistrer",notifications:"Notifications",markRead:"Tout marquer comme lu",noNotifications:"Aucune notification.",language:"Langue",first:"Prénom",last:"Nom",username:"Nom d’utilisateur",country:"Pays",email:"E-mail",created:"Compte créé",upload:"Changer la photo",photoError:"Échec du téléversement. Vérifiez le stockage Supabase.",notifError:"Les notifications ne sont pas encore connectées.",saved:"Profil enregistré."},
 es:{dashboard:"Panel",profile:"Mi perfil",edit:"Editar perfil",close:"Cerrar",save:"Guardar perfil",notifications:"Notificaciones",markRead:"Marcar todo como leído",noNotifications:"Aún no hay notificaciones.",language:"Idioma",first:"Nombre",last:"Apellido",username:"Usuario",country:"País",email:"Correo",created:"Cuenta creada",upload:"Cambiar foto",photoError:"Error al subir. Comprueba el almacenamiento de Supabase.",notifError:"Las notificaciones aún no están conectadas.",saved:"Perfil guardado."},
 it:{dashboard:"Dashboard",profile:"Il mio profilo",edit:"Modifica profilo",close:"Chiudi",save:"Salva profilo",notifications:"Notifiche",markRead:"Segna tutto come letto",noNotifications:"Nessuna notifica.",language:"Lingua",first:"Nome",last:"Cognome",username:"Nome utente",country:"Paese",email:"Email",created:"Account creato",upload:"Cambia foto",photoError:"Caricamento non riuscito. Controlla lo storage Supabase.",notifError:"Le notifiche non sono ancora collegate.",saved:"Profilo salvato."},
 pt:{dashboard:"Painel",profile:"Meu perfil",edit:"Editar perfil",close:"Fechar",save:"Guardar perfil",notifications:"Notificações",markRead:"Marcar tudo como lido",noNotifications:"Ainda não há notificações.",language:"Idioma",first:"Nome",last:"Apelido",username:"Utilizador",country:"País",email:"Email",created:"Conta criada",upload:"Alterar foto",photoError:"Falha no envio. Verifique o armazenamento Supabase.",notifError:"As notificações ainda não estão ligadas.",saved:"Perfil guardado."},
 nl:{dashboard:"Dashboard",profile:"Mijn profiel",edit:"Profiel bewerken",close:"Sluiten",save:"Profiel opslaan",notifications:"Meldingen",markRead:"Alles als gelezen markeren",noNotifications:"Nog geen meldingen.",language:"Taal",first:"Voornaam",last:"Achternaam",username:"Gebruikersnaam",country:"Land",email:"E-mail",created:"Account aangemaakt",upload:"Profielfoto wijzigen",photoError:"Upload mislukt. Controleer Supabase-opslag.",notifError:"Meldingen zijn nog niet gekoppeld.",saved:"Profiel opgeslagen."},
 pl:{dashboard:"Panel",profile:"Mój profil",edit:"Edytuj profil",close:"Zamknij",save:"Zapisz profil",notifications:"Powiadomienia",markRead:"Oznacz wszystko jako przeczytane",noNotifications:"Brak powiadomień.",language:"Język",first:"Imię",last:"Nazwisko",username:"Nazwa użytkownika",country:"Kraj",email:"E-mail",created:"Data utworzenia konta",upload:"Zmień zdjęcie",photoError:"Przesyłanie nie powiodło się. Sprawdź pamięć Supabase.",notifError:"Powiadomienia nie są jeszcze połączone.",saved:"Profil zapisany."},
 ro:{dashboard:"Panou",profile:"Profilul meu",edit:"Editează profilul",close:"Închide",save:"Salvează profilul",notifications:"Notificări",markRead:"Marchează tot ca citit",noNotifications:"Nu există notificări.",language:"Limbă",first:"Prenume",last:"Nume",username:"Nume de utilizator",country:"Țară",email:"E-mail",created:"Cont creat",upload:"Schimbă fotografia",photoError:"Încărcarea a eșuat. Verifică stocarea Supabase.",notifError:"Notificările nu sunt încă conectate.",saved:"Profil salvat."},
 tr:{dashboard:"Panel",profile:"Profilim",edit:"Profili düzenle",close:"Kapat",save:"Profili kaydet",notifications:"Bildirimler",markRead:"Tümünü okundu işaretle",noNotifications:"Henüz bildirim yok.",language:"Dil",first:"Ad",last:"Soyad",username:"Kullanıcı adı",country:"Ülke",email:"E-posta",created:"Hesap oluşturuldu",upload:"Fotoğrafı değiştir",photoError:"Yükleme başarısız. Supabase depolamasını kontrol edin.",notifError:"Bildirimler henüz bağlı değil.",saved:"Profil kaydedildi."},
 el:{dashboard:"Πίνακας",profile:"Το προφίλ μου",edit:"Επεξεργασία προφίλ",close:"Κλείσιμο",save:"Αποθήκευση",notifications:"Ειδοποιήσεις",markRead:"Σήμανση όλων ως αναγνωσμένων",noNotifications:"Δεν υπάρχουν ειδοποιήσεις.",language:"Γλώσσα",first:"Όνομα",last:"Επώνυμο",username:"Όνομα χρήστη",country:"Χώρα",email:"Email",created:"Δημιουργία λογαριασμού",upload:"Αλλαγή φωτογραφίας",photoError:"Η μεταφόρτωση απέτυχε. Ελέγξτε το Supabase Storage.",notifError:"Οι ειδοποιήσεις δεν έχουν συνδεθεί ακόμη.",saved:"Το προφίλ αποθηκεύτηκε."},
 zh:{dashboard:"控制面板",profile:"我的资料",edit:"编辑资料",close:"关闭",save:"保存资料",notifications:"通知",markRead:"全部标记为已读",noNotifications:"暂无通知。",language:"语言",first:"名字",last:"姓氏",username:"用户名",country:"国家",email:"电子邮件",created:"账户创建时间",upload:"更换头像",photoError:"上传失败。请检查 Supabase 存储设置。",notifError:"通知功能尚未连接。",saved:"资料已保存。"}
};
function setLanguage(lang) {
  language = localeText[lang] ? lang : "en";
  localStorage.setItem("possimind-language", language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  const base = translations[language] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(el => { const key=el.dataset.i18n; if(base[key]) el.innerHTML=base[key]; });
  const selector=$("languageSelect"); if(selector) selector.value=language;
  const t=localeText[language];
  const navDash=document.querySelector('[data-account-nav="dashboard"]'); if(navDash) navDash.textContent=t.dashboard;
  const profileTitle=document.querySelector('#profile .dash-panel-head h2'); if(profileTitle) profileTitle.textContent=t.profile;
  const edit=$("profileEditToggle"); if(edit) edit.textContent=$("profileForm").hidden?t.edit:t.close;
  const save=$("profileSave"); if(save) save.textContent=t.save;
  const notifTitle=document.querySelector('#notificationsPanel h2'); if(notifTitle) notifTitle.textContent=t.notifications;
  const mark=$("markNotificationsRead"); if(mark) mark.textContent=t.markRead;
  const email=$("emailInput"); if(email) email.placeholder=language==="bg"?"Твоят имейл адрес":"Your email address";
}
$("languageSelect").addEventListener("change", e => { setLanguage(e.target.value); if(supabaseClient) supabaseClient.auth.updateUser({data:{preferred_language:e.target.value}}).catch(()=>{}); });

$("menuToggle").addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.toggle("open");
});
document.querySelectorAll(".desktop-nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.remove("open");
}));

$("year").textContent = new Date().getFullYear();

$("signupForm").addEventListener("submit", e => {
  e.preventDefault();
  $("formNote").textContent = language === "en"
    ? "Thank you! The early access form is a preview and is not connected yet."
    : "Благодарим! Формата за ранен достъп е демонстрационна и още не е свързана.";
});

function setAuthMode(mode) {
  authMode = mode;
  const isLogin = mode === "login";
  $("createTab").classList.toggle("active", !isLogin);
  $("loginTab").classList.toggle("active", isLogin);
  $("authTitle").textContent = isLogin ? (language === "en" ? "Welcome back" : "Отново добре дошъл") : (language === "en" ? "Create your account" : "Създай акаунт");
  $("authIntro").textContent = isLogin ? (language === "en" ? "Sign in to your POSSIMIND space." : "Влез в своето пространство POSSIMIND.") : (language === "en" ? "One account for all your possibilities." : "Един акаунт за всички твои възможности.");
  $("authSubmit").textContent = isLogin ? (language === "en" ? "Sign in" : "Вход") : (language === "en" ? "Create account" : "Създай акаунт");
  recoveryMode = false;
  $("authConfirm").required = !isLogin;
  $("confirmWrap").hidden = isLogin;
  $("nameFields").hidden = isLogin;
  $("authFirstName").required = !isLogin;
  $("authLastName").required = !isLogin;
  $("recoveryFields").hidden = true;
  $("authPassword").hidden = false;
  $("authPassword").required = true;
  $("forgotPassword").hidden = !isLogin;
  $("authPassword").autocomplete = isLogin ? "current-password" : "new-password";
  status("");
  authForm.hidden = false;
  document.querySelector(".auth-divider").hidden = false;
  document.querySelector(".auth-providers").hidden = false;
}
function openRecoveryMode() {
  recoveryMode = true;
  $("authTitle").textContent = language === "en" ? "Choose a new password" : "Задай нова парола";
  $("authIntro").textContent = language === "en" ? "Enter and confirm your new password." : "Въведи и потвърди новата си парола.";
  $("authForm").hidden = false;
  $("nameFields").hidden = true;
  $("confirmWrap").hidden = true;
  $("authPassword").hidden = true;
  $("authPassword").required = false;
  $("recoveryFields").hidden = false;
  $("forgotPassword").hidden = true;
  $("authSubmit").textContent = language === "en" ? "Save new password" : "Запази новата парола";
  $("authDivider").hidden = true;
  document.querySelector(".auth-providers").hidden = true;
  status("");
}
function openAuth(mode = "signup") {
  setAuthMode(mode);
  authOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeAuth() {
  authOverlay.hidden = true;
  document.body.style.overflow = "";
}

$("authOpen").addEventListener("click", async () => {
  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getSession();
    if (data.session) {
      const { error } = await supabaseClient.auth.signOut();
      if (error) openAuth("login");
      else $("authOpen").textContent = language === "en" ? "Sign in" : "Вход";
      return;
    }
  }
  openAuth("login");
});
$("authClose").addEventListener("click", closeAuth);
authOverlay.addEventListener("click", e => { if (e.target === authOverlay) closeAuth(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !authOverlay.hidden) closeAuth(); });
$("createTab").addEventListener("click", () => setAuthMode("signup"));
$("loginTab").addEventListener("click", () => setAuthMode("login"));



async function openDashboardSection(section) {
  // Recover the dashboard from the saved Supabase session even if a public-page
  // navigation or stale UI state previously hid it.
  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getSession();
    if (data.session) showDashboard(data.session.user);
  }
  const dashboard = $("dashboard");
  if (!dashboard || dashboard.hidden) {
    openAuth("login");
    return;
  }
  if (section === "dashboard") {
    dashboard.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (section === "profile") {
    $("profile").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (section === "plan") {
    $("my-plan").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  document.querySelector(".desktop-nav")?.classList.remove("open");
}

document.querySelectorAll("[data-account-nav]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openDashboardSection(link.dataset.accountNav);
  });
});

const brandLink = document.querySelector(".brand");
if (brandLink) brandLink.addEventListener("click", event => {
  if (document.body.classList.contains("dashboard-mode")) {
    event.preventDefault();
    openDashboardSection("dashboard");
  }
});

function showDashboard(user) {
  const dashboard = $("dashboard");
  if (!dashboard || !user) return;
  // #dashboard is nested inside #home; hide only public sections, never their parent.
  document.body.classList.add("dashboard-mode", "has-session");
  document.querySelectorAll(".hero, .category-strip, .section, .how-section, .premium, .early").forEach(el => { el.hidden = true; });
  const footer = document.querySelector(".footer");
  if (footer) footer.hidden = true;
  dashboard.hidden = false;
  const email = user.email || "";
  $("dashUserEmail").textContent = email;
  $("dashUserName").textContent = email ? email.split("@")[0] : "My account";
  $("dashAvatar").textContent = (email[0] || "P").toUpperCase();
  const meta = user.user_metadata || {};
  if(meta.preferred_language && localeText[meta.preferred_language]) setLanguage(meta.preferred_language);
  renderAvatar(meta.avatar_url || "", (meta.first_name?.[0] || email[0] || "P").toUpperCase());
  const first = meta.first_name || "";
  const last = meta.last_name || "";
  const full = [first, last].filter(Boolean).join(" ");
  $("dashUserName").textContent = full || meta.display_name || (email ? email.split("@")[0] : "My account");
  $("dashAvatar").textContent = (first[0] || email[0] || "P").toUpperCase();
  $("dashGreeting").textContent = (language === "bg" ? "Добре дошъл, " : "Welcome, ") + (first || (email ? email.split("@")[0] : ""));
  $("profileFirstName").value = first;
  $("profileLastName").value = last;
  $("profileUsername").value = meta.username || "";
  $("profileCountry").value = meta.country || "";
  $("profileLanguage").value = meta.preferred_language || language;
  $("profileEmail").textContent = email;
  $("profileCreated").textContent = user.created_at ? new Date(user.created_at).toLocaleDateString(language === "bg" ? "bg-BG" : "en-GB") : "—";
  $("profileSummary").textContent = full || meta.display_name || email;
  const plan = String(meta.plan || meta.subscription_plan || "free").toLowerCase();
  const isPremium = plan === "premium";
  $("profilePlanStatus").textContent = isPremium ? "PREMIUM PLAN" : "FREE PLAN";
  $("profilePlanDescription").textContent = isPremium
    ? "Your Premium access is active."
    : "You are currently using the free plan.";
  document.title = "POSSIMIND — Your space";
}
function showPublicSite() {
  const dashboard = $("dashboard");
  if (dashboard) dashboard.hidden = true;
  document.body.classList.remove("dashboard-mode", "has-session");
  document.querySelectorAll(".hero, .category-strip, .section, .how-section, .premium, .early").forEach(el => { el.hidden = false; });
  const footer = document.querySelector(".footer");
  if (footer) footer.hidden = false;
  document.title = "POSSIMIND — One mind. Many possibilities.";
}

function renderAvatar(url, fallback) {
  const avatar=$("dashAvatar"); if(!avatar) return;
  if(url){ avatar.textContent=""; avatar.style.backgroundImage=`url("${url}")`; avatar.style.backgroundSize="cover"; avatar.style.backgroundPosition="center"; }
  else { avatar.style.backgroundImage=""; avatar.textContent=fallback || "P"; }
}
async function loadNotifications() {
  if(!supabaseClient) return;
  const list=$("notificationsList"), count=$("notificationCount"), msg=$("notificationsMessage");
  try {
    const {data,error}=await supabaseClient.from("user_notifications").select("id,title,body,created_at,is_read").order("created_at",{ascending:false}).limit(30);
    if(error) throw error;
    const unread=(data||[]).filter(n=>!n.is_read).length; count.textContent=String(unread);
    list.replaceChildren();
    if(!data?.length){ list.textContent=localeText[language].noNotifications; return; }
    data.forEach(n=>{const item=document.createElement("article");item.className="notification-item"+(n.is_read?" read":"");const title=document.createElement("strong");title.textContent=n.title||"POSSIMIND";const body=document.createElement("p");body.textContent=n.body||"";const date=document.createElement("small");date.textContent=n.created_at?new Date(n.created_at).toLocaleString():"";item.append(title,body,date);list.append(item);});
  } catch(err){ count.textContent="0"; msg.textContent=localeText[language].notifError; console.warn("Notifications unavailable:",err.message); }
}
$("notificationsButton").addEventListener("click",()=>{const panel=$("notificationsPanel");panel.hidden=!panel.hidden;if(!panel.hidden){panel.scrollIntoView({behavior:"smooth",block:"start"});loadNotifications();}});
$("markNotificationsRead").addEventListener("click",async()=>{if(!supabaseClient)return;try{const {error}=await supabaseClient.from("user_notifications").update({is_read:true}).eq("is_read",false);if(error)throw error;loadNotifications();}catch(err){$("notificationsMessage").textContent=localeText[language].notifError;}});

async function initSupabase() {
  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { detectSessionInUrl: true, persistSession: true, autoRefreshToken: true } });
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session) {
      $("authOpen").textContent = language === "en" ? "Sign out" : "Изход";
      showDashboard(data.session.user);
    } else { showPublicSite(); }
    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        openAuth("login");
        openRecoveryMode();
      }
      $("authOpen").textContent = session
        ? (language === "en" ? "Sign out" : "Изход")
        : (language === "en" ? "Sign in" : "Вход");
      if (session) showDashboard(session.user);
      else showPublicSite();
    });
    $("avatarFile").addEventListener("change", async e => {
      const file=e.target.files?.[0]; if(!file) return;
      if(!file.type.startsWith("image/") || file.size>3*1024*1024){ $("profileMessage").textContent="Choose an image under 3 MB."; e.target.value=""; return; }
      const {data:{user}}=await supabaseClient.auth.getUser();
      const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");
      const path=`${user.id}/avatar.${ext}`;
      try {
        const {error:upErr}=await supabaseClient.storage.from("possimind-avatars").upload(path,file,{upsert:true,contentType:file.type}); if(upErr) throw upErr;
        const {data:pub}=supabaseClient.storage.from("possimind-avatars").getPublicUrl(path);
        const avatar_url=pub.publicUrl+`?v=${Date.now()}`;
        const {data,error}=await supabaseClient.auth.updateUser({data:{avatar_url}}); if(error) throw error;
        renderAvatar(avatar_url,"P"); $("profileMessage").textContent="Profile photo updated.";
      } catch(err){ $("profileMessage").textContent=localeText[language].photoError; console.error(err); }
      e.target.value="";
    });
    $("profileEditToggle").addEventListener("click", () => {
      $("profileForm").hidden = !$("profileForm").hidden;
      $("profileEditToggle").textContent = $("profileForm").hidden ? "Edit profile" : "Close";
    });
    $("profileForm").addEventListener("submit", async e => {
      e.preventDefault();
      const first_name = $("profileFirstName").value.trim();
      const last_name = $("profileLastName").value.trim();
      if (!first_name || !last_name) {
        $("profileMessage").textContent = "First name and last name are required.";
        return;
      }
      $("profileSave").disabled = true;
      try {
        const { data, error } = await supabaseClient.auth.updateUser({ data: {
          first_name, last_name,
          display_name: `${first_name} ${last_name}`.trim(),
          username: $("profileUsername").value.trim(),
          country: $("profileCountry").value.trim(),
          preferred_language: $("profileLanguage").value
        }});
        if (error) throw error;
        showDashboard(data.user);
        $("profileMessage").textContent = localeText[language].saved;
        $("profileForm").hidden = true;
        $("profileEditToggle").textContent = "Edit profile";
      } catch (err) {
        $("profileMessage").textContent = err.message || "Could not save profile.";
      } finally { $("profileSave").disabled = false; }
    });
    document.querySelectorAll(".dash-category").forEach(button => button.addEventListener("click", () => {
      const category = button.dataset.category;
      alert(language === "bg" ? category + " ще бъде активирана в следващия етап." : category + " will be connected in the next stage.");
    }));
    setLanguage(language);
    loadNotifications();
    console.info("POSSIMIND Supabase client initialized.");
  } catch (err) {
    supabaseInitError = err;
    console.error("Supabase initialization failed:", err);
    status((language === "en" ? "Account connection failed: " : "Неуспешна връзка с акаунтите: ") + (err?.message || "network/CDN error"), true);
  }
}

async function handleAuthSubmit(e) {
  if (e) e.preventDefault();
  if (!supabaseClient) {
    const detail = supabaseInitError?.message ? ` (${supabaseInitError.message})` : "";
    status((language === "en" ? "Account service is still loading or unavailable. Refresh the page and try again." : "Услугата за акаунти още се зарежда или не е достъпна. Презареди страницата и опитай отново.") + detail, true);
    return;
  }
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  const firstName = $("authFirstName")?.value.trim() || "";
  const lastName = $("authLastName")?.value.trim() || "";
  const confirm = $("authConfirm").value;
  const submit = $("authSubmit");
  if (recoveryMode) {
    const nextPassword = $("authNewPassword").value;
    const nextConfirm = $("authNewPasswordConfirm").value;
    if (nextPassword.length < 8 || nextPassword !== nextConfirm) {
      status(language === "en" ? "Use at least 8 characters and make sure both passwords match." : "Паролата трябва да е поне 8 символа и двете полета да съвпадат.", true);
      return;
    }
    submit.disabled = true;
    try {
      const { error } = await supabaseClient.auth.updateUser({ password: nextPassword });
      if (error) throw error;
      recoveryMode = false;
      $("authNewPassword").value = $("authNewPasswordConfirm").value = "";
      status(language === "en" ? "Password updated successfully." : "Паролата е сменена успешно.", false, true);
      setTimeout(closeAuth, 1200);
    } catch (err) { status(err.message || "Password update failed.", true); }
    finally { submit.disabled = false; }
    return;
  }
  if (password.length < 8) {
    status(language === "en" ? "Password must contain at least 8 characters." : "Паролата трябва да е поне 8 символа.", true);
    return;
  }
  if (authMode === "signup" && (!firstName || !lastName)) {
    status(language === "en" ? "Enter your first and last name." : "Въведи собствено име и фамилия.", true);
    return;
  }
  if (authMode === "signup" && password !== confirm) {
    status(language === "en" ? "Passwords do not match." : "Паролите не съвпадат.", true);
    return;
  }
  submit.disabled = true;
  status(language === "en" ? "Please wait..." : "Изчакай...");
  try {
    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: { first_name: firstName, last_name: lastName, display_name: `${firstName} ${lastName}`.trim() }
        }
      });
      if (error) throw error;
      clearAuthFields();
      if (data.session) {
        status(language === "en" ? "Your account is ready. You are signed in." : "Акаунтът ти е готов. Вече си влязъл.", false, true);
        $("authOpen").textContent = language === "en" ? "Sign out" : "Изход";
      } else {
        status(language === "en"
          ? "Registration received. Open the confirmation email sent to your address, then follow its link to return to POSSIMIND. If you do not see it, check Spam."
          : "Регистрацията е приета. Отвори имейла за потвърждение и натисни линка, за да се върнеш в POSSIMIND. Ако не го виждаш, провери и папка Спам.", false, true);
        authForm.hidden = true;
        document.querySelector(".auth-divider").hidden = true;
        document.querySelector(".auth-providers").hidden = true;
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      clearAuthFields();
      status(language === "en" ? "Welcome back. You are signed in." : "Добре дошъл обратно. Вече си влязъл.", false, true);
      $("authOpen").textContent = language === "en" ? "Sign out" : "Изход";
      showDashboard((await supabaseClient.auth.getUser()).data.user);
      setTimeout(closeAuth, 500);
    }
  } catch (err) {
    status(err.message || (language === "en" ? "Authentication failed." : "Грешка при удостоверяване."), true);
  } finally {
    submit.disabled = false;
  }
}

// Bind both form submission (keyboard) and a direct button action (mobile Safari).
if (authForm) authForm.addEventListener("submit", handleAuthSubmit);
const authSubmitButton = $("authSubmit");
if (authSubmitButton) {
  authSubmitButton.type = "button";
  authSubmitButton.addEventListener("click", () => {
    if (authForm && typeof authForm.reportValidity === "function" && !authForm.reportValidity()) return;
    handleAuthSubmit();
  });
}

$("forgotPassword").addEventListener("click", async () => {
  if (!supabaseClient) return status(language === "en" ? "Account service is not ready." : "Услугата за акаунти не е готова.", true);
  const email = $("authEmail").value.trim();
  if (!email) {
    status(language === "en" ? "Enter your email address first." : "Първо въведи имейл адреса си.", true);
    $("authEmail").focus();
    return;
  }
  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/` });
    if (error) throw error;
    status(language === "en" ? "Password reset link sent. Check your email, including Spam." : "Изпратихме линк за смяна на паролата. Провери имейла и папка Спам.", false, true);
  } catch (err) { status(err.message || "Could not send reset email.", true); }
});
$("googleAuth").addEventListener("click", async () => {
  if (!supabaseClient) return status(language === "en" ? "Account service is not ready." : "Услугата за акаунти не е готова.", true);
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin }
  });
  if (error) status(error.message, true);
});
$("appleAuth").addEventListener("click", () => status(
  language === "en" ? "Apple sign-in has not been configured yet." : "Входът с Apple още не е настроен.", true
));

// Surface Supabase confirmation-link errors instead of leaving a blank or confusing page.
const authParams = new URLSearchParams(window.location.search);
const authError = authParams.get("error_description") || authParams.get("error");
if (authError) {
  openAuth("login");
  status(authError, true);
}

document.addEventListener("DOMContentLoaded", () => {
  const upgradeButton = document.getElementById("profileUpgrade");
  if (upgradeButton) upgradeButton.addEventListener("click", () => {
    showPublicSite();
    window.location.hash = "premium";
    setTimeout(() => document.getElementById("premium")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  });
});

setLanguage(language);
initSupabase();
