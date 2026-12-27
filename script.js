const SUPABASE_URL = "https://tqvvkfoyribueueddncj.supabase.co";
const SUPABASE_KEY = "sb_publishable_60hsgVLbVEssJ_5ZXG9fkg_JcdSKzH1";

const translations = {
  en: {
    navFeatures:"Features",navHow:"How it works",navEarly:"Get early access",
    eyebrow:"YOUR EVERYDAY AI COMPANION",
    headline:'One mind.<br><span>Many possibilities.</span>',
    lead:"Bring your everyday life into focus. Plan, organise, explore and get things done — all in one intelligent space.",
    cta:"Discover POSSIMIND",explore:"Explore features",
    trust:"One place for the things that matter.",appSub:"Your space. Your possibilities.",
    welcome:"WELCOME BACK",greeting:"Hello, Alex",
    question:"What would you like to do today?",ask:"Ask POSSIMIND anything...",
    yourSpace:"Your space",seeAll:"See all",
    smart:"A little more organised",smartSub:"Your day, in one place",
    reminders:"Never miss a moment",remindersSub:"Helpful reminders",
    featuresEyebrow:"ONE CONNECTED EXPERIENCE",
    featuresTitle:'More clarity.<br><span>Less switching.</span>',
    featuresLead:"The tools you need, thoughtfully brought together in one place.",
    travelDesc:"Keep trips, bookings and travel plans organised in one place.",
    dailyDesc:"Bring tasks, meetings and reminders into a clearer daily flow.",
    aiDesc:"A helpful AI space for questions, ideas and everyday tasks.",
    financeDesc:"Follow the markets and the information that matters to you.",
    weatherDesc:"Check conditions and forecasts wherever life takes you.",
    sportDesc:"Keep up with scores, fixtures, standings and your favourites.",
    lifeDesc:"Keep important documents, dates, warranties and personal reminders close at hand.",
    howEyebrow:"SIMPLE BY DESIGN",
    howTitle:'Your world.<br><span>One intelligent space.</span>',
    howLead:"POSSIMIND is being designed to make everyday organisation feel simpler, more connected and more personal.",
    step1:"Bring it together",step1p:"Keep your everyday tools and information in one place.",
    step2:"Make it yours",step2p:"Choose what matters to you and shape your own experience.",
    step3:"Move forward",step3p:"Spend less time switching between apps and more time on life.",
    premiumEyebrow:"MORE POSSIBILITIES",
    premiumTitle:'Your way. <span>Your choice.</span>',
    premiumLead:"Start with the essentials. Upgrade when you want more from POSSIMIND.",
    noAds:"No advertising. Your experience stays yours.",
    earlyEyebrow:"BE PART OF WHAT'S NEXT",
    earlyTitle:'A new way to organise<br><span>what matters.</span>',
    earlyLead:"POSSIMIND is taking shape. Join the early access list and follow the journey.",
    join:"Join the list ↗",
    formNote:"Early access interest form preview.",
    footer:"All rights reserved."
  },
  bg: {
    navFeatures:"Функции",navHow:"Как работи",navEarly:"Ранен достъп",
    eyebrow:"ТВОЯТ ЕЖЕДНЕВЕН AI ПОМОЩНИК",
    headline:'Един ум.<br><span>Безброй възможности.</span>',
    lead:"Подреди ежедневието си. Планирай, организирай, откривай и изпълнявай задачи — на едно интелигентно място.",
    cta:"Открий POSSIMIND",explore:"Разгледай функциите",
    trust:"Едно място за важните неща.",appSub:"Твоето пространство. Твоите възможности.",
    welcome:"ОТНОВО СИ ТУК",greeting:"Здравей, Алекс",
    question:"Какво искаш да направиш днес?",ask:"Попитай POSSIMIND...",
    yourSpace:"Твоето пространство",seeAll:"Виж всички",
    smart:"По-добра организация",smartSub:"Денят ти на едно място",
    reminders:"Не пропускай важното",remindersSub:"Полезни напомняния",
    featuresEyebrow:"ЕДНО СВЪРЗАНО ПРЕЖИВЯВАНЕ",
    featuresTitle:'Повече яснота.<br><span>По-малко превключване.</span>',
    featuresLead:"Инструментите, от които имаш нужда, събрани на едно място.",
    travelDesc:"Пътувания, резервации и планове — организирани на едно място.",
    dailyDesc:"Задачи, срещи и напомняния в по-ясен дневен план.",
    aiDesc:"AI пространство за въпроси, идеи и ежедневни задачи.",
    financeDesc:"Следи пазарите и информацията, която е важна за теб.",
    weatherDesc:"Проверявай времето и прогнозите, където и да си.",
    sportDesc:"Следи резултати, програми, класирания и любимите си отбори.",
    lifeDesc:"Съхранявай важни документи, дати, гаранции и лични напомняния.",
    howEyebrow:"СЪЗДАДЕНО ДА Е ЛЕСНО",
    howTitle:'Твоят свят.<br><span>Едно интелигентно място.</span>',
    howLead:"POSSIMIND се създава, за да направи ежедневната организация по-лесна, свързана и лична.",
    step1:"Събери всичко",step1p:"Дръж ежедневните си инструменти и информация на едно място.",
    step2:"Направи го свое",step2p:"Избери кое е важно за теб и оформи своето преживяване.",
    step3:"Продължи напред",step3p:"По-малко време между приложенията и повече време за живота.",
    premiumEyebrow:"ПОВЕЧЕ ВЪЗМОЖНОСТИ",
    premiumTitle:'По твоя начин. <span>Твой избор.</span>',
    premiumLead:"Започни с основните функции. Премини към Premium, когато поискаш повече.",
    noAds:"Без реклами. Преживяването остава твое.",
    earlyEyebrow:"БЪДИ ЧАСТ ОТ СЛЕДВАЩОТО",
    earlyTitle:'Нов начин да подредиш<br><span>важните неща.</span>',
    earlyLead:"POSSIMIND се изгражда. Запиши се за ранен достъп и следи развитието.",
    join:"Запиши се ↗",
    formNote:"Демонстрационна форма за ранен достъп.",
    footer:"Всички права запазени."
  }
};

let language = "en";
let supabase = null;
let authMode = "create";

const $ = id => document.getElementById(id);

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });

  $("langToggle").innerHTML =
    (lang === "en" ? "EN" : "БГ") + " <span>⌄</span>";

  $("emailInput").placeholder =
    lang === "en" ? "Your email address" : "Твоят имейл адрес";
}

$("langToggle").addEventListener("click", () => {
  setLanguage(language === "en" ? "bg" : "en");
});

$("menuToggle").addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.toggle("open");
});

document.querySelectorAll(".desktop-nav a").forEach(a => {
  a.addEventListener("click", () => {
    document.querySelector(".desktop-nav").classList.remove("open");
  });
});

$("year").textContent = new Date().getFullYear();

$("signupForm").addEventListener("submit", e => {
  e.preventDefault();
  $("formNote").textContent =
    language === "en"
      ? "Thank you! Early access registration will be connected soon."
      : "Благодарим! Регистрацията за ранен достъп ще бъде свързана скоро.";
});

const authOverlay = $("authOverlay");
const authModal = authOverlay.querySelector(".auth-modal");
const authStatus = $("authStatus");
const authForm = $("authForm");
const createTab = $("createTab");
const loginTab = $("loginTab");

function showStatus(message, error = false) {
  authStatus.textContent = message;
  authStatus.style.color = error ? "#ff7777" : "";
}

function openAuth(mode = "create") {
  setAuthMode(mode);
  authOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAuth() {
  authOverlay.hidden = true;
  document.body.style.overflow = "";
}

function setAuthMode(mode) {
  authMode = mode;
  const login = mode === "login";

  authModal.classList.toggle("login-mode", login);
  createTab.classList.toggle("active", !login);
  loginTab.classList.toggle("active", login);

  $("authTitle").textContent = login ? "Welcome back" : "Create your account";
  $("authIntro").textContent = login
    ? "Sign in to your POSSIMIND space."
    : "One account for all your possibilities.";
  $("authSubmit").textContent = login ? "Sign in" : "Create account";
  $("authPassword").autocomplete = login ? "current-password" : "new-password";
  $("authConfirm").required = !login;
  showStatus("");
}

$("authOpen").addEventListener("click", async () => {
  if (!supabase) {
    openAuth("create");
    showStatus("Connecting to Supabase. Please wait.");
    return;
  }

  const { data } = await supabase.auth.getSession();

  if (data.session) {
    const { error } = await supabase.auth.signOut();
    showStatus(error ? error.message : "You have signed out.");
    $("authOpen").textContent = "Sign in";
  } else {
    openAuth("create");
  }
});

$("authClose").addEventListener("click", closeAuth);

authOverlay.addEventListener("click", e => {
  if (e.target === authOverlay) closeAuth();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !authOverlay.hidden) closeAuth();
});

createTab.addEventListener("click", () => setAuthMode("create"));
loginTab.addEventListener("click", () => setAuthMode("login"));

async function startSupabase() {
  try {
    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    const { data } = await supabase.auth.getSession();

    if (data.session) $("authOpen").textContent = "Sign out";

    supabase.auth.onAuthStateChange((_event, session) => {
      $("authOpen").textContent = session ? "Sign out" : "Sign in";
    });

    console.log("POSSIMIND connected to Supabase.");
  } catch (error) {
    console.error("Supabase connection error:", error);
    openAuth("create");
    showStatus("Could not connect to Supabase. Check your internet connection.", true);
  }
}

authForm.addEventListener("submit", async e => {
  e.preventDefault();

  if (!supabase) {
    showStatus("Supabase is still connecting. Try again in a moment.", true);
    return;
  }

  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  const confirm = $("authConfirm").value;
  const submitButton = $("authSubmit");

  if (password.length < 8) {
    showStatus("Use a password with at least 8 characters.", true);
    return;
  }

  if (authMode === "create" && password !== confirm) {
    showStatus("The passwords do not match.", true);
    return;
  }

  submitButton.disabled = true;
  showStatus("Please wait...");

  try {
    if (authMode === "create") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;

      if (data.session) {
        showStatus("Your account has been created successfully.");
        $("authOpen").textContent = "Sign out";
      } else {
        showStatus("Registration received. Check your email to confirm your account.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      showStatus("Welcome back! You are signed in.");
      $("authOpen").textContent = "Sign out";
      authForm.reset();
      setTimeout(closeAuth, 1200);
    }
  } catch (error) {
    showStatus(error.message || "Authentication failed.", true);
  } finally {
    submitButton.disabled = false;
  }
});

$("googleAuth").addEventListener("click", async () => {
  if (!supabase) {
    showStatus("Supabase is still connecting.", true);
    return;
  }

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin }
  });

  if (error) showStatus(error.message, true);
});

$("appleAuth").addEventListener("click", () => {
  showStatus("Apple sign-in will be configured later.", true);
});

startSupabase();
