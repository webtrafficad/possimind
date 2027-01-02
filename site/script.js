const SUPABASE_URL = "https://tqvvkfoyribueueddncj.supabase.co";
const SUPABASE_KEY = "sb_publishable_60hsgVLbVEssJ_5ZXG9fkg_JcdSKzH1";

const POSSIMIND_API_BASE = "https://possimind-api.kokoaleksiev.workers.dev";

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
  },
  de: {navFeatures:"Funktionen",navHow:"So funktioniert es",signIn:"Anmelden",eyebrow:"DEIN KI-BEGLEITER FÜR JEDEN TAG",headline:'Ein Geist.<br><span>Viele Möglichkeiten.</span>',lead:"Bringe deinen Alltag in den Fokus. Plane, organisiere und erledige alles an einem intelligenten Ort.",cta:"POSSIMIND entdecken <span>↗</span>",explore:"Funktionen ansehen <span>↓</span>",trust:"Ein Ort für alles Wichtige.",appSub:"Dein Raum. Deine Möglichkeiten.",welcome:"WILLKOMMEN ZURÜCK",greeting:"Hallo",question:"Was möchtest du heute erledigen?",ask:"Frag POSSIMIND...",yourSpace:"Dein Bereich",seeAll:"Alle ansehen",smart:"Besser organisiert",smartSub:"Dein Tag an einem Ort",reminders:"Nichts verpassen",remindersSub:"Hilfreiche Erinnerungen",featuresEyebrow:"EIN VERBUNDENES ERLEBNIS",featuresTitle:'Mehr Klarheit.<br><span>Weniger Wechsel.</span>',featuresLead:"Die Werkzeuge, die du brauchst, an einem Ort.",travelDesc:"Reisen, Buchungen und Pläne an einem Ort organisieren.",dailyDesc:"Aufgaben, Termine und Erinnerungen übersichtlich verwalten.",aiDesc:"Ein KI-Bereich für Fragen, Ideen und tägliche Aufgaben.",financeDesc:"Märkte und wichtige Informationen verfolgen.",weatherDesc:"Wetter und Vorhersagen überall prüfen.",sportDesc:"Ergebnisse, Spielpläne und Tabellen verfolgen.",lifeDesc:"Dokumente, Termine, Garantien und Erinnerungen griffbereit halten.",chargeDesc:"Ladestationen für Elektrofahrzeuge auf einer Karte finden.",howEyebrow:"EINFACH GESTALTET",howTitle:'Deine Welt.<br><span>Ein intelligenter Ort.</span>',howLead:"POSSIMIND macht die tägliche Organisation einfacher und persönlicher.",step1:"Alles zusammenbringen",step1p:"Alltägliche Werkzeuge und Informationen an einem Ort.",step2:"Mach es zu deinem",step2p:"Wähle, was wichtig ist, und gestalte deinen Bereich.",step3:"Weiterkommen",step3p:"Weniger App-Wechsel, mehr Zeit fürs Leben.",premiumEyebrow:"MEHR MÖGLICHKEITEN",premiumTitle:'Dein Weg. <span>Deine Wahl.</span>',premiumLead:"Beginne mit dem Wesentlichen. Upgrade, wenn du mehr möchtest.",noAds:"Keine Werbung. Dein Erlebnis bleibt privat.",earlyEyebrow:"SEI DABEI",earlyTitle:'Eine neue Art,<br><span>Wichtiges zu organisieren.</span>',earlyLead:"POSSIMIND entsteht. Melde dich für den frühen Zugang an.",join:"Jetzt anmelden ↗",formNote:"Vorschau des Early-Access-Formulars.",footer:"Alle Rechte vorbehalten."},
  fr: {navFeatures:"Fonctionnalités",navHow:"Comment ça marche",signIn:"Connexion",eyebrow:"TON ASSISTANT IA AU QUOTIDIEN",headline:'Un esprit.<br><span>De nombreuses possibilités.</span>',lead:"Organise ton quotidien. Planifie, explore et avance depuis un espace intelligent.",cta:"Découvrir POSSIMIND <span>↗</span>",explore:"Voir les fonctions <span>↓</span>",trust:"Un seul endroit pour l’essentiel.",appSub:"Ton espace. Tes possibilités.",welcome:"BON RETOUR",greeting:"Bonjour",question:"Que souhaites-tu faire aujourd’hui ?",ask:"Demande à POSSIMIND...",yourSpace:"Ton espace",seeAll:"Tout voir",smart:"Mieux organisé",smartSub:"Ta journée au même endroit",reminders:"Ne manque rien",remindersSub:"Rappels utiles",featuresEyebrow:"UNE EXPÉRIENCE CONNECTÉE",featuresTitle:'Plus de clarté.<br><span>Moins de changements.</span>',featuresLead:"Les outils essentiels réunis au même endroit.",travelDesc:"Organise voyages, réservations et itinéraires.",dailyDesc:"Gère tâches, réunions et rappels plus simplement.",aiDesc:"Un espace IA pour tes questions et tes idées.",financeDesc:"Suis les marchés et les informations importantes.",weatherDesc:"Consulte la météo et les prévisions partout.",sportDesc:"Suis scores, calendriers et classements.",lifeDesc:"Garde documents, dates et garanties à portée de main.",chargeDesc:"Trouve des bornes de recharge sur une carte.",howEyebrow:"SIMPLE PAR CONCEPTION",howTitle:'Ton monde.<br><span>Un espace intelligent.</span>',howLead:"POSSIMIND simplifie l’organisation quotidienne.",step1:"Tout réunir",step1p:"Tes outils et informations au même endroit.",step2:"Personnaliser",step2p:"Choisis ce qui compte pour toi.",step3:"Avancer",step3p:"Moins de changements d’applications, plus de temps.",premiumEyebrow:"PLUS DE POSSIBILITÉS",premiumTitle:'Ta méthode. <span>Ton choix.</span>',premiumLead:"Commence par l’essentiel et passe à Premium quand tu veux.",noAds:"Sans publicité. Ton expérience reste la tienne.",earlyEyebrow:"REJOINS L’AVENTURE",earlyTitle:'Une nouvelle façon<br><span>d’organiser l’essentiel.</span>',earlyLead:"POSSIMIND se construit. Inscris-toi pour un accès anticipé.",join:"Rejoindre ↗",formNote:"Aperçu du formulaire d’accès anticipé.",footer:"Tous droits réservés."},
  es: {navFeatures:"Funciones",navHow:"Cómo funciona",signIn:"Iniciar sesión",eyebrow:"TU ASISTENTE IA DIARIO",headline:'Una mente.<br><span>Muchas posibilidades.</span>',lead:"Organiza tu día. Planifica, explora y completa tareas desde un espacio inteligente.",cta:"Descubrir POSSIMIND <span>↗</span>",explore:"Ver funciones <span>↓</span>",trust:"Un lugar para lo importante.",appSub:"Tu espacio. Tus posibilidades.",welcome:"BIENVENIDO DE NUEVO",greeting:"Hola",question:"¿Qué quieres hacer hoy?",ask:"Pregunta a POSSIMIND...",yourSpace:"Tu espacio",seeAll:"Ver todo",smart:"Más organización",smartSub:"Tu día en un solo lugar",reminders:"No te pierdas nada",remindersSub:"Recordatorios útiles",featuresEyebrow:"UNA EXPERIENCIA CONECTADA",featuresTitle:'Más claridad.<br><span>Menos cambios.</span>',featuresLead:"Las herramientas que necesitas, reunidas en un lugar.",travelDesc:"Organiza viajes, reservas y planes.",dailyDesc:"Gestiona tareas, reuniones y recordatorios.",aiDesc:"Un espacio de IA para preguntas e ideas.",financeDesc:"Sigue los mercados y la información importante.",weatherDesc:"Consulta el tiempo y las previsiones.",sportDesc:"Sigue resultados, partidos y clasificaciones.",lifeDesc:"Ten documentos, fechas y garantías a mano.",chargeDesc:"Encuentra puntos de carga para vehículos eléctricos.",howEyebrow:"DISEÑADO PARA SER SIMPLE",howTitle:'Tu mundo.<br><span>Un espacio inteligente.</span>',howLead:"POSSIMIND hace más sencilla la organización diaria.",step1:"Reunirlo todo",step1p:"Tus herramientas e información en un solo lugar.",step2:"Hazlo tuyo",step2p:"Elige lo que es importante para ti.",step3:"Avanzar",step3p:"Menos cambios entre aplicaciones y más tiempo para vivir.",premiumEyebrow:"MÁS POSIBILIDADES",premiumTitle:'A tu manera. <span>A tu elección.</span>',premiumLead:"Empieza con lo esencial y mejora cuando quieras.",noAds:"Sin anuncios. Tu experiencia es tuya.",earlyEyebrow:"FORMA PARTE",earlyTitle:'Una nueva forma<br><span>de organizar lo importante.</span>',earlyLead:"POSSIMIND está en desarrollo. Únete al acceso anticipado.",join:"Unirme ↗",formNote:"Vista previa del formulario de acceso anticipado.",footer:"Todos los derechos reservados."},
  it: {navFeatures:"Funzioni",navHow:"Come funziona",signIn:"Accedi",eyebrow:"IL TUO ASSISTENTE IA QUOTIDIANO",headline:'Una mente.<br><span>Infinite possibilità.</span>',lead:"Organizza la tua quotidianità. Pianifica, esplora e completa attività in un unico spazio intelligente.",cta:"Scopri POSSIMIND <span>↗</span>",explore:"Esplora le funzioni <span>↓</span>",trust:"Un posto per ciò che conta.",appSub:"Il tuo spazio. Le tue possibilità.",welcome:"BENTORNATO",greeting:"Ciao",question:"Cosa vuoi fare oggi?",ask:"Chiedi a POSSIMIND...",yourSpace:"Il tuo spazio",seeAll:"Vedi tutto",smart:"Più organizzazione",smartSub:"La tua giornata in un posto",reminders:"Non perdere nulla",remindersSub:"Promemoria utili",featuresEyebrow:"UN’ESPERIENZA CONNESSA",featuresTitle:'Più chiarezza.<br><span>Meno passaggi.</span>',featuresLead:"Gli strumenti che ti servono, riuniti in un unico posto.",travelDesc:"Organizza viaggi, prenotazioni e programmi.",dailyDesc:"Gestisci attività, riunioni e promemoria.",aiDesc:"Uno spazio IA per domande e idee.",financeDesc:"Segui i mercati e le informazioni importanti.",weatherDesc:"Controlla meteo e previsioni ovunque.",sportDesc:"Segui risultati, partite e classifiche.",lifeDesc:"Tieni a portata di mano documenti, date e garanzie.",chargeDesc:"Trova stazioni di ricarica per veicoli elettrici.",howEyebrow:"SEMPLICE PER DESIGN",howTitle:'Il tuo mondo.<br><span>Uno spazio intelligente.</span>',howLead:"POSSIMIND rende più semplice l’organizzazione quotidiana.",step1:"Riunisci tutto",step1p:"Strumenti e informazioni in un unico posto.",step2:"Fallo tuo",step2p:"Scegli ciò che conta per te.",step3:"Vai avanti",step3p:"Meno passaggi tra app e più tempo per la vita.",premiumEyebrow:"PIÙ POSSIBILITÀ",premiumTitle:'A modo tuo. <span>A tua scelta.</span>',premiumLead:"Inizia con l’essenziale. Passa a Premium quando vuoi.",noAds:"Nessuna pubblicità. La tua esperienza resta tua.",earlyEyebrow:"ENTRA NEL PROGETTO",earlyTitle:'Un nuovo modo<br><span>di organizzare ciò che conta.</span>',earlyLead:"POSSIMIND è in sviluppo. Iscriviti per l’accesso anticipato.",join:"Iscriviti ↗",formNote:"Anteprima del modulo di accesso anticipato.",footer:"Tutti i diritti riservati."},
  pt: {navFeatures:"Funcionalidades",navHow:"Como funciona",signIn:"Entrar",eyebrow:"O TEU ASSISTENTE IA DIÁRIO",headline:'Uma mente.<br><span>Muitas possibilidades.</span>',lead:"Organiza o teu dia. Planeia, explora e conclui tarefas num espaço inteligente.",cta:"Descobrir POSSIMIND <span>↗</span>",explore:"Ver funcionalidades <span>↓</span>",trust:"Um lugar para o que importa.",appSub:"O teu espaço. As tuas possibilidades.",welcome:"BEM-VINDO DE VOLTA",greeting:"Olá",question:"O que queres fazer hoje?",ask:"Pergunta ao POSSIMIND...",yourSpace:"O teu espaço",seeAll:"Ver tudo",smart:"Mais organização",smartSub:"O teu dia num só lugar",reminders:"Não percas nada",remindersSub:"Lembretes úteis",featuresEyebrow:"UMA EXPERIÊNCIA LIGADA",featuresTitle:'Mais clareza.<br><span>Menos mudanças.</span>',featuresLead:"As ferramentas de que precisas, reunidas num só lugar.",travelDesc:"Organiza viagens, reservas e planos.",dailyDesc:"Gere tarefas, reuniões e lembretes.",aiDesc:"Um espaço IA para perguntas e ideias.",financeDesc:"Acompanha mercados e informação importante.",weatherDesc:"Consulta o tempo e as previsões.",sportDesc:"Acompanha resultados, jogos e classificações.",lifeDesc:"Mantém documentos, datas e garantias à mão.",chargeDesc:"Encontra pontos de carregamento para veículos elétricos.",howEyebrow:"SIMPLES POR DESIGN",howTitle:'O teu mundo.<br><span>Um espaço inteligente.</span>',howLead:"O POSSIMIND simplifica a organização diária.",step1:"Reunir tudo",step1p:"Ferramentas e informação num só lugar.",step2:"Personaliza",step2p:"Escolhe o que é importante para ti.",step3:"Avança",step3p:"Menos mudanças entre aplicações e mais tempo para viver.",premiumEyebrow:"MAIS POSSIBILIDADES",premiumTitle:'À tua maneira. <span>À tua escolha.</span>',premiumLead:"Começa pelo essencial e atualiza quando quiseres.",noAds:"Sem publicidade. A experiência é tua.",earlyEyebrow:"FAZ PARTE",earlyTitle:'Uma nova forma<br><span>de organizar o que importa.</span>',earlyLead:"O POSSIMIND está a ser criado. Junta-te ao acesso antecipado.",join:"Participar ↗",formNote:"Pré-visualização do formulário de acesso antecipado.",footer:"Todos os direitos reservados."},
  nl: {navFeatures:"Functies",navHow:"Hoe het werkt",signIn:"Inloggen",eyebrow:"JOUW DAGELIJKSE AI-ASSISTENT",headline:'Eén geest.<br><span>Veel mogelijkheden.</span>',lead:"Breng je dagelijks leven op orde. Plan, ontdek en regel zaken op één slimme plek.",cta:"Ontdek POSSIMIND <span>↗</span>",explore:"Bekijk functies <span>↓</span>",trust:"Eén plek voor wat belangrijk is.",appSub:"Jouw ruimte. Jouw mogelijkheden.",welcome:"WELKOM TERUG",greeting:"Hallo",question:"Wat wil je vandaag doen?",ask:"Vraag POSSIMIND...",yourSpace:"Jouw ruimte",seeAll:"Alles bekijken",smart:"Beter georganiseerd",smartSub:"Je dag op één plek",reminders:"Mis niets",remindersSub:"Handige herinneringen",featuresEyebrow:"ÉÉN VERBONDEN ERVARING",featuresTitle:'Meer overzicht.<br><span>Minder schakelen.</span>',featuresLead:"De tools die je nodig hebt, op één plek.",travelDesc:"Organiseer reizen, boekingen en plannen.",dailyDesc:"Beheer taken, afspraken en herinneringen.",aiDesc:"Een AI-ruimte voor vragen en ideeën.",financeDesc:"Volg markten en belangrijke informatie.",weatherDesc:"Bekijk weer en verwachtingen overal.",sportDesc:"Volg uitslagen, wedstrijden en standen.",lifeDesc:"Houd documenten, data en garanties bij de hand.",chargeDesc:"Vind laadstations voor elektrische voertuigen.",howEyebrow:"EENVOUDIG ONTWORPEN",howTitle:'Jouw wereld.<br><span>Eén slimme ruimte.</span>',howLead:"POSSIMIND maakt dagelijkse organisatie eenvoudiger.",step1:"Breng alles samen",step1p:"Je dagelijkse tools en informatie op één plek.",step2:"Maak het persoonlijk",step2p:"Kies wat voor jou belangrijk is.",step3:"Ga vooruit",step3p:"Minder wisselen tussen apps, meer tijd voor het leven.",premiumEyebrow:"MEER MOGELIJKHEDEN",premiumTitle:'Jouw manier. <span>Jouw keuze.</span>',premiumLead:"Begin met de basis en upgrade wanneer je wilt.",noAds:"Geen advertenties. Jouw ervaring blijft van jou.",earlyEyebrow:"DOE MEE",earlyTitle:'Een nieuwe manier<br><span>om belangrijke zaken te organiseren.</span>',earlyLead:"POSSIMIND wordt ontwikkeld. Meld je aan voor vroege toegang.",join:"Aanmelden ↗",formNote:"Voorbeeld van het formulier voor vroege toegang.",footer:"Alle rechten voorbehouden."},
  pl: {navFeatures:"Funkcje",navHow:"Jak to działa",signIn:"Zaloguj się",eyebrow:"TWÓJ CODZIENNY ASYSTENT AI",headline:'Jeden umysł.<br><span>Wiele możliwości.</span>',lead:"Uporządkuj codzienność. Planuj, odkrywaj i realizuj zadania w jednym inteligentnym miejscu.",cta:"Odkryj POSSIMIND <span>↗</span>",explore:"Poznaj funkcje <span>↓</span>",trust:"Jedno miejsce na ważne sprawy.",appSub:"Twoja przestrzeń. Twoje możliwości.",welcome:"WITAJ PONOWNIE",greeting:"Cześć",question:"Co chcesz dziś zrobić?",ask:"Zapytaj POSSIMIND...",yourSpace:"Twoja przestrzeń",seeAll:"Zobacz wszystko",smart:"Lepsza organizacja",smartSub:"Twój dzień w jednym miejscu",reminders:"Nic nie przegap",remindersSub:"Przydatne przypomnienia",featuresEyebrow:"POŁĄCZONE DOŚWIADCZENIE",featuresTitle:'Więcej jasności.<br><span>Mniej przełączania.</span>',featuresLead:"Potrzebne narzędzia zebrane w jednym miejscu.",travelDesc:"Organizuj podróże, rezerwacje i plany.",dailyDesc:"Zarządzaj zadaniami, spotkaniami i przypomnieniami.",aiDesc:"Przestrzeń AI na pytania i pomysły.",financeDesc:"Śledź rynki i ważne informacje.",weatherDesc:"Sprawdzaj pogodę i prognozy.",sportDesc:"Śledź wyniki, mecze i tabele.",lifeDesc:"Miej pod ręką dokumenty, daty i gwarancje.",chargeDesc:"Znajdź stacje ładowania pojazdów elektrycznych.",howEyebrow:"PROSTOTA W PROJEKCIE",howTitle:'Twój świat.<br><span>Jedna inteligentna przestrzeń.</span>',howLead:"POSSIMIND upraszcza codzienną organizację.",step1:"Połącz wszystko",step1p:"Codzienne narzędzia i informacje w jednym miejscu.",step2:"Dostosuj do siebie",step2p:"Wybierz to, co jest dla Ciebie ważne.",step3:"Idź naprzód",step3p:"Mniej przełączania aplikacji, więcej czasu dla życia.",premiumEyebrow:"WIĘCEJ MOŻLIWOŚCI",premiumTitle:'Po swojemu. <span>Twój wybór.</span>',premiumLead:"Zacznij od podstaw i przejdź na Premium, gdy zechcesz.",noAds:"Bez reklam. Twoje doświadczenie należy do Ciebie.",earlyEyebrow:"DOŁĄCZ",earlyTitle:'Nowy sposób<br><span>organizowania ważnych spraw.</span>',earlyLead:"POSSIMIND powstaje. Dołącz do wczesnego dostępu.",join:"Dołącz ↗",formNote:"Podgląd formularza wczesnego dostępu.",footer:"Wszelkie prawa zastrzeżone."},
  ro: {navFeatures:"Funcții",navHow:"Cum funcționează",signIn:"Autentificare",eyebrow:"ASISTENTUL TĂU AI ZILNIC",headline:'O minte.<br><span>Multe posibilități.</span>',lead:"Organizează-ți ziua. Planifică, explorează și rezolvă sarcini într-un singur spațiu inteligent.",cta:"Descoperă POSSIMIND <span>↗</span>",explore:"Vezi funcțiile <span>↓</span>",trust:"Un loc pentru lucrurile importante.",appSub:"Spațiul tău. Posibilitățile tale.",welcome:"BINE AI REVENIT",greeting:"Salut",question:"Ce dorești să faci astăzi?",ask:"Întreabă POSSIMIND...",yourSpace:"Spațiul tău",seeAll:"Vezi tot",smart:"Mai bine organizat",smartSub:"Ziua ta într-un singur loc",reminders:"Nu rata nimic",remindersSub:"Mementouri utile",featuresEyebrow:"O EXPERIENȚĂ CONECTATĂ",featuresTitle:'Mai multă claritate.<br><span>Mai puține schimbări.</span>',featuresLead:"Instrumentele de care ai nevoie, într-un singur loc.",travelDesc:"Organizează călătorii, rezervări și planuri.",dailyDesc:"Gestionează sarcini, întâlniri și mementouri.",aiDesc:"Un spațiu AI pentru întrebări și idei.",financeDesc:"Urmărește piețele și informațiile importante.",weatherDesc:"Verifică vremea și prognozele.",sportDesc:"Urmărește scoruri, meciuri și clasamente.",lifeDesc:"Păstrează documentele, datele și garanțiile la îndemână.",chargeDesc:"Găsește stații de încărcare pentru vehicule electrice.",howEyebrow:"SIMPLU PRIN DESIGN",howTitle:'Lumea ta.<br><span>Un spațiu inteligent.</span>',howLead:"POSSIMIND simplifică organizarea zilnică.",step1:"Adună totul",step1p:"Instrumente și informații într-un singur loc.",step2:"Personalizează",step2p:"Alege ce contează pentru tine.",step3:"Mergi mai departe",step3p:"Mai puține aplicații, mai mult timp pentru viață.",premiumEyebrow:"MAI MULTE POSIBILITĂȚI",premiumTitle:'În felul tău. <span>Alegerea ta.</span>',premiumLead:"Începe cu elementele esențiale și treci la Premium când dorești.",noAds:"Fără reclame. Experiența îți aparține.",earlyEyebrow:"ALĂTURĂ-TE",earlyTitle:'Un mod nou<br><span>de a organiza ce contează.</span>',earlyLead:"POSSIMIND este în dezvoltare. Înscrie-te pentru acces timpuriu.",join:"Înscrie-te ↗",formNote:"Previzualizare formular de acces timpuriu.",footer:"Toate drepturile rezervate."},
  tr: {navFeatures:"Özellikler",navHow:"Nasıl çalışır",signIn:"Giriş yap",eyebrow:"GÜNLÜK YAPAY ZEKÂ ASİSTANIN",headline:'Tek zihin.<br><span>Birçok olasılık.</span>',lead:"Günlük hayatını düzenle. Planla, keşfet ve işlerini tek bir akıllı alanda tamamla.",cta:"POSSIMIND’i keşfet <span>↗</span>",explore:"Özellikleri keşfet <span>↓</span>",trust:"Önemli şeyler için tek yer.",appSub:"Alanınız. Olasılıklarınız.",welcome:"TEKRAR HOŞ GELDİN",greeting:"Merhaba",question:"Bugün ne yapmak istersin?",ask:"POSSIMIND’e sor...",yourSpace:"Alanınız",seeAll:"Tümünü gör",smart:"Daha düzenli",smartSub:"Günün tek bir yerde",reminders:"Hiçbir şeyi kaçırma",remindersSub:"Yararlı hatırlatmalar",featuresEyebrow:"BAĞLANTILI DENEYİM",featuresTitle:'Daha fazla netlik.<br><span>Daha az geçiş.</span>',featuresLead:"İhtiyacın olan araçlar tek bir yerde.",travelDesc:"Seyahatleri, rezervasyonları ve planları düzenle.",dailyDesc:"Görevleri, toplantıları ve hatırlatmaları yönet.",aiDesc:"Sorular ve fikirler için yapay zekâ alanı.",financeDesc:"Piyasaları ve önemli bilgileri takip et.",weatherDesc:"Hava durumunu ve tahminleri kontrol et.",sportDesc:"Skorları, fikstürleri ve sıralamaları takip et.",lifeDesc:"Belgeleri, tarihleri ve garantileri elinin altında tut.",chargeDesc:"Elektrikli araç şarj istasyonlarını haritada bul.",howEyebrow:"SADE TASARIM",howTitle:'Dünyan.<br><span>Akıllı bir alan.</span>',howLead:"POSSIMIND günlük düzeni kolaylaştırır.",step1:"Hepsini bir araya getir",step1p:"Günlük araçların ve bilgilerin tek yerde.",step2:"Kendine göre düzenle",step2p:"Senin için önemli olanı seç.",step3:"İlerle",step3p:"Daha az uygulama geçişi, hayata daha çok zaman.",premiumEyebrow:"DAHA FAZLA OLASILIK",premiumTitle:'Senin yolun. <span>Senin seçimin.</span>',premiumLead:"Temel özelliklerle başla, istediğinde Premium’a geç.",noAds:"Reklam yok. Deneyim sana ait.",earlyEyebrow:"BİZE KATIL",earlyTitle:'Önemli olanı düzenlemenin<br><span>yeni yolu.</span>',earlyLead:"POSSIMIND geliştiriliyor. Erken erişime katıl.",join:"Katıl ↗",formNote:"Erken erişim formu önizlemesi.",footer:"Tüm hakları saklıdır."},
  el: {navFeatures:"Λειτουργίες",navHow:"Πώς λειτουργεί",signIn:"Σύνδεση",eyebrow:"Ο ΚΑΘΗΜΕΡΙΝΟΣ ΣΟΥ ΒΟΗΘΟΣ AI",headline:'Ένα μυαλό.<br><span>Πολλές δυνατότητες.</span>',lead:"Οργάνωσε την καθημερινότητά σου. Σχεδίασε και ολοκλήρωσε εργασίες σε έναν έξυπνο χώρο.",cta:"Ανακάλυψε το POSSIMIND <span>↗</span>",explore:"Δες τις λειτουργίες <span>↓</span>",trust:"Ένα μέρος για όσα έχουν σημασία.",appSub:"Ο χώρος σου. Οι δυνατότητές σου.",welcome:"ΚΑΛΩΣ ΗΡΘΕΣ ΞΑΝΑ",greeting:"Γεια σου",question:"Τι θέλεις να κάνεις σήμερα;",ask:"Ρώτησε το POSSIMIND...",yourSpace:"Ο χώρος σου",seeAll:"Δες όλα",smart:"Καλύτερη οργάνωση",smartSub:"Η μέρα σου σε ένα μέρος",reminders:"Μην ξεχάσεις τίποτα",remindersSub:"Χρήσιμες υπενθυμίσεις",featuresEyebrow:"ΜΙΑ ΣΥΝΔΕΔΕΜΕΝΗ ΕΜΠΕΙΡΙΑ",featuresTitle:'Περισσότερη σαφήνεια.<br><span>Λιγότερες εναλλαγές.</span>',featuresLead:"Τα εργαλεία που χρειάζεσαι, συγκεντρωμένα σε ένα μέρος.",travelDesc:"Οργάνωσε ταξίδια, κρατήσεις και σχέδια.",dailyDesc:"Διαχειρίσου εργασίες, συναντήσεις και υπενθυμίσεις.",aiDesc:"Χώρος AI για ερωτήσεις και ιδέες.",financeDesc:"Παρακολούθησε αγορές και σημαντικές πληροφορίες.",weatherDesc:"Έλεγξε τον καιρό και τις προβλέψεις.",sportDesc:"Παρακολούθησε σκορ, αγώνες και βαθμολογίες.",lifeDesc:"Έχε κοντά σου έγγραφα, ημερομηνίες και εγγυήσεις.",chargeDesc:"Βρες σταθμούς φόρτισης ηλεκτρικών οχημάτων.",howEyebrow:"ΑΠΛΟ ΑΠΟ ΣΧΕΔΙΑΣΜΟΥ",howTitle:'Ο κόσμος σου.<br><span>Ένας έξυπνος χώρος.</span>',howLead:"Το POSSIMIND απλοποιεί την καθημερινή οργάνωση.",step1:"Συγκέντρωσε τα πάντα",step1p:"Εργαλεία και πληροφορίες σε ένα μέρος.",step2:"Κάν’ το δικό σου",step2p:"Επίλεξε όσα έχουν σημασία για σένα.",step3:"Προχώρα",step3p:"Λιγότερες εφαρμογές, περισσότερος χρόνος για τη ζωή.",premiumEyebrow:"ΠΕΡΙΣΣΟΤΕΡΕΣ ΔΥΝΑΤΟΤΗΤΕΣ",premiumTitle:'Με τον τρόπο σου. <span>Δική σου επιλογή.</span>',premiumLead:"Ξεκίνα με τα βασικά και αναβάθμισε όποτε θέλεις.",noAds:"Χωρίς διαφημίσεις. Η εμπειρία σου παραμένει δική σου.",earlyEyebrow:"ΓΙΝΕ ΜΕΡΟΣ",earlyTitle:'Ένας νέος τρόπος<br><span>οργάνωσης όσων έχουν σημασία.</span>',earlyLead:"Το POSSIMIND δημιουργείται. Δήλωσε συμμετοχή για πρώιμη πρόσβαση.",join:"Συμμετοχή ↗",formNote:"Προεπισκόπηση φόρμας πρώιμης πρόσβασης.",footer:"Με επιφύλαξη παντός δικαιώματος."},
  zh: {navFeatures:"功能",navHow:"使用方式",signIn:"登录",eyebrow:"你的日常 AI 助手",headline:'一个思维。<br><span>无限可能。</span>',lead:"让日常生活更有条理。在一个智能空间中规划、探索并完成任务。",cta:"探索 POSSIMIND <span>↗</span>",explore:"查看功能 <span>↓</span>",trust:"把重要的事情集中在一处。",appSub:"你的空间，你的可能。",welcome:"欢迎回来",greeting:"你好",question:"今天想做些什么？",ask:"向 POSSIMIND 提问...",yourSpace:"你的空间",seeAll:"查看全部",smart:"更有条理",smartSub:"把一天安排在一处",reminders:"不错过重要时刻",remindersSub:"实用提醒",featuresEyebrow:"互联体验",featuresTitle:'更清晰。<br><span>更少切换。</span>',featuresLead:"你需要的工具，集中在一个地方。",travelDesc:"集中管理旅行、预订和行程。",dailyDesc:"清晰管理任务、会议和提醒。",aiDesc:"用于提问和创意的 AI 空间。",financeDesc:"关注市场和重要信息。",weatherDesc:"随时查看天气和预报。",sportDesc:"关注比分、赛程和排名。",lifeDesc:"随时查看重要文件、日期和保修。",chargeDesc:"在地图上查找电动汽车充电站。",howEyebrow:"简约设计",howTitle:'你的世界。<br><span>一个智能空间。</span>',howLead:"POSSIMIND 让日常管理更简单。",step1:"整合一切",step1p:"把日常工具和信息放在一处。",step2:"个性化设置",step2p:"选择对你重要的内容。",step3:"继续前进",step3p:"减少应用切换，把时间留给生活。",premiumEyebrow:"更多可能",premiumTitle:'你的方式。<span>你的选择。</span>',premiumLead:"从基础功能开始，随时升级 Premium。",noAds:"没有广告。体验由你掌控。",earlyEyebrow:"加入我们",earlyTitle:'以全新方式<br><span>管理重要事项。</span>',earlyLead:"POSSIMIND 正在开发中。加入早期体验名单。",join:"加入名单 ↗",formNote:"早期体验登记表预览。",footer:"版权所有。"}

};

let language = localStorage.getItem("possimind-language") || "en";
let supabaseClient = null;
let supabaseInitError = null;
let authMode = "signup";
let recoveryMode = false;
let recoveryRequestMode = false;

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
 en:{dashboard:"Dashboard",profile:"My profile",edit:"Edit profile",close:"Close",save:"Save profile",notifications:"Notifications",markRead:"Mark all read",deleteNotification:"Delete",deleteAllNotifications:"Delete all",confirmDeleteNotification:"Delete this notification?",confirmDeleteAllNotifications:"Delete all notifications?",notificationDeleteError:"Could not delete notifications. Please try again.",noNotifications:"No notifications yet.",language:"Language",first:"First name",last:"Last name",username:"Username",country:"Country",email:"Email",created:"Account created",upload:"Change profile photo",photoError:"Photo upload failed. Check that the possimind-avatars Storage bucket exists and has owner-only policies.",notifError:"Notifications are not connected yet. Create the user_notifications table and its owner-only RLS policies in Supabase.",saved:"Profile saved.",savedTasks:"Saved tasks",noSavedTasks:"No saved tasks yet.",taskDue:"Due",noDueDate:"No due date",taskDone:"Completed",taskOpen:"Not completed",delete:"Delete",activityHistory:"Activity history",clearHistory:"Clear history",confirmDeleteTask:"Delete this task?",confirmDeleteActivity:"Remove this activity entry?",confirmClearHistory:"Clear all recent activity?"},
 bg:{dashboard:"Табло",profile:"Моят профил",edit:"Редактирай профила",close:"Затвори",save:"Запази профила",notifications:"Известия",markRead:"Маркирай всички като прочетени",deleteNotification:"Изтрий",deleteAllNotifications:"Изтрий всички",confirmDeleteNotification:"Да изтрия ли това известие?",confirmDeleteAllNotifications:"Да изтрия ли всички известия?",notificationDeleteError:"Изтриването не успя. Опитай отново.",noNotifications:"Все още няма известия.",language:"Език",first:"Собствено име",last:"Фамилия",username:"Потребителско име",country:"Държава",email:"Имейл",created:"Дата на регистрация",upload:"Смени снимката",photoError:"Качването не успя. Провери дали в Supabase има Storage bucket possimind-avatars с политики само за собственика.",notifError:"Известията още не са свързани. Създай таблица user_notifications и RLS политики за собственика в Supabase.",saved:"Профилът е запазен.",savedTasks:"Записани задачи",noSavedTasks:"Все още няма записани задачи.",taskDue:"Срок",noDueDate:"Без краен срок",taskDone:"Изпълнена",taskOpen:"Неизпълнена",delete:"Изтрий",activityHistory:"История на активността",clearHistory:"Изчисти историята",confirmDeleteTask:"Да изтрия ли тази задача?",confirmDeleteActivity:"Да премахна ли този запис от историята?",confirmClearHistory:"Да изчистя ли цялата история?"},
 de:{dashboard:"Dashboard",profile:"Mein Profil",edit:"Profil bearbeiten",close:"Schließen",save:"Profil speichern",notifications:"Benachrichtigungen",markRead:"Alle als gelesen markieren",deleteNotification:"Löschen",deleteAllNotifications:"Alle löschen",confirmDeleteNotification:"Diese Benachrichtigung löschen?",confirmDeleteAllNotifications:"Alle Benachrichtigungen löschen?",notificationDeleteError:"Benachrichtigungen konnten nicht gelöscht werden. Bitte erneut versuchen.",noNotifications:"Noch keine Benachrichtigungen.",language:"Sprache",first:"Vorname",last:"Nachname",username:"Benutzername",country:"Land",email:"E-Mail",created:"Konto erstellt",upload:"Profilfoto ändern",photoError:"Upload fehlgeschlagen. Storage-Bucket und Eigentümerregeln prüfen.",notifError:"Benachrichtigungen sind noch nicht verbunden.",saved:"Profil gespeichert.",savedTasks:"Gespeicherte Aufgaben",noSavedTasks:"Noch keine Aufgaben gespeichert.",taskDue:"Fällig",noDueDate:"Kein Fälligkeitsdatum",taskDone:"Erledigt",taskOpen:"Nicht erledigt",delete:"Löschen",activityHistory:"Aktivitätsverlauf",clearHistory:"Verlauf löschen",confirmDeleteTask:"Diese Aufgabe löschen?",confirmDeleteActivity:"Diesen Verlaufseintrag entfernen?",confirmClearHistory:"Den gesamten Verlauf löschen?"},
 fr:{dashboard:"Tableau de bord",profile:"Mon profil",edit:"Modifier le profil",close:"Fermer",save:"Enregistrer",notifications:"Notifications",markRead:"Tout marquer comme lu",deleteNotification:"Supprimer",deleteAllNotifications:"Tout supprimer",confirmDeleteNotification:"Supprimer cette notification ?",confirmDeleteAllNotifications:"Supprimer toutes les notifications ?",notificationDeleteError:"Impossible de supprimer les notifications. Réessayez.",noNotifications:"Aucune notification.",language:"Langue",first:"Prénom",last:"Nom",username:"Nom d’utilisateur",country:"Pays",email:"E-mail",created:"Compte créé",upload:"Changer la photo",photoError:"Échec du téléversement. Vérifiez le stockage Supabase.",notifError:"Les notifications ne sont pas encore connectées.",saved:"Profil enregistré.",savedTasks:"Tâches enregistrées",noSavedTasks:"Aucune tâche enregistrée.",taskDue:"Échéance",noDueDate:"Aucune échéance",taskDone:"Terminée",taskOpen:"Non terminée",delete:"Supprimer",activityHistory:"Historique d’activité",clearHistory:"Effacer l’historique",confirmDeleteTask:"Supprimer cette tâche ?",confirmDeleteActivity:"Supprimer cette entrée de l’historique ?",confirmClearHistory:"Effacer tout l’historique ?"},
 es:{dashboard:"Panel",profile:"Mi perfil",edit:"Editar perfil",close:"Cerrar",save:"Guardar perfil",notifications:"Notificaciones",markRead:"Marcar todo como leído",deleteNotification:"Eliminar",deleteAllNotifications:"Eliminar todo",confirmDeleteNotification:"¿Eliminar esta notificación?",confirmDeleteAllNotifications:"¿Eliminar todas las notificaciones?",notificationDeleteError:"No se pudieron eliminar las notificaciones. Inténtalo de nuevo.",noNotifications:"Aún no hay notificaciones.",language:"Idioma",first:"Nombre",last:"Apellido",username:"Usuario",country:"País",email:"Correo",created:"Cuenta creada",upload:"Cambiar foto",photoError:"Error al subir. Comprueba el almacenamiento de Supabase.",notifError:"Las notificaciones aún no están conectadas.",saved:"Perfil guardado.",savedTasks:"Tareas guardadas",noSavedTasks:"Aún no hay tareas guardadas.",taskDue:"Fecha límite",noDueDate:"Sin fecha límite",taskDone:"Completada",taskOpen:"Pendiente",delete:"Eliminar",activityHistory:"Historial de actividad",clearHistory:"Borrar historial",confirmDeleteTask:"¿Eliminar esta tarea?",confirmDeleteActivity:"¿Eliminar esta entrada del historial?",confirmClearHistory:"¿Borrar todo el historial?"},
 it:{dashboard:"Dashboard",profile:"Il mio profilo",edit:"Modifica profilo",close:"Chiudi",save:"Salva profilo",notifications:"Notifiche",markRead:"Segna tutto come letto",deleteNotification:"Elimina",deleteAllNotifications:"Elimina tutto",confirmDeleteNotification:"Eliminare questa notifica?",confirmDeleteAllNotifications:"Eliminare tutte le notifiche?",notificationDeleteError:"Impossibile eliminare le notifiche. Riprova.",noNotifications:"Nessuna notifica.",language:"Lingua",first:"Nome",last:"Cognome",username:"Nome utente",country:"Paese",email:"Email",created:"Account creato",upload:"Cambia foto",photoError:"Caricamento non riuscito. Controlla lo storage Supabase.",notifError:"Le notifiche non sono ancora collegate.",saved:"Profilo salvato.",savedTasks:"Attività salvate",noSavedTasks:"Nessuna attività salvata.",taskDue:"Scadenza",noDueDate:"Nessuna scadenza",taskDone:"Completata",taskOpen:"Non completata",delete:"Elimina",activityHistory:"Cronologia attività",clearHistory:"Cancella cronologia",confirmDeleteTask:"Eliminare questa attività?",confirmDeleteActivity:"Rimuovere questa voce dalla cronologia?",confirmClearHistory:"Cancellare tutta la cronologia?"},
 pt:{dashboard:"Painel",profile:"Meu perfil",edit:"Editar perfil",close:"Fechar",save:"Guardar perfil",notifications:"Notificações",markRead:"Marcar tudo como lido",deleteNotification:"Eliminar",deleteAllNotifications:"Eliminar tudo",confirmDeleteNotification:"Eliminar esta notificação?",confirmDeleteAllNotifications:"Eliminar todas as notificações?",notificationDeleteError:"Não foi possível eliminar as notificações. Tente novamente.",noNotifications:"Ainda não há notificações.",language:"Idioma",first:"Nome",last:"Apelido",username:"Utilizador",country:"País",email:"Email",created:"Conta criada",upload:"Alterar foto",photoError:"Falha no envio. Verifique o armazenamento Supabase.",notifError:"As notificações ainda não estão ligadas.",saved:"Perfil guardado.",savedTasks:"Tarefas guardadas",noSavedTasks:"Ainda não há tarefas guardadas.",taskDue:"Prazo",noDueDate:"Sem prazo",taskDone:"Concluída",taskOpen:"Por concluir",delete:"Eliminar",activityHistory:"Histórico de atividade",clearHistory:"Limpar histórico",confirmDeleteTask:"Eliminar esta tarefa?",confirmDeleteActivity:"Remover este registo do histórico?",confirmClearHistory:"Limpar todo o histórico?"},
 nl:{dashboard:"Dashboard",profile:"Mijn profiel",edit:"Profiel bewerken",close:"Sluiten",save:"Profiel opslaan",notifications:"Meldingen",markRead:"Alles als gelezen markeren",deleteNotification:"Verwijderen",deleteAllNotifications:"Alles verwijderen",confirmDeleteNotification:"Deze melding verwijderen?",confirmDeleteAllNotifications:"Alle meldingen verwijderen?",notificationDeleteError:"Meldingen konden niet worden verwijderd. Probeer het opnieuw.",noNotifications:"Nog geen meldingen.",language:"Taal",first:"Voornaam",last:"Achternaam",username:"Gebruikersnaam",country:"Land",email:"E-mail",created:"Account aangemaakt",upload:"Profielfoto wijzigen",photoError:"Upload mislukt. Controleer Supabase-opslag.",notifError:"Meldingen zijn nog niet gekoppeld.",saved:"Profiel opgeslagen.",savedTasks:"Opgeslagen taken",noSavedTasks:"Nog geen taken opgeslagen.",taskDue:"Deadline",noDueDate:"Geen deadline",taskDone:"Voltooid",taskOpen:"Niet voltooid",delete:"Verwijderen",activityHistory:"Activiteitengeschiedenis",clearHistory:"Geschiedenis wissen",confirmDeleteTask:"Deze taak verwijderen?",confirmDeleteActivity:"Deze activiteit verwijderen?",confirmClearHistory:"De volledige geschiedenis wissen?"},
 pl:{dashboard:"Panel",profile:"Mój profil",edit:"Edytuj profil",close:"Zamknij",save:"Zapisz profil",notifications:"Powiadomienia",markRead:"Oznacz wszystko jako przeczytane",deleteNotification:"Usuń",deleteAllNotifications:"Usuń wszystko",confirmDeleteNotification:"Usunąć to powiadomienie?",confirmDeleteAllNotifications:"Usunąć wszystkie powiadomienia?",notificationDeleteError:"Nie udało się usunąć powiadomień. Spróbuj ponownie.",noNotifications:"Brak powiadomień.",language:"Język",first:"Imię",last:"Nazwisko",username:"Nazwa użytkownika",country:"Kraj",email:"E-mail",created:"Data utworzenia konta",upload:"Zmień zdjęcie",photoError:"Przesyłanie nie powiodło się. Sprawdź pamięć Supabase.",notifError:"Powiadomienia nie są jeszcze połączone.",saved:"Profil zapisany.",savedTasks:"Zapisane zadania",noSavedTasks:"Brak zapisanych zadań.",taskDue:"Termin",noDueDate:"Brak terminu",taskDone:"Ukończone",taskOpen:"Nieukończone",delete:"Usuń",activityHistory:"Historia aktywności",clearHistory:"Wyczyść historię",confirmDeleteTask:"Usunąć to zadanie?",confirmDeleteActivity:"Usunąć ten wpis z historii?",confirmClearHistory:"Wyczyścić całą historię?"},
 ro:{dashboard:"Panou",profile:"Profilul meu",edit:"Editează profilul",close:"Închide",save:"Salvează profilul",notifications:"Notificări",markRead:"Marchează tot ca citit",deleteNotification:"Șterge",deleteAllNotifications:"Șterge tot",confirmDeleteNotification:"Ștergi această notificare?",confirmDeleteAllNotifications:"Ștergi toate notificările?",notificationDeleteError:"Notificările nu au putut fi șterse. Încearcă din nou.",noNotifications:"Nu există notificări.",language:"Limbă",first:"Prenume",last:"Nume",username:"Nume de utilizator",country:"Țară",email:"E-mail",created:"Cont creat",upload:"Schimbă fotografia",photoError:"Încărcarea a eșuat. Verifică stocarea Supabase.",notifError:"Notificările nu sunt încă conectate.",saved:"Profil salvat.",savedTasks:"Sarcini salvate",noSavedTasks:"Nu există încă sarcini salvate.",taskDue:"Termen",noDueDate:"Fără termen",taskDone:"Finalizată",taskOpen:"Neîncheiată",delete:"Șterge",activityHistory:"Istoricul activității",clearHistory:"Șterge istoricul",confirmDeleteTask:"Ștergi această sarcină?",confirmDeleteActivity:"Elimini această înregistrare din istoric?",confirmClearHistory:"Ștergi tot istoricul?"},
 tr:{dashboard:"Panel",profile:"Profilim",edit:"Profili düzenle",close:"Kapat",save:"Profili kaydet",notifications:"Bildirimler",markRead:"Tümünü okundu işaretle",deleteNotification:"Sil",deleteAllNotifications:"Tümünü sil",confirmDeleteNotification:"Bu bildirim silinsin mi?",confirmDeleteAllNotifications:"Tüm bildirimler silinsin mi?",notificationDeleteError:"Bildirimler silinemedi. Lütfen tekrar deneyin.",noNotifications:"Henüz bildirim yok.",language:"Dil",first:"Ad",last:"Soyad",username:"Kullanıcı adı",country:"Ülke",email:"E-posta",created:"Hesap oluşturuldu",upload:"Fotoğrafı değiştir",photoError:"Yükleme başarısız. Supabase depolamasını kontrol edin.",notifError:"Bildirimler henüz bağlı değil.",saved:"Profil kaydedildi.",savedTasks:"Kaydedilen görevler",noSavedTasks:"Henüz kaydedilmiş görev yok.",taskDue:"Son tarih",noDueDate:"Son tarih yok",taskDone:"Tamamlandı",taskOpen:"Tamamlanmadı",delete:"Sil",activityHistory:"Etkinlik geçmişi",clearHistory:"Geçmişi temizle",confirmDeleteTask:"Bu görev silinsin mi?",confirmDeleteActivity:"Bu etkinlik kaydı kaldırılsın mı?",confirmClearHistory:"Tüm geçmiş temizlensin mi?"},
 el:{dashboard:"Πίνακας",profile:"Το προφίλ μου",edit:"Επεξεργασία προφίλ",close:"Κλείσιμο",save:"Αποθήκευση",notifications:"Ειδοποιήσεις",markRead:"Σήμανση όλων ως αναγνωσμένων",deleteNotification:"Διαγραφή",deleteAllNotifications:"Διαγραφή όλων",confirmDeleteNotification:"Να διαγραφεί αυτή η ειδοποίηση;",confirmDeleteAllNotifications:"Να διαγραφούν όλες οι ειδοποιήσεις;",notificationDeleteError:"Δεν ήταν δυνατή η διαγραφή. Δοκιμάστε ξανά.",noNotifications:"Δεν υπάρχουν ειδοποιήσεις.",language:"Γλώσσα",first:"Όνομα",last:"Επώνυμο",username:"Όνομα χρήστη",country:"Χώρα",email:"Email",created:"Δημιουργία λογαριασμού",upload:"Αλλαγή φωτογραφίας",photoError:"Η μεταφόρτωση απέτυχε. Ελέγξτε το Supabase Storage.",notifError:"Οι ειδοποιήσεις δεν έχουν συνδεθεί ακόμη.",saved:"Το προφίλ αποθηκεύτηκε.",savedTasks:"Αποθηκευμένες εργασίες",noSavedTasks:"Δεν υπάρχουν ακόμη αποθηκευμένες εργασίες.",taskDue:"Προθεσμία",noDueDate:"Χωρίς προθεσμία",taskDone:"Ολοκληρώθηκε",taskOpen:"Δεν ολοκληρώθηκε",delete:"Διαγραφή",activityHistory:"Ιστορικό δραστηριότητας",clearHistory:"Εκκαθάριση ιστορικού",confirmDeleteTask:"Να διαγραφεί αυτή η εργασία;",confirmDeleteActivity:"Να αφαιρεθεί αυτή η εγγραφή από το ιστορικό;",confirmClearHistory:"Να διαγραφεί όλο το ιστορικό;"},
 zh:{dashboard:"控制面板",profile:"我的资料",edit:"编辑资料",close:"关闭",save:"保存资料",notifications:"通知",markRead:"全部标记为已读",deleteNotification:"删除",deleteAllNotifications:"全部删除",confirmDeleteNotification:"删除此通知？",confirmDeleteAllNotifications:"删除所有通知？",notificationDeleteError:"无法删除通知，请重试。",noNotifications:"暂无通知。",language:"语言",first:"名字",last:"姓氏",username:"用户名",country:"国家",email:"电子邮件",created:"账户创建时间",upload:"更换头像",photoError:"上传失败。请检查 Supabase 存储设置。",notifError:"通知功能尚未连接。",saved:"资料已保存。",savedTasks:"已保存的任务",noSavedTasks:"尚无已保存的任务。",taskDue:"截止日期",noDueDate:"没有截止日期",taskDone:"已完成",taskOpen:"未完成",delete:"删除",activityHistory:"活动记录",clearHistory:"清除记录",confirmDeleteTask:"删除此任务？",confirmDeleteActivity:"从记录中删除此项？",confirmClearHistory:"清除全部活动记录？"}
};
const dashTranslations = {
 en:{personalSpace:"YOUR PERSONAL SPACE",dashQuestion:"Everything important, in one place.",travel:"TRAVEL",travelSub:"Trips & bookings",daily:"DAILY & WORK",dailySub:"Tasks & reminders",ai:"AI ASSISTANT",aiSub:"Ideas & answers",finance:"FINANCE",financeSub:"Markets & updates",weather:"WEATHER",weatherSub:"Forecasts & alerts",sport:"SPORT",sportSub:"Scores & fixtures",life:"LIFE",lifeSub:"Documents & dates",charge:"CHARGE",chargeSub:"EV charging map",travelInfo:"Your travel workspace will bring trips, reservations and plans together here. Booking connections are not active yet.",dailyInfo:"Tasks, meetings and reminders will be managed here. The task and reminder tools are not connected yet.",aiInfo:"Your AI workspace will appear here. The assistant service is not connected yet.",sportInfo:"Scores, fixtures and standings will be shown here when the sports data connection is added.",lifeInfo:"Your personal space for documents, deadlines, warranties and subscriptions will be built here. Document storage is not active yet.",savedTasks:"Saved tasks",noSavedTasks:"No saved tasks yet.",taskDue:"Due",noDueDate:"No due date",taskDone:"Completed",taskOpen:"Not completed",delete:"Delete",activityHistory:"Activity history",clearHistory:"Clear history",confirmDeleteTask:"Delete this task?",confirmDeleteActivity:"Remove this activity entry?",confirmClearHistory:"Clear all recent activity?"},
 bg:{personalSpace:"ТВОЕТО ЛИЧНО ПРОСТРАНСТВО",dashQuestion:"Всичко важно – на едно място.",travel:"ПЪТУВАНИЯ",travelSub:"Пътувания и резервации",daily:"ДЕН И РАБОТА",dailySub:"Задачи и напомняния",ai:"AI АСИСТЕНТ",aiSub:"Идеи и отговори",finance:"ФИНАНСИ",financeSub:"Пазари и информация",weather:"ВРЕМЕ",weatherSub:"Прогнози и известия",sport:"СПОРТ",sportSub:"Резултати и програма",life:"ЖИВОТ",lifeSub:"Документи и срокове",charge:"ЗАРЕЖДАНЕ",chargeSub:"Карта за електромобили",travelInfo:"Тук ще съберем пътуванията, резервациите и плановете ти. Връзките за резервации още не са активни.",dailyInfo:"Тук ще управляваш задачи, срещи и напомняния. Инструментите още не са свързани.",aiInfo:"Твоето AI пространство ще бъде тук. Услугата на асистента още не е свързана.",sportInfo:"Тук ще се показват резултати, програма и класирания след добавяне на спортна връзка.",lifeInfo:"Тук ще бъде личното място за документи, срокове, гаранции и абонаменти. Съхранението на документи още не е активно.",savedTasks:"Записани задачи",noSavedTasks:"Все още няма записани задачи.",taskDue:"Срок",noDueDate:"Без краен срок",taskDone:"Изпълнена",taskOpen:"Неизпълнена",delete:"Изтрий",activityHistory:"История на активността",clearHistory:"Изчисти историята",confirmDeleteTask:"Да изтрия ли тази задача?",confirmDeleteActivity:"Да премахна ли този запис от историята?",confirmClearHistory:"Да изчистя ли цялата история?"},
 de:{personalSpace:"DEIN PERSÖNLICHER BEREICH",dashQuestion:"Alles Wichtige an einem Ort.",travel:"REISEN",travelSub:"Reisen & Buchungen",daily:"ALLTAG & ARBEIT",dailySub:"Aufgaben & Erinnerungen",ai:"KI-ASSISTENT",aiSub:"Ideen & Antworten",finance:"FINANZEN",financeSub:"Märkte & Updates",weather:"WETTER",weatherSub:"Vorhersagen & Hinweise",sport:"SPORT",sportSub:"Ergebnisse & Spielplan",life:"LEBEN",lifeSub:"Dokumente & Termine",charge:"LADEN",chargeSub:"Karte für E-Autos",travelInfo:"Hier werden Reisen, Reservierungen und Pläne gesammelt. Buchungsdienste sind noch nicht verbunden.",dailyInfo:"Aufgaben, Termine und Erinnerungen werden hier verwaltet. Die Funktionen sind noch nicht verbunden.",aiInfo:"Dein KI-Bereich erscheint hier. Der Assistent ist noch nicht verbunden.",sportInfo:"Ergebnisse, Spielpläne und Tabellen erscheinen nach Verbindung der Sportdaten.",lifeInfo:"Hier entsteht dein persönlicher Bereich für Dokumente, Fristen, Garantien und Abonnements.",savedTasks:"Gespeicherte Aufgaben",noSavedTasks:"Noch keine Aufgaben gespeichert.",taskDue:"Fällig",noDueDate:"Kein Fälligkeitsdatum",taskDone:"Erledigt",taskOpen:"Nicht erledigt",delete:"Löschen",activityHistory:"Aktivitätsverlauf",clearHistory:"Verlauf löschen",confirmDeleteTask:"Diese Aufgabe löschen?",confirmDeleteActivity:"Diesen Verlaufseintrag entfernen?",confirmClearHistory:"Den gesamten Verlauf löschen?"},
 fr:{personalSpace:"TON ESPACE PERSONNEL",dashQuestion:"Tout ce qui compte, au même endroit.",travel:"VOYAGES",travelSub:"Voyages et réservations",daily:"QUOTIDIEN & TRAVAIL",dailySub:"Tâches et rappels",ai:"ASSISTANT IA",aiSub:"Idées et réponses",finance:"FINANCE",financeSub:"Marchés et actualités",weather:"MÉTÉO",weatherSub:"Prévisions et alertes",sport:"SPORT",sportSub:"Scores et calendriers",life:"VIE",lifeSub:"Documents et échéances",charge:"RECHARGE",chargeSub:"Carte des bornes",travelInfo:"Tes voyages, réservations et projets seront réunis ici. Les réservations ne sont pas encore connectées.",dailyInfo:"Les tâches, réunions et rappels seront gérés ici. Ces outils ne sont pas encore connectés.",aiInfo:"Ton espace IA apparaîtra ici. Le service assistant n’est pas encore connecté.",sportInfo:"Les scores, calendriers et classements seront affichés après connexion des données sportives.",lifeInfo:"Ton espace personnel pour les documents, échéances, garanties et abonnements sera créé ici.",savedTasks:"Tâches enregistrées",noSavedTasks:"Aucune tâche enregistrée.",taskDue:"Échéance",noDueDate:"Aucune échéance",taskDone:"Terminée",taskOpen:"Non terminée",delete:"Supprimer",activityHistory:"Historique d’activité",clearHistory:"Effacer l’historique",confirmDeleteTask:"Supprimer cette tâche ?",confirmDeleteActivity:"Supprimer cette entrée de l’historique ?",confirmClearHistory:"Effacer tout l’historique ?"},
 es:{personalSpace:"TU ESPACIO PERSONAL",dashQuestion:"Todo lo importante, en un solo lugar.",travel:"VIAJES",travelSub:"Viajes y reservas",daily:"DÍA Y TRABAJO",dailySub:"Tareas y recordatorios",ai:"ASISTENTE IA",aiSub:"Ideas y respuestas",finance:"FINANZAS",financeSub:"Mercados y novedades",weather:"TIEMPO",weatherSub:"Previsiones y alertas",sport:"DEPORTE",sportSub:"Resultados y calendario",life:"VIDA",lifeSub:"Documentos y fechas",charge:"RECARGA",chargeSub:"Mapa de carga EV",travelInfo:"Aquí reuniremos viajes, reservas y planes. Las conexiones de reserva aún no están activas.",dailyInfo:"Aquí gestionarás tareas, reuniones y recordatorios. Las herramientas aún no están conectadas.",aiInfo:"Tu espacio de IA aparecerá aquí. El asistente aún no está conectado.",sportInfo:"Los resultados, partidos y clasificaciones aparecerán al conectar los datos deportivos.",lifeInfo:"Aquí estará tu espacio para documentos, plazos, garantías y suscripciones.",savedTasks:"Tareas guardadas",noSavedTasks:"Aún no hay tareas guardadas.",taskDue:"Fecha límite",noDueDate:"Sin fecha límite",taskDone:"Completada",taskOpen:"Pendiente",delete:"Eliminar",activityHistory:"Historial de actividad",clearHistory:"Borrar historial",confirmDeleteTask:"¿Eliminar esta tarea?",confirmDeleteActivity:"¿Eliminar esta entrada del historial?",confirmClearHistory:"¿Borrar todo el historial?"},
 it:{personalSpace:"IL TUO SPAZIO PERSONALE",dashQuestion:"Tutto ciò che conta, in un unico posto.",travel:"VIAGGI",travelSub:"Viaggi e prenotazioni",daily:"QUOTIDIANO E LAVORO",dailySub:"Attività e promemoria",ai:"ASSISTENTE IA",aiSub:"Idee e risposte",finance:"FINANZA",financeSub:"Mercati e aggiornamenti",weather:"METEO",weatherSub:"Previsioni e avvisi",sport:"SPORT",sportSub:"Risultati e calendario",life:"VITA",lifeSub:"Documenti e scadenze",charge:"RICARICA",chargeSub:"Mappa ricarica EV",travelInfo:"Qui riuniremo viaggi, prenotazioni e programmi. Le prenotazioni non sono ancora collegate.",dailyInfo:"Qui gestirai attività, riunioni e promemoria. Gli strumenti non sono ancora collegati.",aiInfo:"Il tuo spazio IA apparirà qui. L’assistente non è ancora collegato.",sportInfo:"Risultati, partite e classifiche saranno mostrati dopo il collegamento dei dati sportivi.",lifeInfo:"Qui sarà disponibile il tuo spazio per documenti, scadenze, garanzie e abbonamenti.",savedTasks:"Attività salvate",noSavedTasks:"Nessuna attività salvata.",taskDue:"Scadenza",noDueDate:"Nessuna scadenza",taskDone:"Completata",taskOpen:"Non completata",delete:"Elimina",activityHistory:"Cronologia attività",clearHistory:"Cancella cronologia",confirmDeleteTask:"Eliminare questa attività?",confirmDeleteActivity:"Rimuovere questa voce dalla cronologia?",confirmClearHistory:"Cancellare tutta la cronologia?"},
 pt:{personalSpace:"O TEU ESPAÇO PESSOAL",dashQuestion:"Tudo o que importa, num só lugar.",travel:"VIAGENS",travelSub:"Viagens e reservas",daily:"DIA A DIA E TRABALHO",dailySub:"Tarefas e lembretes",ai:"ASSISTENTE IA",aiSub:"Ideias e respostas",finance:"FINANÇAS",financeSub:"Mercados e atualizações",weather:"TEMPO",weatherSub:"Previsões e alertas",sport:"DESPORTO",sportSub:"Resultados e calendário",life:"VIDA",lifeSub:"Documentos e datas",charge:"CARREGAMENTO",chargeSub:"Mapa de carregamento EV",travelInfo:"Aqui vamos reunir viagens, reservas e planos. As ligações de reservas ainda não estão ativas.",dailyInfo:"Aqui serão geridas tarefas, reuniões e lembretes. As ferramentas ainda não estão ligadas.",aiInfo:"O teu espaço de IA ficará aqui. O assistente ainda não está ligado.",sportInfo:"Resultados, jogos e classificações serão apresentados após ligar os dados desportivos.",lifeInfo:"Aqui ficará o teu espaço para documentos, prazos, garantias e subscrições.",savedTasks:"Tarefas guardadas",noSavedTasks:"Ainda não há tarefas guardadas.",taskDue:"Prazo",noDueDate:"Sem prazo",taskDone:"Concluída",taskOpen:"Por concluir",delete:"Eliminar",activityHistory:"Histórico de atividade",clearHistory:"Limpar histórico",confirmDeleteTask:"Eliminar esta tarefa?",confirmDeleteActivity:"Remover este registo do histórico?",confirmClearHistory:"Limpar todo o histórico?"},
 nl:{personalSpace:"JOUW PERSOONLIJKE RUIMTE",dashQuestion:"Alles wat belangrijk is, op één plek.",travel:"REIZEN",travelSub:"Reizen en boekingen",daily:"DAGELIJKS & WERK",dailySub:"Taken en herinneringen",ai:"AI-ASSISTENT",aiSub:"Ideeën en antwoorden",finance:"FINANCIËN",financeSub:"Markten en updates",weather:"WEER",weatherSub:"Verwachtingen en meldingen",sport:"SPORT",sportSub:"Scores en speelschema",life:"LEVEN",lifeSub:"Documenten en datums",charge:"LADEN",chargeSub:"EV-laadkaart",travelInfo:"Reizen, reserveringen en plannen komen hier samen. Boekingskoppelingen zijn nog niet actief.",dailyInfo:"Taken, vergaderingen en herinneringen beheer je hier. De functies zijn nog niet gekoppeld.",aiInfo:"Je AI-ruimte verschijnt hier. De assistent is nog niet gekoppeld.",sportInfo:"Scores, wedstrijden en standen verschijnen zodra sportgegevens zijn gekoppeld.",lifeInfo:"Hier komt je persoonlijke ruimte voor documenten, deadlines, garanties en abonnementen.",savedTasks:"Opgeslagen taken",noSavedTasks:"Nog geen taken opgeslagen.",taskDue:"Deadline",noDueDate:"Geen deadline",taskDone:"Voltooid",taskOpen:"Niet voltooid",delete:"Verwijderen",activityHistory:"Activiteitengeschiedenis",clearHistory:"Geschiedenis wissen",confirmDeleteTask:"Deze taak verwijderen?",confirmDeleteActivity:"Deze activiteit verwijderen?",confirmClearHistory:"De volledige geschiedenis wissen?"},
 pl:{personalSpace:"TWOJA PRZESTRZEŃ OSOBISTA",dashQuestion:"Wszystko, co ważne, w jednym miejscu.",travel:"PODRÓŻE",travelSub:"Podróże i rezerwacje",daily:"CODZIENNOŚĆ I PRACA",dailySub:"Zadania i przypomnienia",ai:"ASYSTENT AI",aiSub:"Pomysły i odpowiedzi",finance:"FINANSE",financeSub:"Rynki i aktualności",weather:"POGODA",weatherSub:"Prognozy i alerty",sport:"SPORT",sportSub:"Wyniki i terminarz",life:"ŻYCIE",lifeSub:"Dokumenty i terminy",charge:"ŁADOWANIE",chargeSub:"Mapa ładowania EV",travelInfo:"Tutaj połączymy podróże, rezerwacje i plany. Rezerwacje nie są jeszcze podłączone.",dailyInfo:"Tutaj będą zarządzane zadania, spotkania i przypomnienia. Narzędzia nie są jeszcze podłączone.",aiInfo:"Twoja przestrzeń AI pojawi się tutaj. Asystent nie jest jeszcze podłączony.",sportInfo:"Wyniki, mecze i tabele pojawią się po podłączeniu danych sportowych.",lifeInfo:"Tutaj powstanie miejsce na dokumenty, terminy, gwarancje i subskrypcje.",savedTasks:"Zapisane zadania",noSavedTasks:"Brak zapisanych zadań.",taskDue:"Termin",noDueDate:"Brak terminu",taskDone:"Ukończone",taskOpen:"Nieukończone",delete:"Usuń",activityHistory:"Historia aktywności",clearHistory:"Wyczyść historię",confirmDeleteTask:"Usunąć to zadanie?",confirmDeleteActivity:"Usunąć ten wpis z historii?",confirmClearHistory:"Wyczyścić całą historię?"},
 ro:{personalSpace:"SPAȚIUL TĂU PERSONAL",dashQuestion:"Tot ce contează, într-un singur loc.",travel:"CĂLĂTORII",travelSub:"Călătorii și rezervări",daily:"ZI CU ZI ȘI MUNCĂ",dailySub:"Sarcini și mementouri",ai:"ASISTENT AI",aiSub:"Idei și răspunsuri",finance:"FINANȚE",financeSub:"Piețe și actualizări",weather:"VREME",weatherSub:"Prognoze și alerte",sport:"SPORT",sportSub:"Scoruri și program",life:"VIAȚĂ",lifeSub:"Documente și termene",charge:"ÎNCĂRCARE",chargeSub:"Hartă stații EV",travelInfo:"Aici vom reuni călătoriile, rezervările și planurile. Rezervările nu sunt încă conectate.",dailyInfo:"Aici vei gestiona sarcini, întâlniri și mementouri. Instrumentele nu sunt încă conectate.",aiInfo:"Spațiul tău AI va apărea aici. Asistentul nu este încă conectat.",sportInfo:"Scorurile, meciurile și clasamentele vor apărea după conectarea datelor sportive.",lifeInfo:"Aici va fi spațiul pentru documente, termene, garanții și abonamente.",savedTasks:"Sarcini salvate",noSavedTasks:"Nu există încă sarcini salvate.",taskDue:"Termen",noDueDate:"Fără termen",taskDone:"Finalizată",taskOpen:"Neîncheiată",delete:"Șterge",activityHistory:"Istoricul activității",clearHistory:"Șterge istoricul",confirmDeleteTask:"Ștergi această sarcină?",confirmDeleteActivity:"Elimini această înregistrare din istoric?",confirmClearHistory:"Ștergi tot istoricul?"},
 tr:{personalSpace:"KİŞİSEL ALANIN",dashQuestion:"Önemli olan her şey tek yerde.",travel:"SEYAHAT",travelSub:"Geziler ve rezervasyonlar",daily:"GÜNLÜK VE İŞ",dailySub:"Görevler ve hatırlatıcılar",ai:"YAPAY ZEKA ASİSTANI",aiSub:"Fikirler ve yanıtlar",finance:"FİNANS",financeSub:"Piyasalar ve güncellemeler",weather:"HAVA DURUMU",weatherSub:"Tahminler ve uyarılar",sport:"SPOR",sportSub:"Skorlar ve fikstür",life:"YAŞAM",lifeSub:"Belgeler ve tarihler",charge:"ŞARJ",chargeSub:"EV şarj haritası",travelInfo:"Seyahatler, rezervasyonlar ve planlar burada toplanacak. Rezervasyon bağlantıları henüz etkin değil.",dailyInfo:"Görevler, toplantılar ve hatırlatıcılar burada yönetilecek. Araçlar henüz bağlı değil.",aiInfo:"Yapay zeka alanın burada olacak. Asistan henüz bağlı değil.",sportInfo:"Spor verileri bağlandığında skorlar, maçlar ve sıralamalar burada gösterilecek.",lifeInfo:"Belgeler, tarihler, garantiler ve abonelikler için kişisel alanın burada oluşturulacak.",savedTasks:"Kaydedilen görevler",noSavedTasks:"Henüz kaydedilmiş görev yok.",taskDue:"Son tarih",noDueDate:"Son tarih yok",taskDone:"Tamamlandı",taskOpen:"Tamamlanmadı",delete:"Sil",activityHistory:"Etkinlik geçmişi",clearHistory:"Geçmişi temizle",confirmDeleteTask:"Bu görev silinsin mi?",confirmDeleteActivity:"Bu etkinlik kaydı kaldırılsın mı?",confirmClearHistory:"Tüm geçmiş temizlensin mi?"},
 el:{personalSpace:"Ο ΠΡΟΣΩΠΙΚΟΣ ΣΟΥ ΧΩΡΟΣ",dashQuestion:"Όλα τα σημαντικά, σε ένα μέρος.",travel:"ΤΑΞΙΔΙΑ",travelSub:"Ταξίδια και κρατήσεις",daily:"ΚΑΘΗΜΕΡΙΝΟΤΗΤΑ & ΕΡΓΑΣΙΑ",dailySub:"Εργασίες και υπενθυμίσεις",ai:"ΒΟΗΘΟΣ AI",aiSub:"Ιδέες και απαντήσεις",finance:"ΟΙΚΟΝΟΜΙΚΑ",financeSub:"Αγορές και ενημερώσεις",weather:"ΚΑΙΡΟΣ",weatherSub:"Προγνώσεις και ειδοποιήσεις",sport:"ΑΘΛΗΤΙΣΜΟΣ",sportSub:"Σκορ και πρόγραμμα",life:"ΖΩΗ",lifeSub:"Έγγραφα και ημερομηνίες",charge:"ΦΟΡΤΙΣΗ",chargeSub:"Χάρτης φόρτισης EV",travelInfo:"Εδώ θα συγκεντρώνονται ταξίδια, κρατήσεις και σχέδια. Οι κρατήσεις δεν είναι ακόμη συνδεδεμένες.",dailyInfo:"Εδώ θα διαχειρίζεσαι εργασίες, συναντήσεις και υπενθυμίσεις. Τα εργαλεία δεν έχουν συνδεθεί ακόμη.",aiInfo:"Ο χώρος AI θα εμφανίζεται εδώ. Ο βοηθός δεν έχει συνδεθεί ακόμη.",sportInfo:"Σκορ, αγώνες και βαθμολογίες θα εμφανίζονται μετά τη σύνδεση αθλητικών δεδομένων.",lifeInfo:"Εδώ θα δημιουργηθεί ο προσωπικός χώρος για έγγραφα, προθεσμίες, εγγυήσεις και συνδρομές.",savedTasks:"Αποθηκευμένες εργασίες",noSavedTasks:"Δεν υπάρχουν ακόμη αποθηκευμένες εργασίες.",taskDue:"Προθεσμία",noDueDate:"Χωρίς προθεσμία",taskDone:"Ολοκληρώθηκε",taskOpen:"Δεν ολοκληρώθηκε",delete:"Διαγραφή",activityHistory:"Ιστορικό δραστηριότητας",clearHistory:"Εκκαθάριση ιστορικού",confirmDeleteTask:"Να διαγραφεί αυτή η εργασία;",confirmDeleteActivity:"Να αφαιρεθεί αυτή η εγγραφή από το ιστορικό;",confirmClearHistory:"Να διαγραφεί όλο το ιστορικό;"},
 zh:{personalSpace:"你的个人空间",dashQuestion:"把所有重要事项集中在一处。",travel:"旅行",travelSub:"行程与预订",daily:"日常与工作",dailySub:"任务与提醒",ai:"AI 助手",aiSub:"想法与答案",finance:"财务",financeSub:"市场与动态",weather:"天气",weatherSub:"预报与提醒",sport:"体育",sportSub:"比分与赛程",life:"生活",lifeSub:"文件与日期",charge:"充电",chargeSub:"电动汽车充电地图",travelInfo:"这里将集中管理旅行、预订和计划。预订服务尚未连接。",dailyInfo:"你将在这里管理任务、会议和提醒。相关工具尚未连接。",aiInfo:"你的 AI 空间将在这里显示。助手服务尚未连接。",sportInfo:"连接体育数据后，这里将显示比分、赛程和排名。",lifeInfo:"这里将建立用于管理文件、期限、保修和订阅的个人空间。",savedTasks:"已保存的任务",noSavedTasks:"尚无已保存的任务。",taskDue:"截止日期",noDueDate:"没有截止日期",taskDone:"已完成",taskOpen:"未完成",delete:"删除",activityHistory:"活动记录",clearHistory:"清除记录",confirmDeleteTask:"删除此任务？",confirmDeleteActivity:"从记录中删除此项？",confirmClearHistory:"清除全部活动记录？"}
};

const serviceUiTranslations = {
 en:{lifeIntro:"A private place for your important documents. Files are stored securely and are accessible only to your account.",lifeChoose:"Choose a document (PDF, image or Office file)",lifeUpload:"Upload document",lifePreparing:"Preparing your personal vault…",lifeDocuments:"My documents",lifeRefresh:"Refresh",lifeEmpty:"No documents uploaded yet.",lifePrivacy:"Private storage · access is restricted by Supabase Storage RLS.",dailyStatus:"Your personal tasks are saved to your POSSIMIND account.",dailyTaskTitle:"What needs to be done?",dailyCalendar:"Show calendar",dailyCalendarLabel:"Task calendar",dailyMonth:"Calendar",dailyNote:"Calendar dates come from tasks saved in your Supabase account.",dailyDetails:"Details (optional)",dailyDue:"Due date",dailyAdd:"Add task",dailyLoading:"Loading your tasks…",adminTitle:"Send messages",adminRecipient:"User email (leave blank for everyone)",adminAll:"Send to all registered users",adminSubject:"Subject",adminSubjectPlaceholder:"Message from POSSIMIND",adminMessage:"Message",adminMessagePlaceholder:"Write your message…",adminSend:"Send message",savedTasks:"Saved tasks",noSavedTasks:"No saved tasks yet.",taskDue:"Due",noDueDate:"No due date",taskDone:"Completed",taskOpen:"Not completed",delete:"Delete",activityHistory:"Activity history",clearHistory:"Clear history",confirmDeleteTask:"Delete this task?",confirmDeleteActivity:"Remove this activity entry?",confirmClearHistory:"Clear all recent activity?"},
 bg:{lifeIntro:"Лично място за важните ти документи. Файловете се пазят защитено и са достъпни само за твоя акаунт.",lifeChoose:"Избери документ (PDF, снимка или Office файл)",lifeUpload:"Качи документ",lifePreparing:"Подготовка на личното хранилище…",lifeDocuments:"Моите документи",lifeRefresh:"Обнови",lifeEmpty:"Все още нямаш качени документи.",lifePrivacy:"Частно хранилище · достъпът се ограничава чрез Supabase Storage RLS.",dailyStatus:"Личните ти задачи се записват в твоя POSSIMIND акаунт.",dailyTaskTitle:"Какво трябва да се свърши?",dailyCalendar:"Покажи календара",dailyCalendarLabel:"Календар със задачи",dailyMonth:"Календар",dailyNote:"Датите в календара идват от задачите, записани в Supabase.",dailyDetails:"Подробности (незадължително)",dailyDue:"Краен срок",dailyAdd:"Добави задача",dailyLoading:"Зареждане на задачите…",adminTitle:"Изпращане на съобщения",adminRecipient:"Имейл на потребителя (остави празно за всички)",adminAll:"Изпрати до всички регистрирани потребители",adminSubject:"Заглавие",adminSubjectPlaceholder:"Съобщение от POSSIMIND",adminMessage:"Съобщение",adminMessagePlaceholder:"Напиши съобщението…",adminSend:"Изпрати съобщението",savedTasks:"Записани задачи",noSavedTasks:"Все още няма записани задачи.",taskDue:"Срок",noDueDate:"Без краен срок",taskDone:"Изпълнена",taskOpen:"Неизпълнена",delete:"Изтрий",activityHistory:"История на активността",clearHistory:"Изчисти историята",confirmDeleteTask:"Да изтрия ли тази задача?",confirmDeleteActivity:"Да премахна ли този запис от историята?",confirmClearHistory:"Да изчистя ли цялата история?"},
 de:{lifeIntro:"Ein sicherer Ort für deine wichtigen Dokumente. Die Dateien sind nur für dein Konto zugänglich.",lifeChoose:"Dokument auswählen (PDF, Bild oder Office-Datei)",lifeUpload:"Dokument hochladen",lifePreparing:"Persönlichen Speicher wird vorbereitet…",lifeDocuments:"Meine Dokumente",lifeRefresh:"Aktualisieren",lifeEmpty:"Noch keine Dokumente hochgeladen.",lifePrivacy:"Privater Speicher · Zugriff durch Supabase Storage RLS geschützt.",dailyStatus:"Deine Aufgaben werden in deinem POSSIMIND-Konto gespeichert.",dailyTaskTitle:"Was ist zu erledigen?",dailyCalendar:"Kalender anzeigen",dailyCalendarLabel:"Aufgabenkalender",dailyMonth:"Kalender",dailyNote:"Kalenderdaten stammen aus den in Supabase gespeicherten Aufgaben.",dailyDetails:"Details (optional)",dailyDue:"Fälligkeitsdatum",dailyAdd:"Aufgabe hinzufügen",dailyLoading:"Aufgaben werden geladen…",adminTitle:"Nachrichten senden",adminRecipient:"E-Mail des Nutzers (für alle leer lassen)",adminAll:"An alle registrierten Nutzer senden",adminSubject:"Betreff",adminSubjectPlaceholder:"Nachricht von POSSIMIND",adminMessage:"Nachricht",adminMessagePlaceholder:"Nachricht schreiben…",adminSend:"Nachricht senden",savedTasks:"Gespeicherte Aufgaben",noSavedTasks:"Noch keine Aufgaben gespeichert.",taskDue:"Fällig",noDueDate:"Kein Fälligkeitsdatum",taskDone:"Erledigt",taskOpen:"Nicht erledigt",delete:"Löschen",activityHistory:"Aktivitätsverlauf",clearHistory:"Verlauf löschen",confirmDeleteTask:"Diese Aufgabe löschen?",confirmDeleteActivity:"Diesen Verlaufseintrag entfernen?",confirmClearHistory:"Den gesamten Verlauf löschen?"},
 fr:{lifeIntro:"Un espace privé pour tes documents importants. Les fichiers sont accessibles uniquement depuis ton compte.",lifeChoose:"Choisir un document (PDF, image ou fichier Office)",lifeUpload:"Téléverser le document",lifePreparing:"Préparation de ton espace privé…",lifeDocuments:"Mes documents",lifeRefresh:"Actualiser",lifeEmpty:"Aucun document téléversé.",lifePrivacy:"Stockage privé · accès protégé par les règles RLS de Supabase Storage.",dailyStatus:"Tes tâches sont enregistrées dans ton compte POSSIMIND.",dailyTaskTitle:"Que faut-il faire ?",dailyCalendar:"Afficher le calendrier",dailyCalendarLabel:"Calendrier des tâches",dailyMonth:"Calendrier",dailyNote:"Les dates proviennent des tâches enregistrées dans Supabase.",dailyDetails:"Détails (facultatif)",dailyDue:"Date limite",dailyAdd:"Ajouter une tâche",dailyLoading:"Chargement des tâches…",adminTitle:"Envoyer des messages",adminRecipient:"E-mail utilisateur (laisser vide pour tous)",adminAll:"Envoyer à tous les utilisateurs inscrits",adminSubject:"Objet",adminSubjectPlaceholder:"Message de POSSIMIND",adminMessage:"Message",adminMessagePlaceholder:"Écris ton message…",adminSend:"Envoyer le message",savedTasks:"Tâches enregistrées",noSavedTasks:"Aucune tâche enregistrée.",taskDue:"Échéance",noDueDate:"Aucune échéance",taskDone:"Terminée",taskOpen:"Non terminée",delete:"Supprimer",activityHistory:"Historique d’activité",clearHistory:"Effacer l’historique",confirmDeleteTask:"Supprimer cette tâche ?",confirmDeleteActivity:"Supprimer cette entrée de l’historique ?",confirmClearHistory:"Effacer tout l’historique ?"},
 es:{lifeIntro:"Un espacio privado para tus documentos importantes. Los archivos solo son accesibles desde tu cuenta.",lifeChoose:"Elegir documento (PDF, imagen o archivo Office)",lifeUpload:"Subir documento",lifePreparing:"Preparando tu espacio privado…",lifeDocuments:"Mis documentos",lifeRefresh:"Actualizar",lifeEmpty:"Aún no has subido documentos.",lifePrivacy:"Almacenamiento privado · acceso protegido por Supabase Storage RLS.",dailyStatus:"Tus tareas se guardan en tu cuenta de POSSIMIND.",dailyTaskTitle:"¿Qué hay que hacer?",dailyCalendar:"Mostrar calendario",dailyCalendarLabel:"Calendario de tareas",dailyMonth:"Calendario",dailyNote:"Las fechas proceden de las tareas guardadas en Supabase.",dailyDetails:"Detalles (opcional)",dailyDue:"Fecha límite",dailyAdd:"Añadir tarea",dailyLoading:"Cargando tareas…",adminTitle:"Enviar mensajes",adminRecipient:"Correo del usuario (vacío para todos)",adminAll:"Enviar a todos los usuarios registrados",adminSubject:"Asunto",adminSubjectPlaceholder:"Mensaje de POSSIMIND",adminMessage:"Mensaje",adminMessagePlaceholder:"Escribe tu mensaje…",adminSend:"Enviar mensaje",savedTasks:"Tareas guardadas",noSavedTasks:"Aún no hay tareas guardadas.",taskDue:"Fecha límite",noDueDate:"Sin fecha límite",taskDone:"Completada",taskOpen:"Pendiente",delete:"Eliminar",activityHistory:"Historial de actividad",clearHistory:"Borrar historial",confirmDeleteTask:"¿Eliminar esta tarea?",confirmDeleteActivity:"¿Eliminar esta entrada del historial?",confirmClearHistory:"¿Borrar todo el historial?"},
 it:{lifeIntro:"Uno spazio privato per i tuoi documenti importanti. I file sono accessibili solo dal tuo account.",lifeChoose:"Scegli un documento (PDF, immagine o file Office)",lifeUpload:"Carica documento",lifePreparing:"Preparazione del tuo archivio privato…",lifeDocuments:"I miei documenti",lifeRefresh:"Aggiorna",lifeEmpty:"Nessun documento caricato.",lifePrivacy:"Archivio privato · accesso protetto dalle regole RLS di Supabase Storage.",dailyStatus:"Le tue attività sono salvate nel tuo account POSSIMIND.",dailyTaskTitle:"Che cosa bisogna fare?",dailyCalendar:"Mostra calendario",dailyCalendarLabel:"Calendario attività",dailyMonth:"Calendario",dailyNote:"Le date provengono dalle attività salvate in Supabase.",dailyDetails:"Dettagli (facoltativo)",dailyDue:"Scadenza",dailyAdd:"Aggiungi attività",dailyLoading:"Caricamento attività…",adminTitle:"Invia messaggi",adminRecipient:"Email utente (vuoto per tutti)",adminAll:"Invia a tutti gli utenti registrati",adminSubject:"Oggetto",adminSubjectPlaceholder:"Messaggio da POSSIMIND",adminMessage:"Messaggio",adminMessagePlaceholder:"Scrivi il messaggio…",adminSend:"Invia messaggio",savedTasks:"Attività salvate",noSavedTasks:"Nessuna attività salvata.",taskDue:"Scadenza",noDueDate:"Nessuna scadenza",taskDone:"Completata",taskOpen:"Non completata",delete:"Elimina",activityHistory:"Cronologia attività",clearHistory:"Cancella cronologia",confirmDeleteTask:"Eliminare questa attività?",confirmDeleteActivity:"Rimuovere questa voce dalla cronologia?",confirmClearHistory:"Cancellare tutta la cronologia?"},
 pt:{lifeIntro:"Um espaço privado para os teus documentos importantes. Os ficheiros só estão acessíveis à tua conta.",lifeChoose:"Escolher documento (PDF, imagem ou ficheiro Office)",lifeUpload:"Carregar documento",lifePreparing:"A preparar o teu arquivo privado…",lifeDocuments:"Os meus documentos",lifeRefresh:"Atualizar",lifeEmpty:"Ainda não carregaste documentos.",lifePrivacy:"Armazenamento privado · acesso protegido pelas regras RLS do Supabase Storage.",dailyStatus:"As tuas tarefas são guardadas na tua conta POSSIMIND.",dailyTaskTitle:"O que é preciso fazer?",dailyCalendar:"Mostrar calendário",dailyCalendarLabel:"Calendário de tarefas",dailyMonth:"Calendário",dailyNote:"As datas vêm das tarefas guardadas no Supabase.",dailyDetails:"Detalhes (opcional)",dailyDue:"Data limite",dailyAdd:"Adicionar tarefa",dailyLoading:"A carregar tarefas…",adminTitle:"Enviar mensagens",adminRecipient:"E-mail do utilizador (vazio para todos)",adminAll:"Enviar a todos os utilizadores registados",adminSubject:"Assunto",adminSubjectPlaceholder:"Mensagem da POSSIMIND",adminMessage:"Mensagem",adminMessagePlaceholder:"Escreve a tua mensagem…",adminSend:"Enviar mensagem",savedTasks:"Tarefas guardadas",noSavedTasks:"Ainda não há tarefas guardadas.",taskDue:"Prazo",noDueDate:"Sem prazo",taskDone:"Concluída",taskOpen:"Por concluir",delete:"Eliminar",activityHistory:"Histórico de atividade",clearHistory:"Limpar histórico",confirmDeleteTask:"Eliminar esta tarefa?",confirmDeleteActivity:"Remover este registo do histórico?",confirmClearHistory:"Limpar todo o histórico?"},
 nl:{lifeIntro:"Een privéruimte voor je belangrijke documenten. Bestanden zijn alleen toegankelijk via jouw account.",lifeChoose:"Document kiezen (PDF, afbeelding of Office-bestand)",lifeUpload:"Document uploaden",lifePreparing:"Je persoonlijke opslag wordt voorbereid…",lifeDocuments:"Mijn documenten",lifeRefresh:"Vernieuwen",lifeEmpty:"Nog geen documenten geüpload.",lifePrivacy:"Privéopslag · toegang beveiligd met Supabase Storage RLS.",dailyStatus:"Je taken worden opgeslagen in je POSSIMIND-account.",dailyTaskTitle:"Wat moet er gebeuren?",dailyCalendar:"Kalender tonen",dailyCalendarLabel:"Takenkalender",dailyMonth:"Kalender",dailyNote:"Kalenderdatums komen uit taken die in Supabase zijn opgeslagen.",dailyDetails:"Details (optioneel)",dailyDue:"Deadline",dailyAdd:"Taak toevoegen",dailyLoading:"Taken laden…",adminTitle:"Berichten verzenden",adminRecipient:"E-mailadres gebruiker (leeg laten voor iedereen)",adminAll:"Naar alle geregistreerde gebruikers verzenden",adminSubject:"Onderwerp",adminSubjectPlaceholder:"Bericht van POSSIMIND",adminMessage:"Bericht",adminMessagePlaceholder:"Schrijf je bericht…",adminSend:"Bericht verzenden",savedTasks:"Opgeslagen taken",noSavedTasks:"Nog geen taken opgeslagen.",taskDue:"Deadline",noDueDate:"Geen deadline",taskDone:"Voltooid",taskOpen:"Niet voltooid",delete:"Verwijderen",activityHistory:"Activiteitengeschiedenis",clearHistory:"Geschiedenis wissen",confirmDeleteTask:"Deze taak verwijderen?",confirmDeleteActivity:"Deze activiteit verwijderen?",confirmClearHistory:"De volledige geschiedenis wissen?"},
 pl:{lifeIntro:"Prywatne miejsce na ważne dokumenty. Pliki są dostępne wyłącznie na Twoim koncie.",lifeChoose:"Wybierz dokument (PDF, obraz lub plik Office)",lifeUpload:"Prześlij dokument",lifePreparing:"Przygotowywanie prywatnego sejfu…",lifeDocuments:"Moje dokumenty",lifeRefresh:"Odśwież",lifeEmpty:"Nie przesłano jeszcze żadnych dokumentów.",lifePrivacy:"Prywatny magazyn · dostęp chroniony przez Supabase Storage RLS.",dailyStatus:"Twoje zadania są zapisywane na koncie POSSIMIND.",dailyTaskTitle:"Co trzeba zrobić?",dailyCalendar:"Pokaż kalendarz",dailyCalendarLabel:"Kalendarz zadań",dailyMonth:"Kalendarz",dailyNote:"Daty pochodzą z zadań zapisanych w Supabase.",dailyDetails:"Szczegóły (opcjonalnie)",dailyDue:"Termin",dailyAdd:"Dodaj zadanie",dailyLoading:"Ładowanie zadań…",adminTitle:"Wyślij wiadomości",adminRecipient:"E-mail użytkownika (puste dla wszystkich)",adminAll:"Wyślij do wszystkich zarejestrowanych użytkowników",adminSubject:"Temat",adminSubjectPlaceholder:"Wiadomość od POSSIMIND",adminMessage:"Wiadomość",adminMessagePlaceholder:"Napisz wiadomość…",adminSend:"Wyślij wiadomość",savedTasks:"Zapisane zadania",noSavedTasks:"Brak zapisanych zadań.",taskDue:"Termin",noDueDate:"Brak terminu",taskDone:"Ukończone",taskOpen:"Nieukończone",delete:"Usuń",activityHistory:"Historia aktywności",clearHistory:"Wyczyść historię",confirmDeleteTask:"Usunąć to zadanie?",confirmDeleteActivity:"Usunąć ten wpis z historii?",confirmClearHistory:"Wyczyścić całą historię?"},
 ro:{lifeIntro:"Un spațiu privat pentru documentele tale importante. Fișierele sunt accesibile doar din contul tău.",lifeChoose:"Alege un document (PDF, imagine sau fișier Office)",lifeUpload:"Încarcă documentul",lifePreparing:"Se pregătește arhiva ta personală…",lifeDocuments:"Documentele mele",lifeRefresh:"Reîmprospătează",lifeEmpty:"Nu ai încărcat încă niciun document.",lifePrivacy:"Stocare privată · acces protejat prin Supabase Storage RLS.",dailyStatus:"Sarcinile tale sunt salvate în contul POSSIMIND.",dailyTaskTitle:"Ce trebuie făcut?",dailyCalendar:"Afișează calendarul",dailyCalendarLabel:"Calendarul sarcinilor",dailyMonth:"Calendar",dailyNote:"Datele calendarului provin din sarcinile salvate în Supabase.",dailyDetails:"Detalii (opțional)",dailyDue:"Termen limită",dailyAdd:"Adaugă sarcină",dailyLoading:"Se încarcă sarcinile…",adminTitle:"Trimite mesaje",adminRecipient:"E-mail utilizator (gol pentru toți)",adminAll:"Trimite tuturor utilizatorilor înregistrați",adminSubject:"Subiect",adminSubjectPlaceholder:"Mesaj de la POSSIMIND",adminMessage:"Mesaj",adminMessagePlaceholder:"Scrie mesajul…",adminSend:"Trimite mesajul",savedTasks:"Sarcini salvate",noSavedTasks:"Nu există încă sarcini salvate.",taskDue:"Termen",noDueDate:"Fără termen",taskDone:"Finalizată",taskOpen:"Neîncheiată",delete:"Șterge",activityHistory:"Istoricul activității",clearHistory:"Șterge istoricul",confirmDeleteTask:"Ștergi această sarcină?",confirmDeleteActivity:"Elimini această înregistrare din istoric?",confirmClearHistory:"Ștergi tot istoricul?"},
 tr:{lifeIntro:"Önemli belgelerin için özel bir alan. Dosyalara yalnızca hesabından erişilebilir.",lifeChoose:"Belge seç (PDF, resim veya Office dosyası)",lifeUpload:"Belge yükle",lifePreparing:"Kişisel kasan hazırlanıyor…",lifeDocuments:"Belgelerim",lifeRefresh:"Yenile",lifeEmpty:"Henüz belge yüklemedin.",lifePrivacy:"Özel depolama · erişim Supabase Storage RLS ile korunur.",dailyStatus:"Görevlerin POSSIMIND hesabına kaydedilir.",dailyTaskTitle:"Ne yapılması gerekiyor?",dailyCalendar:"Takvimi göster",dailyCalendarLabel:"Görev takvimi",dailyMonth:"Takvim",dailyNote:"Takvim tarihleri Supabase hesabına kaydedilen görevlerden gelir.",dailyDetails:"Ayrıntılar (isteğe bağlı)",dailyDue:"Son tarih",dailyAdd:"Görev ekle",dailyLoading:"Görevler yükleniyor…",adminTitle:"Mesaj gönder",adminRecipient:"Kullanıcı e-postası (herkese göndermek için boş bırak)",adminAll:"Kayıtlı tüm kullanıcılara gönder",adminSubject:"Konu",adminSubjectPlaceholder:"POSSIMIND'den mesaj",adminMessage:"Mesaj",adminMessagePlaceholder:"Mesajını yaz…",adminSend:"Mesajı gönder",savedTasks:"Kaydedilen görevler",noSavedTasks:"Henüz kaydedilmiş görev yok.",taskDue:"Son tarih",noDueDate:"Son tarih yok",taskDone:"Tamamlandı",taskOpen:"Tamamlanmadı",delete:"Sil",activityHistory:"Etkinlik geçmişi",clearHistory:"Geçmişi temizle",confirmDeleteTask:"Bu görev silinsin mi?",confirmDeleteActivity:"Bu etkinlik kaydı kaldırılsın mı?",confirmClearHistory:"Tüm geçmiş temizlensin mi?"},
 el:{lifeIntro:"Ιδιωτικός χώρος για τα σημαντικά σου έγγραφα. Τα αρχεία είναι προσβάσιμα μόνο από τον λογαριασμό σου.",lifeChoose:"Επίλεξε έγγραφο (PDF, εικόνα ή αρχείο Office)",lifeUpload:"Μεταφόρτωση εγγράφου",lifePreparing:"Προετοιμασία του προσωπικού χώρου…",lifeDocuments:"Τα έγγραφά μου",lifeRefresh:"Ανανέωση",lifeEmpty:"Δεν έχεις ανεβάσει ακόμη έγγραφα.",lifePrivacy:"Ιδιωτικός χώρος αποθήκευσης · πρόσβαση με Supabase Storage RLS.",dailyStatus:"Οι εργασίες σου αποθηκεύονται στον λογαριασμό POSSIMIND.",dailyTaskTitle:"Τι πρέπει να γίνει;",dailyCalendar:"Εμφάνιση ημερολογίου",dailyCalendarLabel:"Ημερολόγιο εργασιών",dailyMonth:"Ημερολόγιο",dailyNote:"Οι ημερομηνίες προέρχονται από εργασίες που έχουν αποθηκευτεί στο Supabase.",dailyDetails:"Λεπτομέρειες (προαιρετικά)",dailyDue:"Προθεσμία",dailyAdd:"Προσθήκη εργασίας",dailyLoading:"Φόρτωση εργασιών…",adminTitle:"Αποστολή μηνυμάτων",adminRecipient:"Email χρήστη (κενό για όλους)",adminAll:"Αποστολή σε όλους τους εγγεγραμμένους χρήστες",adminSubject:"Θέμα",adminSubjectPlaceholder:"Μήνυμα από το POSSIMIND",adminMessage:"Μήνυμα",adminMessagePlaceholder:"Γράψε το μήνυμά σου…",adminSend:"Αποστολή μηνύματος",savedTasks:"Αποθηκευμένες εργασίες",noSavedTasks:"Δεν υπάρχουν ακόμη αποθηκευμένες εργασίες.",taskDue:"Προθεσμία",noDueDate:"Χωρίς προθεσμία",taskDone:"Ολοκληρώθηκε",taskOpen:"Δεν ολοκληρώθηκε",delete:"Διαγραφή",activityHistory:"Ιστορικό δραστηριότητας",clearHistory:"Εκκαθάριση ιστορικού",confirmDeleteTask:"Να διαγραφεί αυτή η εργασία;",confirmDeleteActivity:"Να αφαιρεθεί αυτή η εγγραφή από το ιστορικό;",confirmClearHistory:"Να διαγραφεί όλο το ιστορικό;"},
 zh:{lifeIntro:"存放重要文件的私人空间。文件仅可通过你的账户访问。",lifeChoose:"选择文件（PDF、图片或 Office 文件）",lifeUpload:"上传文件",lifePreparing:"正在准备个人文件库…",lifeDocuments:"我的文件",lifeRefresh:"刷新",lifeEmpty:"尚未上传文件。",lifePrivacy:"私人存储 · 通过 Supabase Storage RLS 限制访问。",dailyStatus:"任务会保存到你的 POSSIMIND 账户。",dailyTaskTitle:"需要完成什么？",dailyCalendar:"显示日历",dailyCalendarLabel:"任务日历",dailyMonth:"日历",dailyNote:"日历日期来自保存在 Supabase 账户中的任务。",dailyDetails:"详细信息（可选）",dailyDue:"截止日期",dailyAdd:"添加任务",dailyLoading:"正在加载任务…",adminTitle:"发送消息",adminRecipient:"用户邮箱（留空则发送给所有人）",adminAll:"发送给所有注册用户",adminSubject:"标题",adminSubjectPlaceholder:"来自 POSSIMIND 的消息",adminMessage:"消息",adminMessagePlaceholder:"输入消息…",adminSend:"发送消息",savedTasks:"已保存的任务",noSavedTasks:"尚无已保存的任务。",taskDue:"截止日期",noDueDate:"没有截止日期",taskDone:"已完成",taskOpen:"未完成",delete:"删除",activityHistory:"活动记录",clearHistory:"清除记录",confirmDeleteTask:"删除此任务？",confirmDeleteActivity:"从记录中删除此项？",confirmClearHistory:"清除全部活动记录？"}
};
function applyServiceUiLanguage(){
 const t=serviceUiTranslations[language]||serviceUiTranslations.en;
 const text=(id,key)=>{const el=$(id);if(el)el.textContent=t[key];};
 const attr=(id,name,key)=>{const el=$(id);if(el)el.setAttribute(name,t[key]);};
 text("lifeIntro","lifeIntro");text("lifeUploadButton","lifeUpload");text("lifeStatus","lifePreparing");text("lifeRefresh","lifeRefresh");
 const lifeChoose=document.querySelector('label[for="lifeFile"]');if(lifeChoose)lifeChoose.textContent=t.lifeChoose;
 const lifeHead=document.querySelector("#lifeModule .life-documents-head h3");if(lifeHead)lifeHead.textContent=t.lifeDocuments;
 const lifeCredit=document.querySelector("#lifeModule .data-credit");if(lifeCredit)lifeCredit.textContent=t.lifePrivacy;
 const lifeList=$("lifeDocumentList");if(lifeList&&!lifeList.children.length)lifeList.textContent=t.lifeEmpty;
 text("dailyStatus","dailyStatus");text("dailyCalendarToggle","dailyCalendar");text("dailyCalendarMonth","dailyMonth");text("dailyCalendarNote","dailyNote");text("dailyTaskDueLabel","dailyDue");text("dailyTaskSubmit","dailyAdd");
 attr("dailyTaskDescription","placeholder","dailyDetails");attr("dailyTaskDescription","aria-label","dailyDetails");
 attr("dailyTaskTitle","placeholder","dailyTaskTitle");attr("dailyTaskTitle","aria-label","dailyTaskTitle");attr("dailyTaskDue","aria-label","dailyDue");
 const cal=document.querySelector(".daily-calendar");if(cal)cal.setAttribute("aria-label",t.dailyCalendarLabel);
 const adminHead=document.querySelector("#adminNotificationsPanel .dash-panel-head h2");if(adminHead)adminHead.textContent=t.adminTitle;
 const labels={adminRecipientEmail:"adminRecipient",adminSendToAll:"adminAll",adminNotificationTitle:"adminSubject",adminNotificationBody:"adminMessage"};
 for(const [id,key] of Object.entries(labels)){const el=$(id);const label=el?.closest("label")||document.querySelector(`label[for="${id}"]`);if(label){if(id==="adminSendToAll"){const checkbox=label.querySelector("input");label.textContent="";if(checkbox)label.append(checkbox,document.createTextNode(" "+t[key]));}else label.textContent=t[key];}}
 attr("adminRecipientEmail","placeholder","adminRecipient");attr("adminNotificationTitle","placeholder","adminSubjectPlaceholder");attr("adminNotificationBody","placeholder","adminMessagePlaceholder");text("adminNotificationSend","adminSend");
}
const dashboardInsightTranslations = {
 en:{dailyEyebrow:"DAILY & WORK",todayTitle:"Today at a glance",dueToday:"Due today",upcoming:"Upcoming",completed:"Completed",glanceLoading:"Your task summary will appear here.",glanceReady:"Live summary from your saved tasks.",glanceUnavailable:"Task summary is unavailable until tasks finish loading.",activityEyebrow:"YOUR ACTIVITY",recentTitle:"Recently opened",recentEmpty:"Your recently opened sections will appear here.",opened:"Opened",savedTasks:"Saved tasks",noSavedTasks:"No saved tasks yet.",taskDue:"Due",noDueDate:"No due date",taskDone:"Completed",taskOpen:"Not completed",delete:"Delete",activityHistory:"Activity history",clearHistory:"Clear history",confirmDeleteTask:"Delete this task?",confirmDeleteActivity:"Remove this activity entry?",confirmClearHistory:"Clear all recent activity?"},
 bg:{dailyEyebrow:"ДНЕВНИ ЗАДАЧИ",todayTitle:"Днес накратко",dueToday:"За днес",upcoming:"Предстоящи",completed:"Изпълнени",glanceLoading:"Тук ще се показва обобщението на задачите.",glanceReady:"Актуално обобщение на запазените задачи.",glanceUnavailable:"Обобщението ще се покаже след зареждане на задачите.",activityEyebrow:"ТВОЯТА АКТИВНОСТ",recentTitle:"Последно отваряни",recentEmpty:"Тук ще се показват последно отваряните раздели.",opened:"Отворено",savedTasks:"Записани задачи",noSavedTasks:"Все още няма записани задачи.",taskDue:"Срок",noDueDate:"Без краен срок",taskDone:"Изпълнена",taskOpen:"Неизпълнена",delete:"Изтрий",activityHistory:"История на активността",clearHistory:"Изчисти историята",confirmDeleteTask:"Да изтрия ли тази задача?",confirmDeleteActivity:"Да премахна ли този запис от историята?",confirmClearHistory:"Да изчистя ли цялата история?"},
 de:{dailyEyebrow:"ALLTAG & ARBEIT",todayTitle:"Heute im Überblick",dueToday:"Heute fällig",upcoming:"Bevorstehend",completed:"Erledigt",glanceLoading:"Deine Aufgabenübersicht erscheint hier.",glanceReady:"Aktuelle Übersicht deiner gespeicherten Aufgaben.",glanceUnavailable:"Die Aufgabenübersicht ist nach dem Laden verfügbar.",activityEyebrow:"DEINE AKTIVITÄT",recentTitle:"Zuletzt geöffnet",recentEmpty:"Hier erscheinen deine zuletzt geöffneten Bereiche.",opened:"Geöffnet",savedTasks:"Gespeicherte Aufgaben",noSavedTasks:"Noch keine Aufgaben gespeichert.",taskDue:"Fällig",noDueDate:"Kein Fälligkeitsdatum",taskDone:"Erledigt",taskOpen:"Nicht erledigt",delete:"Löschen",activityHistory:"Aktivitätsverlauf",clearHistory:"Verlauf löschen",confirmDeleteTask:"Diese Aufgabe löschen?",confirmDeleteActivity:"Diesen Verlaufseintrag entfernen?",confirmClearHistory:"Den gesamten Verlauf löschen?"},
 fr:{dailyEyebrow:"QUOTIDIEN & TRAVAIL",todayTitle:"Aujourd’hui en bref",dueToday:"Pour aujourd’hui",upcoming:"À venir",completed:"Terminées",glanceLoading:"Le résumé de tes tâches apparaîtra ici.",glanceReady:"Résumé actualisé de tes tâches enregistrées.",glanceUnavailable:"Le résumé sera disponible après le chargement des tâches.",activityEyebrow:"TON ACTIVITÉ",recentTitle:"Récemment ouverts",recentEmpty:"Tes sections récemment ouvertes apparaîtront ici.",opened:"Ouvert",savedTasks:"Tâches enregistrées",noSavedTasks:"Aucune tâche enregistrée.",taskDue:"Échéance",noDueDate:"Aucune échéance",taskDone:"Terminée",taskOpen:"Non terminée",delete:"Supprimer",activityHistory:"Historique d’activité",clearHistory:"Effacer l’historique",confirmDeleteTask:"Supprimer cette tâche ?",confirmDeleteActivity:"Supprimer cette entrée de l’historique ?",confirmClearHistory:"Effacer tout l’historique ?"},
 es:{dailyEyebrow:"DÍA A DÍA Y TRABAJO",todayTitle:"Resumen de hoy",dueToday:"Para hoy",upcoming:"Próximas",completed:"Completadas",glanceLoading:"Aquí aparecerá el resumen de tus tareas.",glanceReady:"Resumen actualizado de tus tareas guardadas.",glanceUnavailable:"El resumen estará disponible cuando se carguen las tareas.",activityEyebrow:"TU ACTIVIDAD",recentTitle:"Abiertos recientemente",recentEmpty:"Aquí aparecerán las secciones que abriste recientemente.",opened:"Abierto",savedTasks:"Tareas guardadas",noSavedTasks:"Aún no hay tareas guardadas.",taskDue:"Fecha límite",noDueDate:"Sin fecha límite",taskDone:"Completada",taskOpen:"Pendiente",delete:"Eliminar",activityHistory:"Historial de actividad",clearHistory:"Borrar historial",confirmDeleteTask:"¿Eliminar esta tarea?",confirmDeleteActivity:"¿Eliminar esta entrada del historial?",confirmClearHistory:"¿Borrar todo el historial?"},
 it:{dailyEyebrow:"QUOTIDIANITÀ E LAVORO",todayTitle:"Oggi in breve",dueToday:"Per oggi",upcoming:"In arrivo",completed:"Completate",glanceLoading:"Qui apparirà il riepilogo delle tue attività.",glanceReady:"Riepilogo aggiornato delle attività salvate.",glanceUnavailable:"Il riepilogo sarà disponibile dopo il caricamento delle attività.",activityEyebrow:"LA TUA ATTIVITÀ",recentTitle:"Aperti di recente",recentEmpty:"Qui appariranno le sezioni aperte di recente.",opened:"Aperto",savedTasks:"Attività salvate",noSavedTasks:"Nessuna attività salvata.",taskDue:"Scadenza",noDueDate:"Nessuna scadenza",taskDone:"Completata",taskOpen:"Non completata",delete:"Elimina",activityHistory:"Cronologia attività",clearHistory:"Cancella cronologia",confirmDeleteTask:"Eliminare questa attività?",confirmDeleteActivity:"Rimuovere questa voce dalla cronologia?",confirmClearHistory:"Cancellare tutta la cronologia?"},
 pt:{dailyEyebrow:"DIA A DIA E TRABALHO",todayTitle:"Resumo de hoje",dueToday:"Para hoje",upcoming:"Próximas",completed:"Concluídas",glanceLoading:"O resumo das tuas tarefas aparecerá aqui.",glanceReady:"Resumo atualizado das tarefas guardadas.",glanceUnavailable:"O resumo ficará disponível após carregar as tarefas.",activityEyebrow:"A TUA ATIVIDADE",recentTitle:"Abertos recentemente",recentEmpty:"As secções abertas recentemente aparecerão aqui.",opened:"Aberto",savedTasks:"Tarefas guardadas",noSavedTasks:"Ainda não há tarefas guardadas.",taskDue:"Prazo",noDueDate:"Sem prazo",taskDone:"Concluída",taskOpen:"Por concluir",delete:"Eliminar",activityHistory:"Histórico de atividade",clearHistory:"Limpar histórico",confirmDeleteTask:"Eliminar esta tarefa?",confirmDeleteActivity:"Remover este registo do histórico?",confirmClearHistory:"Limpar todo o histórico?"},
 nl:{dailyEyebrow:"DAGELIJKS & WERK",todayTitle:"Vandaag in één oogopslag",dueToday:"Vandaag te doen",upcoming:"Aankomend",completed:"Voltooid",glanceLoading:"Je takenoverzicht verschijnt hier.",glanceReady:"Actueel overzicht van je opgeslagen taken.",glanceUnavailable:"Het overzicht is beschikbaar zodra taken zijn geladen.",activityEyebrow:"JOUW ACTIVITEIT",recentTitle:"Recent geopend",recentEmpty:"Je recent geopende onderdelen verschijnen hier.",opened:"Geopend",savedTasks:"Opgeslagen taken",noSavedTasks:"Nog geen taken opgeslagen.",taskDue:"Deadline",noDueDate:"Geen deadline",taskDone:"Voltooid",taskOpen:"Niet voltooid",delete:"Verwijderen",activityHistory:"Activiteitengeschiedenis",clearHistory:"Geschiedenis wissen",confirmDeleteTask:"Deze taak verwijderen?",confirmDeleteActivity:"Deze activiteit verwijderen?",confirmClearHistory:"De volledige geschiedenis wissen?"},
 pl:{dailyEyebrow:"CODZIENNOŚĆ I PRACA",todayTitle:"Dzisiejszy przegląd",dueToday:"Na dziś",upcoming:"Nadchodzące",completed:"Ukończone",glanceLoading:"Tutaj pojawi się podsumowanie zadań.",glanceReady:"Aktualne podsumowanie zapisanych zadań.",glanceUnavailable:"Podsumowanie będzie dostępne po załadowaniu zadań.",activityEyebrow:"TWOJA AKTYWNOŚĆ",recentTitle:"Ostatnio otwierane",recentEmpty:"Tutaj pojawią się ostatnio otwierane sekcje.",opened:"Otwarto",savedTasks:"Zapisane zadania",noSavedTasks:"Brak zapisanych zadań.",taskDue:"Termin",noDueDate:"Brak terminu",taskDone:"Ukończone",taskOpen:"Nieukończone",delete:"Usuń",activityHistory:"Historia aktywności",clearHistory:"Wyczyść historię",confirmDeleteTask:"Usunąć to zadanie?",confirmDeleteActivity:"Usunąć ten wpis z historii?",confirmClearHistory:"Wyczyścić całą historię?"},
 ro:{dailyEyebrow:"ZILNIC ȘI MUNCĂ",todayTitle:"Pe scurt, astăzi",dueToday:"Pentru astăzi",upcoming:"În curând",completed:"Finalizate",glanceLoading:"Rezumatul sarcinilor va apărea aici.",glanceReady:"Rezumat actualizat al sarcinilor salvate.",glanceUnavailable:"Rezumatul va fi disponibil după încărcarea sarcinilor.",activityEyebrow:"ACTIVITATEA TA",recentTitle:"Deschise recent",recentEmpty:"Secțiunile deschise recent vor apărea aici.",opened:"Deschis",savedTasks:"Sarcini salvate",noSavedTasks:"Nu există încă sarcini salvate.",taskDue:"Termen",noDueDate:"Fără termen",taskDone:"Finalizată",taskOpen:"Neîncheiată",delete:"Șterge",activityHistory:"Istoricul activității",clearHistory:"Șterge istoricul",confirmDeleteTask:"Ștergi această sarcină?",confirmDeleteActivity:"Elimini această înregistrare din istoric?",confirmClearHistory:"Ștergi tot istoricul?"},
 tr:{dailyEyebrow:"GÜNLÜK VE İŞ",todayTitle:"Bugüne genel bakış",dueToday:"Bugün",upcoming:"Yaklaşan",completed:"Tamamlanan",glanceLoading:"Görev özetin burada görünecek.",glanceReady:"Kaydedilmiş görevlerinin güncel özeti.",glanceUnavailable:"Görevler yüklendikten sonra özet görüntülenir.",activityEyebrow:"ETKİNLİĞİN",recentTitle:"Son açılanlar",recentEmpty:"Son açtığın bölümler burada görünecek.",opened:"Açıldı",savedTasks:"Kaydedilen görevler",noSavedTasks:"Henüz kaydedilmiş görev yok.",taskDue:"Son tarih",noDueDate:"Son tarih yok",taskDone:"Tamamlandı",taskOpen:"Tamamlanmadı",delete:"Sil",activityHistory:"Etkinlik geçmişi",clearHistory:"Geçmişi temizle",confirmDeleteTask:"Bu görev silinsin mi?",confirmDeleteActivity:"Bu etkinlik kaydı kaldırılsın mı?",confirmClearHistory:"Tüm geçmiş temizlensin mi?"},
 el:{dailyEyebrow:"ΚΑΘΗΜΕΡΙΝΟΤΗΤΑ & ΕΡΓΑΣΙΑ",todayTitle:"Η σημερινή εικόνα",dueToday:"Για σήμερα",upcoming:"Επερχόμενα",completed:"Ολοκληρωμένα",glanceLoading:"Η σύνοψη εργασιών θα εμφανιστεί εδώ.",glanceReady:"Ενημερωμένη σύνοψη των αποθηκευμένων εργασιών σου.",glanceUnavailable:"Η σύνοψη θα είναι διαθέσιμη μόλις φορτωθούν οι εργασίες.",activityEyebrow:"Η ΔΡΑΣΤΗΡΙΟΤΗΤΑ ΣΟΥ",recentTitle:"Πρόσφατα ανοιγμένα",recentEmpty:"Οι ενότητες που άνοιξες πρόσφατα θα εμφανιστούν εδώ.",opened:"Άνοιξε",savedTasks:"Αποθηκευμένες εργασίες",noSavedTasks:"Δεν υπάρχουν ακόμη αποθηκευμένες εργασίες.",taskDue:"Προθεσμία",noDueDate:"Χωρίς προθεσμία",taskDone:"Ολοκληρώθηκε",taskOpen:"Δεν ολοκληρώθηκε",delete:"Διαγραφή",activityHistory:"Ιστορικό δραστηριότητας",clearHistory:"Εκκαθάριση ιστορικού",confirmDeleteTask:"Να διαγραφεί αυτή η εργασία;",confirmDeleteActivity:"Να αφαιρεθεί αυτή η εγγραφή από το ιστορικό;",confirmClearHistory:"Να διαγραφεί όλο το ιστορικό;"},
 zh:{dailyEyebrow:"日常与工作",todayTitle:"今日概览",dueToday:"今日到期",upcoming:"即将到来",completed:"已完成",glanceLoading:"你的任务摘要将在这里显示。",glanceReady:"已保存任务的实时摘要。",glanceUnavailable:"任务加载完成后即可查看摘要。",activityEyebrow:"你的活动",recentTitle:"最近打开",recentEmpty:"你最近打开的版块将在这里显示。",opened:"已打开",savedTasks:"已保存的任务",noSavedTasks:"尚无已保存的任务。",taskDue:"截止日期",noDueDate:"没有截止日期",taskDone:"已完成",taskOpen:"未完成",delete:"删除",activityHistory:"活动记录",clearHistory:"清除记录",confirmDeleteTask:"删除此任务？",confirmDeleteActivity:"从记录中删除此项？",confirmClearHistory:"清除全部活动记录？"}
};
function renderDashboardInsights(){
 const t=dashboardInsightTranslations[language]||dashboardInsightTranslations.en;
 document.querySelectorAll("[data-insight]").forEach(el=>{const key=el.dataset.insight;if(t[key])el.textContent=t[key];});
 renderDailyGlance();
 renderRecentActivity();
}
function renderDailyGlance(){
 const t=dashboardInsightTranslations[language]||dashboardInsightTranslations.en;
 const due=$("glanceTodayCount"),upcoming=$("glanceUpcomingCount"),done=$("glanceDoneCount"),note=$("dailyGlanceNote");
 if(!due||!upcoming||!done)return;
 if(!dailyTasksLoaded){due.textContent="—";upcoming.textContent="—";done.textContent="—";if(note)note.textContent=t.glanceUnavailable;return;}
 const localDate=d=>{const x=new Date(d);return isNaN(x)?null:[x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-");};
 const today=localDate(new Date());
 due.textContent=dailyTasksCache.filter(task=>task.due_at&&localDate(task.due_at)===today&&task.status!=="done").length;
 upcoming.textContent=dailyTasksCache.filter(task=>task.due_at&&localDate(task.due_at)>today&&task.status!=="done").length;
 done.textContent=dailyTasksCache.filter(task=>task.status==="done").length;
 if(note)note.textContent=t.glanceReady;
}
const recentActivityKey="possimind-recently-opened-v1";
function recordRecentActivity(name){
 const allowed=["Travel","Daily & Work","AI Assistant","Finance","Weather","Sport","LIFE","CHARGE"];
 if(!allowed.includes(name))return;
 let items=[];try{items=JSON.parse(localStorage.getItem(recentActivityKey)||"[]");}catch{}
 items=items.filter(item=>item&&item.name!==name);
 items.unshift({name,at:Date.now()});localStorage.setItem(recentActivityKey,JSON.stringify(items.slice(0,5)));
 renderRecentActivity();
}
function renderRecentActivity(){
 const list=$("recentActivityList");if(!list)return;
 const t=dashboardInsightTranslations[language]||dashboardInsightTranslations.en;
 const labels=serviceUiTranslations[language]||serviceUiTranslations.en;
 let items=[];try{items=JSON.parse(localStorage.getItem(recentActivityKey)||"[]");}catch{}
 list.replaceChildren();
 if(!items.length){const p=document.createElement("p");p.textContent=t.recentEmpty;list.append(p);return;}
 const names={Travel:labels.travelName||"Travel","Daily & Work":labels.dailyName||"Daily & Work","AI Assistant":labels.aiName||"AI Assistant",Finance:labels.financeName||"Finance",Weather:labels.weatherName||"Weather",Sport:labels.sportName||"Sport",LIFE:"LIFE",CHARGE:"CHARGE"};
 items.slice(0,5).forEach((item,index)=>{
  const row=document.createElement("div");row.className="recent-activity-item";
  const copy=document.createElement("div");copy.className="recent-activity-copy";
  const name=document.createElement("strong");name.textContent=names[item.name]||item.name;
  const time=document.createElement("small");time.textContent=t.opened+" · "+new Date(item.at).toLocaleString(dailyCalendarLocale(),{dateStyle:"short",timeStyle:"short"});
  copy.append(name,time);
  const actions=document.createElement("div");actions.className="recent-activity-actions";
  const remove=document.createElement("button");remove.type="button";remove.className="insight-delete-button";remove.textContent=labels.delete||"Delete";
  remove.addEventListener("click",()=>deleteRecentActivity(index));
  actions.append(remove);row.append(copy,actions);list.append(row);
 });
}
function deleteRecentActivity(index){
 const t=serviceUiTranslations[language]||serviceUiTranslations.en;
 if(!confirm(t.confirmDeleteActivity||"Remove this activity entry?"))return;
 let items=[];try{items=JSON.parse(localStorage.getItem(recentActivityKey)||"[]");}catch{}
 items.splice(index,1);localStorage.setItem(recentActivityKey,JSON.stringify(items));renderRecentActivity();
}
function clearRecentActivity(){
 const t=serviceUiTranslations[language]||serviceUiTranslations.en;
 if(!confirm(t.confirmClearHistory||"Clear all recent activity?"))return;
 localStorage.removeItem(recentActivityKey);renderRecentActivity();
}
function renderDailyGlanceDetails(){
 const list=$("dailyGlanceTaskList");if(!list)return;
 const t=serviceUiTranslations[language]||serviceUiTranslations.en;
 list.replaceChildren();
 if(!dailyTasksLoaded){const p=document.createElement("p");p.textContent=t.dailyLoading||"Loading tasks…";list.append(p);return;}
 if(!dailyTasksCache.length){const p=document.createElement("p");p.textContent=t.noSavedTasks||"No saved tasks yet.";list.append(p);return;}
 dailyTasksCache.forEach(task=>{
  const item=document.createElement("article");item.className="insight-task-item"+(task.status==="done"?" is-done":"");
  const title=document.createElement("strong");title.textContent=task.title||"";
  const description=document.createElement("p");description.textContent=task.description||"";
  const meta=document.createElement("small");meta.className="insight-task-meta";
  meta.textContent=(task.due_at?(t.taskDue||"Due")+": "+new Date(task.due_at).toLocaleDateString(dailyCalendarLocale()):(t.noDueDate||"No due date"))+" · "+(task.status==="done"?(t.taskDone||"Completed"):(t.taskOpen||"Not completed"));
  const remove=document.createElement("button");remove.type="button";remove.className="insight-delete-button";remove.textContent=t.delete||"Delete";
  remove.addEventListener("click",()=>deleteDailyTask(task.id));
  item.append(title);if(task.description)item.append(description);item.append(meta,remove);list.append(item);
 });
}
function toggleInsightPanel(buttonId,panelId){
 const button=$(buttonId),panel=$(panelId);if(!button||!panel)return;
 const open=button.getAttribute("aria-expanded")!=="true";
 button.setAttribute("aria-expanded",String(open));panel.hidden=!open;
 if(open&&panelId==="dailyGlanceDetails")renderDailyGlanceDetails();
}
$("dailyGlanceToggle")?.addEventListener("click",()=>toggleInsightPanel("dailyGlanceToggle","dailyGlanceDetails"));
$("recentActivityToggle")?.addEventListener("click",()=>toggleInsightPanel("recentActivityToggle","recentActivityDetails"));
$("clearRecentActivity")?.addEventListener("click",clearRecentActivity);

function setLanguage(lang) {
  language = localeText[lang] ? lang : "en";
  localStorage.setItem("possimind-language", language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  const base = translations[language] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(el => { const key=el.dataset.i18n; if(base[key]) el.innerHTML=base[key]; });
  const selector=$("languageSelect"); if(selector) selector.value=language; const profileLanguage=$("profileLanguage"); if(profileLanguage) profileLanguage.value=language;
  const t=localeText[language];
  const showPasswordText = $("showPasswordText");
  if (showPasswordText) showPasswordText.textContent = language === "bg" ? "Покажи паролата" : "Show password";
  applyServiceUiLanguage();
  renderDashboardInsights();
  const dash=dashTranslations[language] || dashTranslations.en;
  const profileLabels = {profileFirstName:t.first,profileLastName:t.last,profileUsername:t.username,profileCountry:t.country,profileLanguage:t.language};
  Object.entries(profileLabels).forEach(([id,label]) => { const node=document.querySelector(`label[for="${id}"]`); if(node) node.textContent=label; });
  const readonlyLabels=document.querySelectorAll(".profile-readonly span");
  if(readonlyLabels[0]) readonlyLabels[0].textContent=t.email;
  if(readonlyLabels[1]) readonlyLabels[1].textContent=t.created;
  const avatarLabel=document.querySelector(".avatar-upload"); if(avatarLabel) avatarLabel.title=t.upload;
  document.querySelectorAll("[data-dash-i18n]").forEach(el => { const key=el.dataset.dashI18n; if(dash[key]) el.textContent=dash[key]; });
  document.querySelectorAll(".service-panel [data-dash-i18n]").forEach(el => { const key=el.dataset.dashI18n; if(dash[key]) el.textContent=dash[key]; });
  const navDash=document.querySelector('[data-account-nav="dashboard"]'); if(navDash) navDash.textContent=t.dashboard;
  const profileTitle=document.querySelector('#profile .dash-panel-head h2'); if(profileTitle) profileTitle.textContent=t.profile;
  const edit=$("profileEditToggle"); if(edit) edit.textContent=t.edit;
  const save=$("profileSave"); if(save) save.textContent=t.save;
  const notifTitle=document.querySelector('#notificationsPanel h2'); if(notifTitle) notifTitle.textContent=t.notifications;
  const mark=$("markNotificationsRead"); if(mark) mark.textContent=t.markRead;
  const email=$("emailInput"); if(email) email.placeholder=language==="bg"?"Твоят имейл адрес":"Your email address";
}
$("languageSelect")?.addEventListener("change", e => { setLanguage(e.target.value); if(supabaseClient) supabaseClient.auth.updateUser({data:{preferred_language:e.target.value}}).catch(()=>{}); });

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
  recoveryRequestMode = false;
  $("createTab").hidden = false;
  $("loginTab").hidden = false;
  $("recoveryBack").hidden = true;
  document.querySelector(".auth-show-password").hidden = false;
  $("authEmail").required = true;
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
function openRecoveryRequestMode() {
  recoveryRequestMode = true;
  recoveryMode = false;
  $("authTitle").textContent = language === "en" ? "Reset your password" : "Възстанови паролата си";
  $("authIntro").textContent = language === "en" ? "Enter the email address linked to your POSSIMIND account. We will send you a reset link." : "Въведи имейла, с който си регистриран в POSSIMIND. Ще ти изпратим линк за нова парола.";
  $("createTab").hidden = true;
  $("loginTab").hidden = true;
  $("nameFields").hidden = true;
  $("authFirstName").required = false;
  $("authLastName").required = false;
  $("confirmWrap").hidden = true;
  $("authConfirm").required = false;
  $("authPassword").hidden = true;
  $("authPassword").required = false;
  document.querySelector(".auth-show-password").hidden = true;
  $("recoveryFields").hidden = true;
  $("forgotPassword").hidden = true;
  $("authSubmit").textContent = language === "en" ? "Send reset link" : "Изпрати линк";
  $("recoveryBack").hidden = false;
  $("authDivider").hidden = true;
  document.querySelector(".auth-providers").hidden = true;
  $("authForm").hidden = false;
  status("");
  $("authEmail").focus();
}
function openRecoveryMode() {
  recoveryRequestMode = false;
  $("recoveryBack").hidden = true;
  recoveryMode = true;
  $("authTitle").textContent = language === "en" ? "Choose a new password" : "Задай нова парола";
  $("authIntro").textContent = language === "en" ? "Enter and confirm your new password." : "Въведи и потвърди новата си парола.";
  $("authForm").hidden = false;
  $("nameFields").hidden = true;
  $("confirmWrap").hidden = true;
  $("authPassword").hidden = true;
  $("authPassword").required = false;
  document.querySelector(".auth-show-password").hidden = true;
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

// Keep Premium reachable from the public navigation while signed in.
document.querySelectorAll('a[href="#premium"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showPublicSite();
    history.replaceState(null, "", "#premium");
    requestAnimationFrame(() => document.getElementById("premium")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    document.querySelector(".desktop-nav")?.classList.remove("open");
  });
});

document.querySelectorAll("[data-account-nav]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openDashboardSection(link.dataset.accountNav);
  });
});

document.querySelectorAll(".brand").forEach(brandLink => brandLink.addEventListener("click", event => {
  if (document.body.classList.contains("dashboard-mode")) {
    event.preventDefault();
    showPublicSite(true);
    // Keep the account action in sync while the user is on the public page.
    $("authOpen").textContent = language === "en" ? "Sign out" : "Изход";
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#home");
  }
}));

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
  const adminPanel = $("adminNotificationsPanel");
  if (adminPanel) adminPanel.hidden = true;
  const managementPanel = $("adminManagementPanel");
  if (managementPanel) managementPanel.hidden = true;
  loadAdminManagement();
  $("dashUserEmail").textContent = email;
  $("dashUserName").textContent = email ? email.split("@")[0] : "My account";
  const meta = user.user_metadata || {};
  if(meta.preferred_language && localeText[meta.preferred_language]) setLanguage(meta.preferred_language);
  renderAvatar(meta.avatar_url || "");
  const first = meta.first_name || "";
  const last = meta.last_name || "";
  const full = [first, last].filter(Boolean).join(" ");
  $("dashUserName").textContent = full || meta.display_name || (email ? email.split("@")[0] : "My account");
  const greetings = {bg:"Добре дошъл, ",en:"Welcome, ",de:"Willkommen, ",fr:"Bienvenue, ",es:"Bienvenido, ",it:"Benvenuto, ",pt:"Bem-vindo, ",nl:"Welkom, ",pl:"Witaj, ",ro:"Bun venit, ",tr:"Hoş geldin, ",el:"Καλώς ήρθες, ",zh:"欢迎，"};
  $("dashGreeting").textContent = (greetings[language] || greetings.en) + (first || (email ? email.split("@")[0] : ""));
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
  refreshSubscriptionStatus();
}
function showPublicSite(authenticated = document.body.classList.contains("has-session")) {
  const dashboard = $("dashboard");
  if (dashboard) dashboard.hidden = true;
  // Public landing navigation must not clear the authenticated UI state.
  document.body.classList.remove("dashboard-mode");
  document.body.classList.toggle("has-session", Boolean(authenticated));
  document.querySelectorAll(".hero, .category-strip, .section, .how-section, .premium, .early").forEach(el => { el.hidden = false; });
  const footer = document.querySelector(".footer");
  if (footer) footer.hidden = false;
  document.title = "POSSIMIND — One mind. Many possibilities.";
}

function renderAvatar(url) {
  const avatar=$("dashAvatar"); if(!avatar) return;
  avatar.textContent="";
  avatar.style.backgroundImage = url ? `url("${url}")` : "none";
  avatar.style.backgroundSize="cover";
  avatar.style.backgroundPosition="center";
  avatar.classList.toggle("has-photo", Boolean(url));
}
async function loadNotifications() {
  if(!supabaseClient) return;
  const list=$("notificationsList"), count=$("notificationCount"), msg=$("notificationsMessage");
  try {
    const {data,error}=await supabaseClient.from("user_notifications").select("id,title,body,created_at,is_read").order("created_at",{ascending:false}).limit(30);
    if(error) throw error;
    const unread=(data||[]).filter(n=>!n.is_read).length; if(count) count.textContent=String(unread);
    list.replaceChildren();
    if(!data?.length){ list.textContent=localeText[language].noNotifications; return; }
    data.forEach(n=>{
      const item=document.createElement("article");item.className="notification-item"+(n.is_read?" read":"");
      const title=document.createElement("strong");title.textContent=n.title||"POSSIMIND";
      const body=document.createElement("p");body.textContent=n.body||"";
      const date=document.createElement("small");date.textContent=n.created_at?new Date(n.created_at).toLocaleString():"";
      const remove=document.createElement("button");remove.type="button";remove.className="notification-delete-button";remove.textContent=localeText[language].deleteNotification;
      remove.addEventListener("click",async()=>{
        if(!confirm(localeText[language].confirmDeleteNotification))return;
        remove.disabled=true;
        try{const {data:{user}}=await supabaseClient.auth.getUser();if(!user)throw new Error("No authenticated user");
          const {error}=await supabaseClient.from("user_notifications").delete().eq("id",n.id).eq("user_id",user.id);if(error)throw error;
          await loadNotifications();
        }catch(err){remove.disabled=false;if(msg)msg.textContent=localeText[language].notificationDeleteError;console.warn("Notification delete failed:",err.message);}
      });
      const actions=document.createElement("div");actions.className="notification-actions";actions.append(remove);
      item.append(title,body,date,actions);list.append(item);
    });
  } catch(err){ if(count) count.textContent="0"; if(msg) msg.textContent=localeText[language].notifError; console.warn("Notifications unavailable:",err.message); }
}
$("notificationsButton")?.addEventListener("click",()=>{const panel=$("notificationsPanel");if(!panel)return;panel.hidden=!panel.hidden;if(!panel.hidden){panel.scrollIntoView({behavior:"smooth",block:"start"});loadNotifications();}});
$("markNotificationsRead").addEventListener("click",async()=>{if(!supabaseClient)return;try{const {error}=await supabaseClient.from("user_notifications").update({is_read:true}).eq("is_read",false);if(error)throw error;loadNotifications();}catch(err){$("notificationsMessage").textContent=localeText[language].notifError;}});
$("deleteAllNotifications")?.addEventListener("click",async()=>{
  if(!supabaseClient||!confirm(localeText[language].confirmDeleteAllNotifications))return;
  const button=$("deleteAllNotifications");button.disabled=true;
  try{const {data:{user}}=await supabaseClient.auth.getUser();if(!user)throw new Error("No authenticated user");
    const {error}=await supabaseClient.from("user_notifications").delete().eq("user_id",user.id);if(error)throw error;
    await loadNotifications();$("notificationsMessage").textContent="";
  }catch(err){$("notificationsMessage").textContent=localeText[language].notificationDeleteError;console.warn("Delete all notifications failed:",err.message);}
  finally{button.disabled=false;}
});



$("adminSendToAll")?.addEventListener("change", event => {
  const input = $("adminRecipientEmail");
  if (input) { input.disabled = event.target.checked; if (event.target.checked) input.value = ""; }
});
$("adminNotificationForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const status = $("adminNotificationStatus"), button = $("adminNotificationSend");
  if (!supabaseClient) {
    if (status) status.textContent = "Връзката с профила не е налична. Влез отново.";
    return;
  }
  button.disabled = true;
  if (status) status.textContent = "Изпращане...";
  try {
    const { data: { session } = {} } = await supabaseClient.auth.getSession();
    if (!session?.access_token) throw new Error("Моля, влез отново.");
    const sendToAll = $("adminSendToAll").checked;
    const recipientEmail = $("adminRecipientEmail").value.trim();
    if (!sendToAll && !recipientEmail) {
      throw new Error("Въведи имейл или избери изпращане до всички.");
    }
    const response = await fetch(`${POSSIMIND_API_BASE}/api/admin/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${session.access_token}` },
      body: JSON.stringify({
        title: $("adminNotificationTitle").value,
        body: $("adminNotificationBody").value,
        recipientEmail,
        sendToAll
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (data.sent > 0) {
        throw new Error(`Частично изпращане: записани са ${data.sent} съобщения. Не повтаряй изпращането, преди да проверим получателите.`);
      }
      throw new Error(data.error || "Изпращането не успя.");
    }
    if (status) status.textContent = `Успешно изпратени съобщения: ${data.sent}.`;
    $("adminNotificationForm").reset();
    $("adminRecipientEmail").disabled = false;
  } catch (error) {
    if (status) status.textContent = error.message || "Грешка при изпращане.";
  } finally {
    button.disabled = false;
  }
});

// POSSIMIND Web Push subscription registration.
function pushBase64UrlToBytes(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from(raw, character => character.charCodeAt(0));
}

async function enablePhoneNotifications() {
  const button = $("enablePushButton");
  const statusEl = $("pushStatus");
  const say = message => { if (statusEl) statusEl.textContent = message; };
  if (!supabaseClient) { say(language === "bg" ? "Първо влез в акаунта си." : "Please sign in first."); return; }
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    say(language === "bg" ? "Този браузър не поддържа Push известия." : "This browser does not support push notifications.");
    return;
  }
  if (button) button.disabled = true;
  try {
    const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError) throw sessionError;
    if (!session?.user?.id) throw new Error(language === "bg" ? "Влез отново в акаунта си." : "Please sign in again.");

    const permission = Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();
    if (permission !== "granted") throw new Error(language === "bg" ? "Разрешението за известия не е дадено." : "Notification permission was not granted.");

    const keyResponse = await fetch(`${POSSIMIND_API_BASE}/api/push/public-key`, { cache: "no-store" });
    const keyData = await keyResponse.json().catch(() => ({}));
    if (!keyResponse.ok || !keyData.publicKey) throw new Error(keyData.error || "Push public key is unavailable.");

    const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: pushBase64UrlToBytes(keyData.publicKey)
      });
    }

    const jsonSubscription = subscription.toJSON();
    const p256dh = jsonSubscription.keys?.p256dh;
    const auth = jsonSubscription.keys?.auth;
    if (!subscription.endpoint || !p256dh || !auth) {
      throw new Error("The browser did not return a complete push subscription.");
    }

    const saveResponse = await fetch(`${POSSIMIND_API_BASE}/api/push/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${session.access_token}`
      },
      body: JSON.stringify({ subscription: jsonSubscription })
    });
    const saveData = await saveResponse.json().catch(() => ({}));
    if (!saveResponse.ok) throw new Error([saveData.error, saveData.code, saveData.detail].filter(Boolean).join(" — ") || "Could not save push subscription.");

    say(language === "bg" ? "Push абонаментът е записан успешно." : "Push subscription saved successfully.");
  } catch (error) {
    console.error("POSSIMIND push subscription error:", error);
    say(error?.message || (language === "bg" ? "Неуспешно включване на известията." : "Could not enable notifications."));
  } finally {
    if (button) button.disabled = false;
  }
}

$("enablePushButton")?.addEventListener("click", enablePhoneNotifications);
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/" })
      .catch(error => console.warn("POSSIMIND service worker registration failed:", error));
  });
}


// Public API prototype modules: Weather (Open-Meteo), EV stations (OSM Overpass), Crypto (CoinPaprika).
let chargeMapInstance = null;
let chargeMapMarkers = null;
let lastChargeCenter = null;
const serviceText = (bg, en) => language === "bg" ? bg : en;
function openServiceModule(name) {
  const modules = { Travel:"travelModule", "Daily & Work":"dailyModule", "AI Assistant":"aiModule", Finance:"cryptoModule", Weather:"weatherModule", Sport:"sportModule", LIFE:"lifeModule", CHARGE:"chargeModule" };
  const targetId = modules[name];
  if (!targetId) return;
  recordRecentActivity(name);
  const wrapper = $("serviceModules");
  wrapper.hidden = false;
  document.querySelectorAll(".service-panel").forEach(panel => panel.hidden = panel.id !== targetId);
  wrapper.scrollIntoView({ behavior: "smooth", block: "start" });
  if (name === "Finance") loadCryptoMarket();
  if (name === "Travel") initTravelWidgets();
  if (name === "AI Assistant") renderPossiChat();
  if (name === "Daily & Work") loadDailyTasks();
  if (name === "LIFE") loadLifeDocuments();
  if (name === "Sport") loadSportMatches();
  if (name === "CHARGE") setTimeout(() => { if (chargeMapInstance) chargeMapInstance.invalidateSize(); }, 180);
}
const travelWidgetSources = {
  flights: [
    { label: "Kiwi.com", src: "https://tpwgt.com/content?currency=eur&trs=629678&shmarker=834158.834158&powered_by=true&locale=en&show_header=true&limit=3&primary_color=00AE98&results_background_color=FFFFFF&form_background_color=FFFFFF&campaign_id=111&promo_id=4478" },
    { label: "Aviasales", src: "https://tpwgt.com/content?currency=usd&trs=629678&shmarker=834158.834158&color_button=%23FF0000&target_host=www.aviasales.com%2Fsearch&locale=en&powered_by=true&with_fallback=false&non_direct_flights=true&min_lines=5&border_radius=5&color_background=%23FFFFFF&color_text=%23000000&color_border=%23FFFFFF&promo_id=2811&campaign_id=100" }
  ],
  transfers: [
    { label: "GetRentacar", src: "https://tpwgt.com/content?trs=629678&shmarker=834158.834158&locale=en-US&powered_by=true&campaign_id=222&promo_id=8813" }
  ],
  esim: [
    { label: "Airalo", src: "https://tpwgt.com/content?trs=629678&shmarker=834158.834158&locale=en&powered_by=true&color_button=%23f2685f&color_focused=%23f2685f&secondary=%23FFFFFF&dark=%2311100f&light=%23FFFFFF&special=%23C4C4C4&border_radius=5&plain=false&no_labels=true&promo_id=8588&campaign_id=541" }
  ],
  trip: [
    { label: "Tours", src: "https://tpwgt.com/content?trs=629678&shmarker=834158.834158&locale=en&city_id=5128581&tours=6&powered_by=true&campaign_id=150&promo_id=4489" }
  ]
};
let travelWidgetsInitialized = false;
function loadTravelWidget(key) {
  const panel = document.getElementById(`travel-widget-${key}`);
  if (!panel || panel.dataset.loaded === "true") return;
  panel.dataset.loaded = "true";
  panel.replaceChildren();
  (travelWidgetSources[key] || []).forEach((widget, index) => {
    const section = document.createElement("section");
    section.className = "travel-widget-provider";
    const heading = document.createElement("h3");
    heading.className = "travel-widget-provider-title";
    heading.textContent = widget.label;
    section.appendChild(heading);
    const script = document.createElement("script");
    script.async = true;
    script.charset = "utf-8";
    script.src = widget.src;
    section.appendChild(script);
    panel.appendChild(section);
  });
}
function initTravelWidgets() {
  const tabs = document.querySelectorAll("[data-travel-tab]");
  if (!tabs.length) return;
  if (!travelWidgetsInitialized) {
    travelWidgetsInitialized = true;
    tabs.forEach(tab => tab.addEventListener("click", () => {
      const key = tab.dataset.travelTab;
      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".travel-widget-panel").forEach(panel => {
        const active = panel.id === `travel-widget-${key}`;
        panel.hidden = !active;
        panel.classList.toggle("active", active);
      });
      loadTravelWidget(key);
    }));
  }
  loadTravelWidget("flights");
}
const SPORT_API_BASE = "https://possimind-api.kokoaleksiev.workers.dev";
const sportUiText = {
  en:{competition:"Competition",matches:"Matches · next 7 days",standings:"Standings",choose:"Choose a competition to load matches or standings.",loading:"Loading football data…",matchesTitle:"Upcoming and recent matches",noMatches:"No matches found for this period.",standingsTitle:"League table",noStandings:"No standings are available for this competition.",played:"Played",won:"Won",drawn:"Drawn",lost:"Lost",points:"Points",error:"Football data could not be loaded. Check the connection and try again.",finished:"Finished",scheduled:"Scheduled",savedTasks:"Saved tasks",noSavedTasks:"No saved tasks yet.",taskDue:"Due",noDueDate:"No due date",taskDone:"Completed",taskOpen:"Not completed",delete:"Delete",activityHistory:"Activity history",clearHistory:"Clear history",confirmDeleteTask:"Delete this task?",confirmDeleteActivity:"Remove this activity entry?",confirmClearHistory:"Clear all recent activity?"},
  bg:{competition:"Първенство",matches:"Мачове · следващи 7 дни",standings:"Класиране",choose:"Избери първенство, за да заредиш мачове или класиране.",loading:"Зареждане на футболни данни…",matchesTitle:"Предстоящи и последни мачове",noMatches:"Няма намерени мачове за този период.",standingsTitle:"Класиране",noStandings:"Няма налично класиране за това първенство.",played:"Мачове",won:"Победи",drawn:"Равенства",lost:"Загуби",points:"Точки",error:"Футболните данни не могат да се заредят. Провери връзката и опитай отново.",finished:"Завършил",scheduled:"Предстоящ",savedTasks:"Записани задачи",noSavedTasks:"Все още няма записани задачи.",taskDue:"Срок",noDueDate:"Без краен срок",taskDone:"Изпълнена",taskOpen:"Неизпълнена",delete:"Изтрий",activityHistory:"История на активността",clearHistory:"Изчисти историята",confirmDeleteTask:"Да изтрия ли тази задача?",confirmDeleteActivity:"Да премахна ли този запис от историята?",confirmClearHistory:"Да изчистя ли цялата история?"},
  de:{competition:"Wettbewerb",matches:"Spiele · nächste 7 Tage",standings:"Tabelle",choose:"Wähle einen Wettbewerb.",loading:"Fußballdaten werden geladen…",matchesTitle:"Kommende und letzte Spiele",noMatches:"Keine Spiele in diesem Zeitraum.",standingsTitle:"Ligatabelle",noStandings:"Keine Tabelle verfügbar.",played:"Spiele",won:"Siege",drawn:"Unentschieden",lost:"Niederlagen",points:"Punkte",error:"Fußballdaten konnten nicht geladen werden.",finished:"Beendet",scheduled:"Geplant",savedTasks:"Gespeicherte Aufgaben",noSavedTasks:"Noch keine Aufgaben gespeichert.",taskDue:"Fällig",noDueDate:"Kein Fälligkeitsdatum",taskDone:"Erledigt",taskOpen:"Nicht erledigt",delete:"Löschen",activityHistory:"Aktivitätsverlauf",clearHistory:"Verlauf löschen",confirmDeleteTask:"Diese Aufgabe löschen?",confirmDeleteActivity:"Diesen Verlaufseintrag entfernen?",confirmClearHistory:"Den gesamten Verlauf löschen?"},
  fr:{competition:"Compétition",matches:"Matchs · 7 prochains jours",standings:"Classement",choose:"Choisis une compétition.",loading:"Chargement des données…",matchesTitle:"Matchs à venir et récents",noMatches:"Aucun match pour cette période.",standingsTitle:"Classement",noStandings:"Classement indisponible.",played:"Joués",won:"Victoires",drawn:"Nuls",lost:"Défaites",points:"Points",error:"Impossible de charger les données.",finished:"Terminé",scheduled:"Programmé",savedTasks:"Tâches enregistrées",noSavedTasks:"Aucune tâche enregistrée.",taskDue:"Échéance",noDueDate:"Aucune échéance",taskDone:"Terminée",taskOpen:"Non terminée",delete:"Supprimer",activityHistory:"Historique d’activité",clearHistory:"Effacer l’historique",confirmDeleteTask:"Supprimer cette tâche ?",confirmDeleteActivity:"Supprimer cette entrée de l’historique ?",confirmClearHistory:"Effacer tout l’historique ?"},
  es:{competition:"Competición",matches:"Partidos · próximos 7 días",standings:"Clasificación",choose:"Elige una competición.",loading:"Cargando datos…",matchesTitle:"Próximos partidos y recientes",noMatches:"No hay partidos en este periodo.",standingsTitle:"Tabla de la liga",noStandings:"Clasificación no disponible.",played:"Jugados",won:"Victorias",drawn:"Empates",lost:"Derrotas",points:"Puntos",error:"No se pudieron cargar los datos.",finished:"Finalizado",scheduled:"Programado",savedTasks:"Tareas guardadas",noSavedTasks:"Aún no hay tareas guardadas.",taskDue:"Fecha límite",noDueDate:"Sin fecha límite",taskDone:"Completada",taskOpen:"Pendiente",delete:"Eliminar",activityHistory:"Historial de actividad",clearHistory:"Borrar historial",confirmDeleteTask:"¿Eliminar esta tarea?",confirmDeleteActivity:"¿Eliminar esta entrada del historial?",confirmClearHistory:"¿Borrar todo el historial?"},
  it:{competition:"Competizione",matches:"Partite · prossimi 7 giorni",standings:"Classifica",choose:"Scegli una competizione.",loading:"Caricamento dati…",matchesTitle:"Partite recenti e future",noMatches:"Nessuna partita in questo periodo.",standingsTitle:"Classifica",noStandings:"Classifica non disponibile.",played:"Giocate",won:"Vinte",drawn:"Pareggiate",lost:"Perse",points:"Punti",error:"Impossibile caricare i dati.",finished:"Terminata",scheduled:"Programmata",savedTasks:"Attività salvate",noSavedTasks:"Nessuna attività salvata.",taskDue:"Scadenza",noDueDate:"Nessuna scadenza",taskDone:"Completata",taskOpen:"Non completata",delete:"Elimina",activityHistory:"Cronologia attività",clearHistory:"Cancella cronologia",confirmDeleteTask:"Eliminare questa attività?",confirmDeleteActivity:"Rimuovere questa voce dalla cronologia?",confirmClearHistory:"Cancellare tutta la cronologia?"},
  pt:{competition:"Competição",matches:"Jogos · próximos 7 dias",standings:"Classificação",choose:"Escolhe uma competição.",loading:"A carregar dados…",matchesTitle:"Próximos jogos e recentes",noMatches:"Não há jogos neste período.",standingsTitle:"Tabela da liga",noStandings:"Classificação indisponível.",played:"Jogos",won:"Vitórias",drawn:"Empates",lost:"Derrotas",points:"Pontos",error:"Não foi possível carregar os dados.",finished:"Terminado",scheduled:"Agendado",savedTasks:"Tarefas guardadas",noSavedTasks:"Ainda não há tarefas guardadas.",taskDue:"Prazo",noDueDate:"Sem prazo",taskDone:"Concluída",taskOpen:"Por concluir",delete:"Eliminar",activityHistory:"Histórico de atividade",clearHistory:"Limpar histórico",confirmDeleteTask:"Eliminar esta tarefa?",confirmDeleteActivity:"Remover este registo do histórico?",confirmClearHistory:"Limpar todo o histórico?"},
  nl:{competition:"Competitie",matches:"Wedstrijden · komende 7 dagen",standings:"Stand",choose:"Kies een competitie.",loading:"Voetbalgegevens laden…",matchesTitle:"Komende en recente wedstrijden",noMatches:"Geen wedstrijden in deze periode.",standingsTitle:"Competitiestand",noStandings:"Stand niet beschikbaar.",played:"Gespeeld",won:"Gewonnen",drawn:"Gelijk",lost:"Verloren",points:"Punten",error:"Voetbalgegevens konden niet worden geladen.",finished:"Afgelopen",scheduled:"Gepland",savedTasks:"Opgeslagen taken",noSavedTasks:"Nog geen taken opgeslagen.",taskDue:"Deadline",noDueDate:"Geen deadline",taskDone:"Voltooid",taskOpen:"Niet voltooid",delete:"Verwijderen",activityHistory:"Activiteitengeschiedenis",clearHistory:"Geschiedenis wissen",confirmDeleteTask:"Deze taak verwijderen?",confirmDeleteActivity:"Deze activiteit verwijderen?",confirmClearHistory:"De volledige geschiedenis wissen?"},
  pl:{competition:"Rozgrywki",matches:"Mecze · następne 7 dni",standings:"Tabela",choose:"Wybierz rozgrywki.",loading:"Ładowanie danych…",matchesTitle:"Nadchodzące i ostatnie mecze",noMatches:"Brak meczów w tym okresie.",standingsTitle:"Tabela ligi",noStandings:"Tabela jest niedostępna.",played:"Mecze",won:"Wygrane",drawn:"Remisy",lost:"Porażki",points:"Punkty",error:"Nie udało się załadować danych.",finished:"Zakończony",scheduled:"Zaplanowany",savedTasks:"Zapisane zadania",noSavedTasks:"Brak zapisanych zadań.",taskDue:"Termin",noDueDate:"Brak terminu",taskDone:"Ukończone",taskOpen:"Nieukończone",delete:"Usuń",activityHistory:"Historia aktywności",clearHistory:"Wyczyść historię",confirmDeleteTask:"Usunąć to zadanie?",confirmDeleteActivity:"Usunąć ten wpis z historii?",confirmClearHistory:"Wyczyścić całą historię?"},
  ro:{competition:"Competiție",matches:"Meciuri · următoarele 7 zile",standings:"Clasament",choose:"Alege o competiție.",loading:"Se încarcă datele…",matchesTitle:"Meciuri viitoare și recente",noMatches:"Nu există meciuri în această perioadă.",standingsTitle:"Clasamentul ligii",noStandings:"Clasamentul nu este disponibil.",played:"Jucate",won:"Victorii",drawn:"Egaluri",lost:"Înfrângeri",points:"Puncte",error:"Datele nu au putut fi încărcate.",finished:"Încheiat",scheduled:"Programat",savedTasks:"Sarcini salvate",noSavedTasks:"Nu există încă sarcini salvate.",taskDue:"Termen",noDueDate:"Fără termen",taskDone:"Finalizată",taskOpen:"Neîncheiată",delete:"Șterge",activityHistory:"Istoricul activității",clearHistory:"Șterge istoricul",confirmDeleteTask:"Ștergi această sarcină?",confirmDeleteActivity:"Elimini această înregistrare din istoric?",confirmClearHistory:"Ștergi tot istoricul?"},
  tr:{competition:"Turnuva",matches:"Maçlar · sonraki 7 gün",standings:"Puan durumu",choose:"Bir turnuva seç.",loading:"Futbol verileri yükleniyor…",matchesTitle:"Yaklaşan ve son maçlar",noMatches:"Bu dönem için maç bulunamadı.",standingsTitle:"Lig tablosu",noStandings:"Puan durumu mevcut değil.",played:"Oynanan",won:"Galibiyet",drawn:"Beraberlik",lost:"Mağlubiyet",points:"Puan",error:"Futbol verileri yüklenemedi.",finished:"Tamamlandı",scheduled:"Planlandı",savedTasks:"Kaydedilen görevler",noSavedTasks:"Henüz kaydedilmiş görev yok.",taskDue:"Son tarih",noDueDate:"Son tarih yok",taskDone:"Tamamlandı",taskOpen:"Tamamlanmadı",delete:"Sil",activityHistory:"Etkinlik geçmişi",clearHistory:"Geçmişi temizle",confirmDeleteTask:"Bu görev silinsin mi?",confirmDeleteActivity:"Bu etkinlik kaydı kaldırılsın mı?",confirmClearHistory:"Tüm geçmiş temizlensin mi?"},
  el:{competition:"Διοργάνωση",matches:"Αγώνες · επόμενες 7 ημέρες",standings:"Βαθμολογία",choose:"Επίλεξε διοργάνωση.",loading:"Φόρτωση δεδομένων…",matchesTitle:"Προσεχείς και πρόσφατοι αγώνες",noMatches:"Δεν βρέθηκαν αγώνες για αυτή την περίοδο.",standingsTitle:"Βαθμολογία πρωταθλήματος",noStandings:"Η βαθμολογία δεν είναι διαθέσιμη.",played:"Αγώνες",won:"Νίκες",drawn:"Ισοπαλίες",lost:"Ήττες",points:"Βαθμοί",error:"Δεν ήταν δυνατή η φόρτωση των δεδομένων.",finished:"Ολοκληρώθηκε",scheduled:"Προγραμματισμένος",savedTasks:"Αποθηκευμένες εργασίες",noSavedTasks:"Δεν υπάρχουν ακόμη αποθηκευμένες εργασίες.",taskDue:"Προθεσμία",noDueDate:"Χωρίς προθεσμία",taskDone:"Ολοκληρώθηκε",taskOpen:"Δεν ολοκληρώθηκε",delete:"Διαγραφή",activityHistory:"Ιστορικό δραστηριότητας",clearHistory:"Εκκαθάριση ιστορικού",confirmDeleteTask:"Να διαγραφεί αυτή η εργασία;",confirmDeleteActivity:"Να αφαιρεθεί αυτή η εγγραφή από το ιστορικό;",confirmClearHistory:"Να διαγραφεί όλο το ιστορικό;"},
  zh:{competition:"赛事",matches:"比赛 · 未来7天",standings:"积分榜",choose:"请选择一项赛事。",loading:"正在加载足球数据…",matchesTitle:"即将进行和近期比赛",noMatches:"此时间段没有比赛。",standingsTitle:"联赛积分榜",noStandings:"暂无积分榜。",played:"已赛",won:"胜",drawn:"平",lost:"负",points:"积分",error:"无法加载足球数据。",finished:"已结束",scheduled:"已安排",savedTasks:"已保存的任务",noSavedTasks:"尚无已保存的任务。",taskDue:"截止日期",noDueDate:"没有截止日期",taskDone:"已完成",taskOpen:"未完成",delete:"删除",activityHistory:"活动记录",clearHistory:"清除记录",confirmDeleteTask:"删除此任务？",confirmDeleteActivity:"从记录中删除此项？",confirmClearHistory:"清除全部活动记录？"}
};
function sportText(key){return (sportUiText[language] || sportUiText.en)[key] || sportUiText.en[key] || key;}
function sportDate(offsetDays=0){
  const d=new Date(); d.setDate(d.getDate()+offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function sportNode(tag, text, cls){
  const el=document.createElement(tag); if(cls)el.className=cls; if(text!==undefined)el.textContent=text; return el;
}
async function sportFetch(path){
  const response=await fetch(`${SPORT_API_BASE}${path}`,{headers:{Accept:"application/json"}});
  const payload=await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(payload.message || payload.error || `HTTP ${response.status}`);
  return payload;
}
function renderSportMatches(payload){
  const root=$("sportResults"); root.replaceChildren();
  const heading=sportNode("h3",sportText("matchesTitle")); root.append(heading);
  const matches=payload.matches || [];
  if(!matches.length){root.append(sportNode("p",sportText("noMatches")));return;}
  matches.forEach(match=>{
    const card=sportNode("article",undefined,"sport-match");
    const date=new Date(match.utcDate);
    const dateLabel=Number.isNaN(date.getTime())?"":date.toLocaleString(language==="bg"?"bg-BG":undefined,{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
    card.append(sportNode("small",`${dateLabel} · ${match.status==="FINISHED"?sportText("finished"):match.status==="SCHEDULED"?sportText("scheduled"):match.status}`,"sport-match-meta"));
    const score=match.score?.fullTime;
    const scoreText=score && score.home!==null && score.away!==null ? `${score.home} : ${score.away}` : "— : —";
    const line=sportNode("div",undefined,"sport-match-line");
    line.append(sportNode("strong",match.homeTeam?.name || "Home"),sportNode("b",scoreText,"sport-score"),sportNode("strong",match.awayTeam?.name || "Away"));
    card.append(line); root.append(card);
  });
}
function renderSportStandings(payload){
  const root=$("sportResults"); root.replaceChildren();
  root.append(sportNode("h3",sportText("standingsTitle")));
  const tableData=payload.standings?.find(x=>x.type==="TOTAL")?.table || payload.standings?.[0]?.table || [];
  if(!tableData.length){root.append(sportNode("p",sportText("noStandings")));return;}
  const wrap=sportNode("div",undefined,"sport-table-wrap"), table=sportNode("table",undefined,"sport-table");
  const thead=sportNode("thead"), hr=sportNode("tr");
  ["#","Team",sportText("played"),sportText("won"),sportText("drawn"),sportText("lost"),sportText("points")].forEach(t=>hr.append(sportNode("th",t)));
  thead.append(hr); table.append(thead);
  const tbody=sportNode("tbody");
  tableData.forEach(row=>{
    const tr=sportNode("tr");
    [row.position,row.team?.name,row.playedGames,row.won,row.draw,row.lost,row.points].forEach((v,i)=>tr.append(sportNode("td",String(v ?? "—"),i===1?"sport-team-name":"")));
    tbody.append(tr);
  });
  table.append(tbody);wrap.append(table);root.append(wrap);
}
async function loadSportMatches(){
  const status=$("sportStatus"), code=$("sportCompetition")?.value || "PL";
  status.textContent=sportText("loading");
  try{
    const data=await sportFetch(`/api/matches?competition=${encodeURIComponent(code)}&dateFrom=${sportDate(-3)}&dateTo=${sportDate(7)}`);
    renderSportMatches(data); status.textContent=`${data.resultSet?.count ?? (data.matches||[]).length} · ${sportText("matchesTitle")}`;
  }catch(err){status.textContent=sportText("error");$("sportResults").textContent=err.message || sportText("error");console.warn("POSSIMIND SPORT matches:",err);}
}
async function loadSportStandings(){
  const status=$("sportStatus"), code=$("sportCompetition")?.value || "PL";
  status.textContent=sportText("loading");
  try{
    const data=await sportFetch(`/api/standings?competition=${encodeURIComponent(code)}`);
    renderSportStandings(data); status.textContent=sportText("standingsTitle");
  }catch(err){status.textContent=sportText("error");$("sportResults").textContent=err.message || sportText("error");console.warn("POSSIMIND SPORT standings:",err);}
}
$("sportLoadMatches")?.addEventListener("click",loadSportMatches);
$("sportLoadStandings")?.addEventListener("click",loadSportStandings);
$("sportCompetition")?.addEventListener("change",loadSportMatches);


function weatherCodeLabel(code) {
  const labels = {0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Depositing rime fog",51:"Light drizzle",53:"Drizzle",55:"Dense drizzle",61:"Slight rain",63:"Rain",65:"Heavy rain",71:"Slight snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Heavy showers",95:"Thunderstorm",96:"Thunderstorm with hail",99:"Thunderstorm with hail"};
  return labels[code] || "Weather conditions";
}
async function getWeatherForCoordinates(lat, lon, placeName) {
  const result = $("weatherResult");
  result.innerHTML = `<p>${serviceText("Зареждане на прогнозата…", "Loading forecast…")}</p>`;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Weather API: ${response.status}`);
    const data = await response.json();
    const c = data.current, d = data.daily;
    const days = d.time.map((day, i) => `<div class="forecast-day"><b>${new Date(day + "T12:00:00").toLocaleDateString(language === "bg" ? "bg-BG" : undefined,{weekday:"short"})}</b><strong>${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°</strong><small>${weatherCodeLabel(d.weather_code[i])}</small><small>${serviceText("Валежи", "Rain")}: ${d.precipitation_probability_max?.[i] ?? "—"}%</small></div>`).join("");
    result.innerHTML = `<div class="weather-current"><div><small>${placeName || serviceText("Избрано място", "Selected location")}</small><strong>${Math.round(c.temperature_2m)}°C</strong><span>${weatherCodeLabel(c.weather_code)}</span></div><div class="weather-facts"><span>${serviceText("Усеща се", "Feels like")}: ${Math.round(c.apparent_temperature)}°C</span><span>${serviceText("Влажност", "Humidity")}: ${c.relative_humidity_2m}%</span><span>${serviceText("Вятър", "Wind")}: ${Math.round(c.wind_speed_10m)} km/h</span></div></div><div class="forecast-grid">${days}</div>`;
  } catch (error) {
    result.textContent = serviceText("Времето не може да бъде заредено. Опитай отново след малко.", "Weather data could not be loaded. Please try again.");
    console.warn("Weather API error", error);
  }
}
async function searchWeatherCity(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${language}&format=json`);
  if (!response.ok) throw new Error("City search failed");
  const data = await response.json();
  if (!data.results?.length) throw new Error(serviceText("Градът не е намерен.", "City not found."));
  const place = data.results[0];
  await getWeatherForCoordinates(place.latitude, place.longitude, [place.name, place.country].filter(Boolean).join(", "));
}
$("weatherForm")?.addEventListener("submit", async e => {
  e.preventDefault(); const city = $("weatherCity").value.trim(); if (!city) return;
  try { await searchWeatherCity(city); } catch (err) { $("weatherResult").textContent = err.message; }
});
$("weatherLocate")?.addEventListener("click", () => {
  if (!navigator.geolocation) { $("weatherResult").textContent = serviceText("Браузърът не поддържа местоположение.", "Geolocation is not supported by this browser."); return; }
  $("weatherResult").textContent = serviceText("Определяне на местоположението…", "Getting your location…");
  navigator.geolocation.getCurrentPosition(pos => getWeatherForCoordinates(pos.coords.latitude, pos.coords.longitude, serviceText("Моето местоположение", "My location")), () => { $("weatherResult").textContent = serviceText("Няма разрешение за местоположение. Потърси град.", "Location permission unavailable. Search for a city instead."); }, {timeout:10000});
});
function initChargeMap(lat, lon) {
  if (!window.L) { $("chargeStatus").textContent = serviceText("Картата не се зареди. Провери интернет връзката.", "Map library did not load. Check your connection."); return false; }
  if (!chargeMapInstance) {
    chargeMapInstance = L.map("chargeMap").setView([lat, lon], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(chargeMapInstance);
    chargeMapMarkers = L.layerGroup().addTo(chargeMapInstance);
  } else { chargeMapInstance.setView([lat, lon], 13); chargeMapMarkers.clearLayers(); }
  lastChargeCenter = [lat, lon];
  setTimeout(() => chargeMapInstance.invalidateSize(), 100);
  return true;
}
async function findChargeStations(lat, lon) {
  const statusEl = $("chargeStatus"), list = $("chargeList");
  if (!initChargeMap(lat, lon)) return;
  statusEl.textContent = serviceText("Търсене на зарядни станции наблизо…", "Searching for nearby charging stations…");
  list.textContent = "";
  try {
    const query = `[out:json][timeout:25];(node[amenity=charging_station](around:7000,${lat},${lon});way[amenity=charging_station](around:7000,${lat},${lon});relation[amenity=charging_station](around:7000,${lat},${lon}););out center tags;`;
    const response = await fetch("https://overpass-api.de/api/interpreter", { method:"POST", headers:{"Content-Type":"text/plain;charset=UTF-8"}, body:query });
    if (!response.ok) throw new Error(`Overpass API: ${response.status}`);
    const data = await response.json();
    const stations = (data.elements || []).map(el => ({ id:el.id, lat:el.lat ?? el.center?.lat, lon:el.lon ?? el.center?.lon, tags:el.tags || {} })).filter(x => Number.isFinite(x.lat) && Number.isFinite(x.lon));
    if (chargeMapMarkers) chargeMapMarkers.clearLayers();
    if (!stations.length) { statusEl.textContent = serviceText("Не са намерени станции в радиус 7 км.", "No stations found within 7 km."); list.innerHTML = `<p>${serviceText("Опитай на друго място.", "Try another location.")}</p>`; return; }
    stations.forEach(st => {
      const name = st.tags.name || st.tags.operator || serviceText("Зарядна станция", "Charging station");
      const connector = [st.tags.socket, st.tags["socket:type2"], st.tags["socket:ccs"], st.tags["socket:chademo"]].filter(Boolean).join(", ") || serviceText("Няма данни за конектора", "Connector details unavailable");
      L.marker([st.lat, st.lon]).bindPopup(`<strong>${String(name).replace(/[<>]/g,"")}</strong><br>${String(connector).replace(/[<>]/g,"")}`).addTo(chargeMapMarkers);
    });
    list.innerHTML = `<div class="station-list">${stations.slice(0,20).map(st => { const name = st.tags.name || st.tags.operator || serviceText("Зарядна станция", "Charging station"); const operator = st.tags.operator || ""; const sockets = Object.keys(st.tags).filter(k=>k.startsWith("socket:")).map(k=>`${k.replace("socket:","")}: ${st.tags[k]}`).join(" · "); return `<div class="station-item"><b>${String(name).replace(/[<>]/g,"")}</b><small>${String(operator).replace(/[<>]/g,"")}${sockets ? " · "+String(sockets).replace(/[<>]/g,"") : ""}</small><a target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${st.lat}&mlon=${st.lon}#map=18/${st.lat}/${st.lon}">${serviceText("Отвори картата", "Open map")}</a></div>`; }).join("")}</div>`;
    statusEl.textContent = serviceText(`Намерени станции: ${stations.length}.`, `Stations found: ${stations.length}.`);
  } catch (error) {
    statusEl.textContent = serviceText("Картата е заредена, но данните временно не са достъпни.", "Map loaded, but station data is temporarily unavailable.");
    list.textContent = serviceText("Опитай отново след малко.", "Please try again shortly."); console.warn("Charging stations API error", error);
  }
}
$("chargeLocate")?.addEventListener("click", () => {
  if (!navigator.geolocation) { $("chargeStatus").textContent = serviceText("Браузърът не поддържа местоположение.", "Geolocation is not supported."); return; }
  $("chargeStatus").textContent = serviceText("Определяне на местоположението…", "Getting your location…");
  navigator.geolocation.getCurrentPosition(pos => findChargeStations(pos.coords.latitude, pos.coords.longitude), () => { $("chargeStatus").textContent = serviceText("Разреши местоположението или опитай отново.", "Allow location access and try again."); }, {enableHighAccuracy:true,timeout:12000});
});
let cryptoCache = [];
async function loadCryptoMarket(query = "") {
  const rows = $("cryptoRows"), statusEl = $("cryptoStatus");
  rows.innerHTML = `<tr><td colspan="5">${serviceText("Зареждане…", "Loading…")}</td></tr>`;
  statusEl.textContent = serviceText("Извличане на пазарни данни…", "Fetching market data…");
  try {
    if (!cryptoCache.length) {
      const response = await fetch("https://api.coinpaprika.com/v1/tickers?quotes=USD");
      if (!response.ok) throw new Error(`Crypto API: ${response.status}`);
      cryptoCache = await response.json();
    }
    const items = query ? cryptoCache.filter(c => `${c.name} ${c.symbol} ${c.id}`.toLowerCase().includes(query.toLowerCase())).slice(0,30) : cryptoCache.slice(0,15);
    if (!items.length) { rows.innerHTML = `<tr><td colspan="5">${serviceText("Няма намерени резултати.", "No results found.")}</td></tr>`; statusEl.textContent = ""; return; }
    rows.innerHTML = items.map((coin,i) => { const q=coin.quotes?.USD||{}; const change=Number(q.percent_change_24h); const sign=change>0?"+":""; return `<tr><td>${coin.rank || i+1}</td><td><b>${String(coin.name).replace(/[<>]/g,"")}</b><small>${String(coin.symbol).replace(/[<>]/g,"")}</small></td><td>$${Number(q.price).toLocaleString("en-US",{maximumFractionDigits:8})}</td><td class="${change>=0?"positive":"negative"}">${sign}${Number.isFinite(change)?change.toFixed(2):"—"}%</td><td>$${Number(q.market_cap||0).toLocaleString("en-US",{notation:"compact",maximumFractionDigits:2})}</td></tr>`; }).join("");
    statusEl.textContent = serviceText(`Показани: ${items.length}. Данните може да са забавени.`, `Showing ${items.length}. Data may be delayed.`);
  } catch (error) {
    rows.innerHTML = `<tr><td colspan="5">${serviceText("Пазарните данни не са достъпни в момента.", "Market data is currently unavailable.")}</td></tr>`;
    statusEl.textContent = serviceText("Публичният API може да има ограничения или временен проблем.", "The public API may be rate-limited or temporarily unavailable."); console.warn("Crypto API error", error);
  }
}
$("cryptoForm")?.addEventListener("submit", e => { e.preventDefault(); if (!cryptoCache.length) { loadCryptoMarket($("cryptoSearch").value.trim()); return; } loadCryptoMarket($("cryptoSearch").value.trim()); });
$("cryptoReset")?.addEventListener("click", () => { $("cryptoSearch").value=""; loadCryptoMarket(); });

let dailyTasksLoaded = false;
let dailyCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let dailyCalendarSelected = null;
let dailyTasksCache = [];
const dailyCalendarLocale = () => ({bg:"bg-BG",de:"de-DE",fr:"fr-FR",es:"es-ES",it:"it-IT",pt:"pt-PT",nl:"nl-NL",pl:"pl-PL",ro:"ro-RO",tr:"tr-TR",el:"el-GR",zh:"zh-CN"}[language] || "en-US");
function renderDailyCalendar(tasks=dailyTasksCache){
  const grid=$("dailyCalendarGrid"), weekdays=$("dailyCalendarWeekdays"), title=$("dailyCalendarMonth");
  if(!grid||!weekdays||!title)return;
  const locale=dailyCalendarLocale(), y=dailyCalendarMonth.getFullYear(), m=dailyCalendarMonth.getMonth();
  title.textContent=dailyCalendarMonth.toLocaleDateString(locale,{month:"long",year:"numeric"});
  weekdays.replaceChildren(); grid.replaceChildren();
  const weekdayNames=Array.from({length:7},(_,i)=>new Date(2024,0,1+i).toLocaleDateString(locale,{weekday:"short"}));
  weekdayNames.forEach(day=>{const el=document.createElement("span");el.textContent=day;weekdays.append(el);});
  const firstDay=(new Date(y,m,1).getDay()+6)%7, daysInMonth=new Date(y,m+1,0).getDate();
  const taskDates=new Set((tasks||[]).filter(t=>t.due_at).map(t=>new Date(t.due_at).toISOString().slice(0,10)));
  const today=new Date().toISOString().slice(0,10);
  for(let i=0;i<firstDay;i++){const blank=document.createElement("span");blank.className="daily-calendar-day is-empty";grid.append(blank);}
  for(let day=1;day<=daysInMonth;day++){
    const date=`${y}-${String(m+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    const cell=document.createElement("button");cell.type="button";cell.className="daily-calendar-day";
    if(date===today)cell.classList.add("is-today");
    if(taskDates.has(date))cell.classList.add("has-tasks");
    if(date===dailyCalendarSelected)cell.classList.add("is-selected");
    cell.textContent=String(day);
    const count=(tasks||[]).filter(t=>t.due_at&&new Date(t.due_at).toISOString().slice(0,10)===date).length;
    if(count){const small=document.createElement("small");small.textContent=String(count);cell.append(small);}
    cell.setAttribute("aria-label",new Date(y,m,day).toLocaleDateString(locale,{dateStyle:"full"})+(count?`, ${count} tasks`:""));
    cell.addEventListener("click",()=>{dailyCalendarSelected=date;const due=$("dailyTaskDue");if(due)due.value=date;renderDailyCalendar();});
    grid.append(cell);
  }
  $("dailyCalendarNote").textContent=serviceText("Датите в календара се зареждат от задачите в личния ти Supabase акаунт. Избери ден, за да зададеш срок.", "Calendar dates are loaded from tasks in your private Supabase account. Select a day to set the task due date.");
}
const dailyCalendarToggle=$("dailyCalendarToggle"), dailyCalendarPanel=$("dailyCalendarPanel");
if(dailyCalendarToggle && dailyCalendarPanel){
  dailyCalendarToggle.addEventListener("click",()=>{
    const opening=dailyCalendarPanel.hidden;
    dailyCalendarPanel.hidden=!opening;
    dailyCalendarToggle.setAttribute("aria-expanded",String(opening));
    dailyCalendarToggle.textContent=serviceText("Скрий календара","Hide calendar");
    if(!opening) dailyCalendarToggle.textContent=serviceText("Покажи календара","Show calendar");
  });
}
$("dailyCalendarPrev")?.addEventListener("click",()=>{dailyCalendarMonth=new Date(dailyCalendarMonth.getFullYear(),dailyCalendarMonth.getMonth()-1,1);renderDailyCalendar();});
$("dailyCalendarNext")?.addEventListener("click",()=>{dailyCalendarMonth=new Date(dailyCalendarMonth.getFullYear(),dailyCalendarMonth.getMonth()+1,1);renderDailyCalendar();});

async function ensureDailyCategory(userId) {
  const { data: existing, error: findError } = await supabaseClient.from("categories")
    .select("id").eq("user_id", userId).eq("name", "DAILY & WORK").limit(1).maybeSingle();
  if (findError) throw findError;
  if (existing?.id) return existing.id;
  const { data, error } = await supabaseClient.from("categories")
    .insert({ user_id: userId, name: "DAILY & WORK", icon: "◷", sort_order: 2 })
    .select("id").single();
  if (error) throw error;
  return data.id;
}
function applyDailyWorkLanguage(){
  const bg=language==="bg";
  const set=(id,bgText,enText)=>{const el=$(id);if(el)el.textContent=bg?bgText:enText;};
  const attr=(id,name,bgText,enText)=>{const el=$(id);if(el)el.setAttribute(name,bg?bgText:enText);};
  attr("dailyTaskTitle","placeholder","Какво трябва да се свърши?","What needs to be done?");
  attr("dailyTaskTitle","aria-label","Заглавие на задачата","Task title");
  attr("dailyTaskDescription","placeholder","Подробности (незадължително)","Details (optional)");
  attr("dailyTaskDescription","aria-label","Task details","Task details");
  set("dailyTaskDueLabel","Краен срок","Due date");
  set("dailyTaskSubmit","Добави задача","Add task");
}
function renderDailyTasks(tasks) {
  applyDailyWorkLanguage();
  dailyTasksCache = Array.isArray(tasks) ? tasks : [];
  renderDailyCalendar(dailyTasksCache);
  const list = $("dailyTaskList");
  if (!list) return;
  list.replaceChildren();
  if (!tasks?.length) {
    const empty = document.createElement("p");
    empty.textContent = serviceText("Нямаш добавени задачи.", "No tasks yet. Add your first task above.");
    list.append(empty);
    return;
  }
  tasks.forEach(task => {
    const item = document.createElement("article");
    item.className = "daily-task-item" + (task.status === "done" ? " is-done" : "");
    const check = document.createElement("input");
    check.type = "checkbox"; check.checked = task.status === "done";
    check.setAttribute("aria-label", serviceText("Отбележи задачата като изпълнена", "Mark task as complete"));
    check.addEventListener("change", () => updateDailyTask(task.id, check.checked));
    const copy = document.createElement("div"); copy.className = "daily-task-copy";
    const title = document.createElement("strong"); title.textContent = task.title;
    copy.append(title);
    if (task.description) { const desc = document.createElement("p"); desc.textContent = task.description; copy.append(desc); }
    if (task.due_at) { const due = document.createElement("small"); due.textContent = serviceText("Срок: ", "Due: ") + new Date(task.due_at).toLocaleDateString(dailyCalendarLocale()); copy.append(due); }
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "daily-task-delete"; remove.textContent = serviceText("Изтрий", "Delete");
    remove.addEventListener("click", () => deleteDailyTask(task.id));
    item.append(check, copy, remove); list.append(item);
  });
}
async function loadDailyTasks() {
  if (!supabaseClient) return;
  const list = $("dailyTaskList"), statusEl = $("dailyStatus");
  if (list) list.textContent = serviceText("Зареждане на задачите…", "Loading tasks…");
  try {
    const { data, error } = await supabaseClient.from("tasks")
      .select("id,title,description,status,due_at,created_at").order("created_at", { ascending: false }).limit(100);
    if (error) throw error;
    renderDailyTasks(data || []); dailyTasksLoaded = true;
    renderDailyGlance();
    if ($("dailyGlanceDetails") && !$("dailyGlanceDetails").hidden) renderDailyGlanceDetails();
    if (statusEl) statusEl.textContent = serviceText("Задачите се пазят в твоя личен акаунт.", "Your tasks are saved to your personal account.");
  } catch (error) {
    dailyTasksLoaded = false; renderDailyGlance();
    if (list) list.textContent = serviceText("Задачите не могат да се заредят. Провери таблицата tasks и RLS настройките.", "Tasks could not be loaded. Check the tasks table and its RLS policies.");
    if (statusEl) statusEl.textContent = error.message || "Task service unavailable.";
    console.warn("Daily tasks unavailable:", error);
  }
}
async function addDailyTask(event) {
  event.preventDefault();
  const title = $("dailyTaskTitle").value.trim();
  if (!title || !supabaseClient) return;
  const submit = $("dailyTaskForm").querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) throw userError || new Error("Please sign in again.");
    const category_id = await ensureDailyCategory(user.id);
    const dueValue = $("dailyTaskDue").value;
    const payload = { user_id: user.id, category_id, title, description: $("dailyTaskDescription").value.trim(), status: "open", ...(dueValue ? { due_at: new Date(dueValue + "T12:00:00").toISOString() } : {}) };
    const { error } = await supabaseClient.from("tasks").insert(payload);
    if (error) throw error;
    $("dailyTaskForm").reset(); $("dailyTaskDescription").value = "";
    await loadDailyTasks();
  } catch (error) {
    $("dailyStatus").textContent = error.message || serviceText("Задачата не беше запазена.", "Task could not be saved.");
  } finally { submit.disabled = false; }
}
async function updateDailyTask(id, done) {
  try {
    const { error } = await supabaseClient.from("tasks").update({ status: done ? "done" : "open" }).eq("id", id);
    if (error) throw error;
    await loadDailyTasks();
    if ($("dailyGlanceDetails") && !$("dailyGlanceDetails").hidden) renderDailyGlanceDetails();
  } catch (error) { $("dailyStatus").textContent = error.message || serviceText("Задачата не беше обновена.","Task could not be updated."); await loadDailyTasks(); }
}
async function deleteDailyTask(id) {
  if (!confirm(serviceText("Да изтрия ли тази задача?", "Delete this task?"))) return;
  try {
    const { error } = await supabaseClient.from("tasks").delete().eq("id", id);
    if (error) throw error;
    await loadDailyTasks();
  } catch (error) { $("dailyStatus").textContent = error.message || serviceText("Задачата не беше изтрита.","Task could not be deleted."); }
}
$("dailyTaskForm")?.addEventListener("submit", addDailyTask);

// LIFE private document vault. Bucket and owner-only Storage policies are provisioned separately.
const LIFE_BUCKET = "possimind-life";
const LIFE_MAX_FILE_SIZE = 15 * 1024 * 1024;
const LIFE_ALLOWED_EXTENSIONS = new Set(["pdf","png","jpg","jpeg","webp","doc","docx","xls","xlsx","txt"]);
function lifeMessage(bg,en){ const el=$("lifeStatus"); if(el) el.textContent=serviceText(bg,en); }
function lifeSafeName(name){ return String(name||"document").normalize("NFKC").replace(/[^a-zA-Z0-9._-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,100)||"document"; }
async function loadLifeDocuments(){
  if(!supabaseClient) return;
  const list=$("lifeDocumentList"); if(list) list.textContent=serviceText("Зареждане на документите…","Loading documents…");
  try{
    const {data:{user},error:userError}=await supabaseClient.auth.getUser(); if(userError||!user) throw userError||new Error("Please sign in again.");
    const {data,error}=await supabaseClient.storage.from(LIFE_BUCKET).list(user.id,{limit:100,sortBy:{column:"created_at",order:"desc"}});
    if(error) throw error;
    if(!list) return; list.replaceChildren();
    const files=(data||[]).filter(f=>f.name&&!f.name.endsWith("/"));
    if(!files.length){list.textContent=serviceText("Все още нямаш качени документи.","No documents uploaded yet.");return;}
    for(const file of files){
      const item=document.createElement("article"); item.className="life-document-item";
      const copy=document.createElement("div"); copy.className="life-document-copy";
      const title=document.createElement("strong"); title.textContent=file.name;
      const meta=document.createElement("small"); meta.textContent=file.created_at?new Date(file.created_at).toLocaleString():serviceText("Личен документ","Personal document");
      copy.append(title,meta);
      const actions=document.createElement("div"); actions.className="life-document-actions";
      const open=document.createElement("button"); open.type="button"; open.className="profile-toggle"; open.textContent=serviceText("Отвори","Open");
      open.addEventListener("click",async()=>{try{const {data:link,error:linkError}=await supabaseClient.storage.from(LIFE_BUCKET).createSignedUrl(`${user.id}/${file.name}`,60);if(linkError)throw linkError;window.open(link.signedUrl,"_blank","noopener,noreferrer");}catch(err){lifeMessage("Файлът не може да се отвори: "+err.message,"Could not open file: "+err.message);}});
      const remove=document.createElement("button"); remove.type="button"; remove.className="profile-toggle"; remove.textContent=serviceText("Изтрий","Delete");
      remove.addEventListener("click",async()=>{if(!confirm(serviceText("Да изтрия ли документа? Това действие е необратимо.","Delete this document? This cannot be undone.")))return;remove.disabled=true;try{const {error:removeError}=await supabaseClient.storage.from(LIFE_BUCKET).remove([`${user.id}/${file.name}`]);if(removeError)throw removeError;await loadLifeDocuments();}catch(err){lifeMessage("Изтриването не успя: "+err.message,"Delete failed: "+err.message);remove.disabled=false;}});
      actions.append(open,remove);item.append(copy,actions);list.append(item);
    }
    lifeMessage("Документите са заредени от личното ти хранилище.","Documents loaded from your private vault.");
  }catch(err){
    if(list) list.textContent=serviceText("Хранилището още не е настроено или нямаш достъп.","The document vault is not configured yet or access is denied.");
    lifeMessage("Настрой bucket-а "+LIFE_BUCKET+" и owner-only Storage RLS политиките. Подробности: "+err.message,"Set up bucket "+LIFE_BUCKET+" and owner-only Storage RLS policies. Details: "+err.message);
  }
}
async function uploadLifeDocument(event){
  event.preventDefault(); if(!supabaseClient)return;
  const input=$("lifeFile"),file=input?.files?.[0],button=$("lifeUploadButton"); if(!file)return;
  const ext=(file.name.split(".").pop()||"").toLowerCase();
  if(!LIFE_ALLOWED_EXTENSIONS.has(ext)){lifeMessage("Този файлов формат не е разрешен.","This file type is not allowed.");return;}
  if(file.size>LIFE_MAX_FILE_SIZE){lifeMessage("Максималният размер е 15 MB.","Maximum file size is 15 MB.");return;}
  button.disabled=true; lifeMessage("Качване на документа…","Uploading document…");
  try{
    const {data:{user},error:userError}=await supabaseClient.auth.getUser();if(userError||!user)throw userError||new Error("Please sign in again.");
    const safeName=lifeSafeName(file.name); const path=`${user.id}/${crypto.randomUUID()}-${safeName}`;
    const {error}=await supabaseClient.storage.from(LIFE_BUCKET).upload(path,file,{cacheControl:"3600",contentType:file.type||"application/octet-stream",upsert:false});if(error)throw error;
    input.value="";lifeMessage("Документът е качен успешно.","Document uploaded successfully.");await loadLifeDocuments();
  }catch(err){lifeMessage("Качването не успя: "+err.message,"Upload failed: "+err.message);}
  finally{button.disabled=false;}
}
$("lifeUploadForm")?.addEventListener("submit",uploadLifeDocument);
$("lifeRefresh")?.addEventListener("click",loadLifeDocuments);

// POSSIMIND AI Assistant: private, persistent conversations.
const POSSI_API_BASE = "https://possimind-api.kokoaleksiev.workers.dev";
let possiConversationId = null;
let possiConversationMessages = [];
let possiConversationBusy = false;

function renderPossiChat() {
  const panel = $("aiModule");
  if (!panel || $("possiChatForm")?.dataset.ready === "true") return;
  const form = $("possiChatForm");
  if (!form) return;
  form.dataset.ready = "true";
  form.addEventListener("submit", sendPossiMessage);
  $("possiNewChat")?.addEventListener("click", createPossiConversation);
  loadPossiConversations();
}

function addPossiChatMessage(who, message, role = "") {
  const log = $("possiChatLog");
  if (!log) return null;
  log.querySelector(".possi-empty")?.remove();
  const item = document.createElement("article");
  item.className = "possi-message " + (who === "Possi" ? "possi-message-ai" : "possi-message-user");
  if (role) item.dataset.role = role;
  const heading = document.createElement("strong");
  heading.textContent = who;
  const body = document.createElement("p");
  body.style.whiteSpace = "pre-wrap";
  body.textContent = message;
  item.append(heading, body);
  log.append(item);
  log.scrollTop = log.scrollHeight;
  return item;
}

function resetPossiChatView() {
  const log = $("possiChatLog");
  if (log) log.innerHTML = '<div class="possi-empty"><img src="possimind-mark.svg" alt=""><strong>С какво мога да помогна?</strong><span>Напиши въпрос, за да започнем разговор.</span></div>';
  possiConversationMessages = [];
}

async function loadPossiConversations() {
  const list = $("possiConversationList");
  if (!list || !supabaseClient) return;
  list.textContent = "Зареждане…";
  const { data, error } = await supabaseClient.from("possi_conversations")
    .select("id,title,updated_at").order("updated_at", { ascending: false }).limit(20);
  if (error) {
    list.textContent = "Историята ще бъде достъпна след активиране на хранилището.";
    console.warn("Possi conversation list:", error);
    return;
  }
  list.replaceChildren();
  if (!data?.length) {
    const empty = document.createElement("span");
    empty.textContent = "Все още няма разговори";
    list.append(empty);
    return;
  }
  for (const conversation of data) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "possi-conversation-chip" + (conversation.id === possiConversationId ? " active" : "");
    button.textContent = conversation.title || "Нов разговор";
    button.title = button.textContent;
    button.addEventListener("click", () => openPossiConversation(conversation.id));
    list.append(button);
  }
}

async function createPossiConversation() {
  if (!supabaseClient || possiConversationBusy) return;
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError || !user) return;
  const { data, error } = await supabaseClient.from("possi_conversations")
    .insert({ user_id: user.id, title: "Нов разговор" }).select("id").single();
  if (error) {
    addPossiChatMessage("Possi", "Не успях да създам нов разговор. Провери дали хранилището за чат е активирано.");
    console.error("Possi conversation create:", error);
    return;
  }
  possiConversationId = data.id;
  resetPossiChatView();
  $("aiModule")?.querySelector(".possi-welcome")?.removeAttribute("hidden");
  await loadPossiConversations();
  $("possiChatInput")?.focus();
}

async function ensurePossiConversation(firstMessage) {
  if (possiConversationId) return possiConversationId;
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError || !user) throw authError || new Error("Влез отново в акаунта си.");
  const title = firstMessage.trim().replace(/\s+/g, " ").slice(0, 52) || "Нов разговор";
  const { data, error } = await supabaseClient.from("possi_conversations")
    .insert({ user_id: user.id, title }).select("id").single();
  if (error) throw error;
  possiConversationId = data.id;
  return data.id;
}

async function openPossiConversation(id) {
  if (!supabaseClient || possiConversationBusy) return;
  const { data: conversation, error: conversationError } = await supabaseClient
    .from("possi_conversations").select("id").eq("id", id).single();
  if (conversationError || !conversation) return;
  const { data, error } = await supabaseClient.from("possi_messages")
    .select("role,content,created_at").eq("conversation_id", id).order("created_at", { ascending: true }).limit(200);
  if (error) {
    console.error("Possi messages load:", error);
    return;
  }
  possiConversationId = id;
  resetPossiChatView();
  $("aiModule")?.querySelector(".possi-welcome")?.toggleAttribute("hidden", (data || []).length > 0);
  possiConversationMessages = (data || []).map(row => ({ role: row.role, content: row.content }));
  for (const row of data || []) {
    addPossiChatMessage(row.role === "assistant" ? "Possi" : (language === "bg" ? "Ти" : "You"), row.content, row.role);
  }
  await loadPossiConversations();
}

async function savePossiMessage(role, content) {
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError || !user) throw authError || new Error("Няма активна сесия.");
  const { error } = await supabaseClient.from("possi_messages")
    .insert({ conversation_id: possiConversationId, user_id: user.id, role, content });
  if (error) throw error;
  await supabaseClient.from("possi_conversations")
    .update({ updated_at: new Date().toISOString() }).eq("id", possiConversationId);
}

async function sendPossiMessage(event) {
  event.preventDefault();
  const form = $("possiChatForm");
  const input = $("possiChatInput");
  const button = form?.querySelector('button[type="submit"]');
  const message = input?.value.trim();
  if (!message || !supabaseClient || !button || possiConversationBusy) return;
  possiConversationBusy = true;
  let waiting = null;
  button.disabled = true;
  input.disabled = true;
  try {
    await ensurePossiConversation(message);
    $("aiModule")?.querySelector(".possi-welcome")?.setAttribute("hidden", "");
    await savePossiMessage("user", message);
    possiConversationMessages.push({ role: "user", content: message });
    addPossiChatMessage(language === "bg" ? "Ти" : "You", message, "user");
    input.value = "";
    waiting = addPossiChatMessage("Possi", "Possi подготвя отговор…", "assistant");
    const response = await fetch(`${POSSI_API_BASE}/api/assistant`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${(await supabaseClient.auth.getSession()).data.session?.access_token || ""}` },
      body: JSON.stringify({ message, messages: possiConversationMessages.slice(-20) })
    });
    let data;
    try { data = await response.json(); } catch { data = {}; }
    if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
    waiting?.remove();
    const reply = data.reply || "Няма текст в отговора.";
    await savePossiMessage("assistant", reply);
    possiConversationMessages.push({ role: "assistant", content: reply });
    addPossiChatMessage("Possi", reply, "assistant");
    await loadPossiConversations();
  } catch (error) {
    waiting?.remove();
    addPossiChatMessage("Possi", "Грешка: " + (error?.message || "Заявката не успя."));
    console.error("Possi chat error:", error);
  } finally {
    possiConversationBusy = false;
    button.disabled = false;
    input.disabled = false;
    input.focus();
  }
}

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
      else showPublicSite(false);
    });
    $("avatarFile")?.addEventListener("change", async e => {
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
    const profileModal = $("profileModal");
    const closeProfileModal = () => { if (profileModal) profileModal.hidden = true; };
    $("profileEditToggle")?.addEventListener("click", () => {
      if (profileModal) profileModal.hidden = false;
      $("profileModalClose")?.focus();
    });
    $("profileModalClose")?.addEventListener("click", closeProfileModal);
    profileModal?.addEventListener("click", e => { if (e.target?.matches("[data-profile-modal-close]")) closeProfileModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && profileModal && !profileModal.hidden) closeProfileModal(); });
    $("profileForm")?.addEventListener("submit", async e => {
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
        if (profileModal) profileModal.hidden = true;
        $("profileEditToggle").textContent = localeText[language].edit;
      } catch (err) {
        $("profileMessage").textContent = err.message || "Could not save profile.";
      } finally { $("profileSave").disabled = false; }
    });
    // Category handlers are registered globally so navigation does not depend on Supabase initialization.
    loadPublicPremiumConfig();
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
  if (recoveryRequestMode) {
    if (!email) {
      status(language === "en" ? "Enter your email address." : "Въведи имейл адреса си.", true);
      $("authEmail").focus();
      return;
    }
    submit.disabled = true;
    status(language === "en" ? "Sending reset link..." : "Изпращане на линк...");
    try {
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/` });
      if (error) throw error;
      status(language === "en" ? "If an account exists for this address, a password reset link has been sent. Check your inbox and Spam." : "Ако има регистриран акаунт с този адрес, изпратихме линк за смяна на паролата. Провери входящата поща и Спам.", false, true);
    } catch (err) {
      status(err.message || (language === "en" ? "Could not send reset email." : "Линкът не можа да бъде изпратен."), true);
    } finally {
      submit.disabled = false;
    }
    return;
  }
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
const showPasswordToggle = $("showPassword");
if (showPasswordToggle) {
  showPasswordToggle.addEventListener("change", () => {
    authForm?.querySelectorAll('input[type="password"], input[data-password-visible="true"]').forEach(input => {
      input.type = showPasswordToggle.checked ? "text" : "password";
      input.dataset.passwordVisible = showPasswordToggle.checked ? "true" : "false";
    });
  });
}
if (authForm) authForm.addEventListener("submit", handleAuthSubmit);
const authSubmitButton = $("authSubmit");
if (authSubmitButton) {
  authSubmitButton.type = "button";
  authSubmitButton.addEventListener("click", () => {
    if (authForm && typeof authForm.reportValidity === "function" && !authForm.reportValidity()) return;
    handleAuthSubmit();
  });
}

$("forgotPassword").addEventListener("click", openRecoveryRequestMode);
$("recoveryBack").addEventListener("click", () => openAuth("login"));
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



async function loadPublicPremiumConfig() {
  try {
    const response = await fetch(`${POSSIMIND_API_BASE}/api/premium/config`);
    if (!response.ok) return;
    const data = await response.json();
    const classMap = {travel:"travel",daily:"daily",ai:"ai",finance:"finance",weather:"weather",sport:"sport",life:"life",charge:"charge"};
    (data.categories || []).forEach(category => {
      const card = document.querySelector(`.premium-category-card.${classMap[category.category_key] || "unknown"}`);
      if (!card) return;
      const lines = card.querySelectorAll(".premium-feature-lines p");
      if (lines[0]) lines[0].textContent = "FREE  " + category.free_features;
      if (lines[1]) lines[1].textContent = (category.premium_enabled ? "PREMIUM  " : "PREMIUM · UNAVAILABLE  ") + category.premium_features;
      card.dataset.premiumEnabled = String(category.premium_enabled);
      card.classList.toggle("premium-disabled", !category.premium_enabled);
    });
  } catch (error) {
    console.warn("Could not load published Premium descriptions", error);
  }
}

async function adminApi(path, options = {}) {
  const { data: { session } = {} } = await supabaseClient.auth.getSession();
  if (!session?.access_token) throw new Error("Моля, влез отново.");
  const response = await fetch(`${POSSIMIND_API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${session.access_token}`, ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Admin request failed");
  return data;
}

let adminOverviewCache = null;
async function loadAdminManagement() {
  const panel = $("adminManagementPanel");
  const notificationPanel = $("adminNotificationsPanel");
  if (!panel) return;
  try {
    const data = await adminApi("/api/admin/overview");
    adminOverviewCache = data;
    panel.hidden = false;
    if (notificationPanel) notificationPanel.hidden = false;
    renderAdminUsers(data.users || []);
    renderAdminPremiumCategories(data.categories || []);
    refreshSubscriptionStatus();
  } catch (error) {
    panel.hidden = true;
    if (notificationPanel) notificationPanel.hidden = true;
    if (error.message && !/Administrator access required/i.test(error.message)) console.warn("Admin panel unavailable:", error.message);
  }
}

function renderAdminUsers(users) {
  const list = $("adminUsersList");
  if (!list) return;
  const query = ($("adminUserSearch")?.value || "").trim().toLowerCase();
  const filtered = users.filter(user => !query || user.email.toLowerCase().includes(query)).slice(0, 100);
  list.replaceChildren();
  if (!filtered.length) { const p=document.createElement("p");p.textContent="Няма намерени потребители.";list.append(p);return; }
  filtered.forEach(user => {
    const item=document.createElement("div");item.className="admin-user-row";
    const copy=document.createElement("div");const email=document.createElement("strong");email.textContent=user.email||"Без имейл";
    const meta=document.createElement("small");meta.textContent="Регистрация: "+(user.created_at?new Date(user.created_at).toLocaleDateString():"—");
    copy.append(email,meta);item.append(copy);list.append(item);
  });
}

function renderAdminPremiumCategories(categories) {
  const root=$("adminPremiumCategories");if(!root)return;root.replaceChildren();
  categories.forEach(category=>{
    const card=document.createElement("section");card.className="admin-category-row";card.dataset.key=category.category_key;
    const heading=document.createElement("div");heading.className="admin-category-heading";
    const title=document.createElement("strong");title.textContent=category.category_name;
    const enabledLabel=document.createElement("label");enabledLabel.className="admin-enabled-label";
    const enabled=document.createElement("input");enabled.type="checkbox";enabled.className="admin-category-enabled";enabled.checked=category.premium_enabled;
    enabledLabel.append(enabled,document.createTextNode(" Premium включен"));
    heading.append(title,enabledLabel);
    const freeLabel=document.createElement("label");freeLabel.textContent="FREE функции";
    const free=document.createElement("textarea");free.className="admin-category-free";free.rows=2;free.maxLength=1000;free.value=category.free_features;
    const premiumLabel=document.createElement("label");premiumLabel.textContent="PREMIUM функции";
    const premium=document.createElement("textarea");premium.className="admin-category-premium";premium.rows=2;premium.maxLength=1000;premium.value=category.premium_features;
    card.append(heading,freeLabel,free,premiumLabel,premium);root.append(card);
  });
}

$("adminUserSearch")?.addEventListener("input",()=>renderAdminUsers(adminOverviewCache?.users||[]));
$("adminReloadConfig")?.addEventListener("click",loadAdminManagement);
$("adminSavePremiumConfig")?.addEventListener("click",async()=>{
  const status=$("adminPremiumConfigStatus"),button=$("adminSavePremiumConfig");button.disabled=true;
  try{
    const categories=[...document.querySelectorAll(".admin-category-row")].map(card=>({
      category_key:card.dataset.key,category_name:card.querySelector("strong").textContent,
      premium_enabled:card.querySelector(".admin-category-enabled").checked,
      free_features:card.querySelector(".admin-category-free").value,
      premium_features:card.querySelector(".admin-category-premium").value
    }));
    await adminApi("/api/admin/premium-config",{method:"PUT",body:JSON.stringify({categories})});
    if(status)status.textContent="Настройките са запазени успешно.";
  }catch(error){if(status)status.textContent=error.message;}
  finally{button.disabled=false;}
});
$("adminTestPremiumForm")?.addEventListener("submit",async event=>{
  event.preventDefault();const status=$("adminTestPremiumStatus"),button=event.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
  try{
    const result=await adminApi("/api/admin/test-premium",{method:"POST",body:JSON.stringify({
      email:$("adminTestEmail").value.trim(),days:Number($("adminTestDays").value),note:$("adminTestNote").value,active:true
    })});
    if(status)status.textContent="Тестов Premium е активиран за "+result.email+" за "+result.days+" дни.";
    await loadAdminManagement();
  }catch(error){if(status)status.textContent=error.message;}
  finally{button.disabled=false;}
});
$("adminTestRevoke")?.addEventListener("click",async()=>{
  const status=$("adminTestPremiumStatus");
  try{
    await adminApi("/api/admin/test-premium",{method:"POST",body:JSON.stringify({
      email:$("adminTestEmail").value.trim(),days:30,note:"Test access revoked",active:false
    })});
    if(status)status.textContent="Тестовият Premium достъп е спрян.";
    await loadAdminManagement();
  }catch(error){if(status)status.textContent=error.message;}
});

async function refreshSubscriptionStatus() {
  if (!supabaseClient) return;
  try {
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) return;
    const [{ data, error }, testStatus] = await Promise.all([
      supabaseClient.from("subscriptions").select("plan,status,current_period_end,created_at")
        .eq("user_id", user.id).eq("status", "ACTIVE").order("created_at", { ascending: false }).limit(1),
      (async()=>{try{const {data:{session}}=await supabaseClient.auth.getSession();if(!session?.access_token)return {testPremium:false};const response=await fetch(`${POSSIMIND_API_BASE}/api/premium/status`,{headers:{Authorization:`Bearer ${session.access_token}`}});return response.ok?await response.json():{testPremium:false};}catch{return {testPremium:false};}})()
    ]);
    if (error) throw error;
    const active = Array.isArray(data) && data.length > 0 ? data[0] : null;
    const isTestPremium = Boolean(testStatus.testPremium);
    const isPremium = Boolean(active) || isTestPremium;
    const status = document.getElementById("profilePlanStatus");
    const description = document.getElementById("profilePlanDescription");
    if (status) status.textContent = isTestPremium ? "TEST PREMIUM" : (isPremium ? "PREMIUM PLAN" : "FREE PLAN");
    if (description) {
      description.textContent = isTestPremium
        ? `Test Premium access is active until ${new Date(testStatus.testExpiresAt).toLocaleDateString()}.`
        : (active
          ? `Your ${active.plan} Premium subscription is active${active.current_period_end ? ` until ${new Date(active.current_period_end).toLocaleDateString()}` : ""}.`
          : "You are currently using the free plan.");
    }
  } catch (error) {
    console.error("Could not load subscription status", error);
  }
}

async function startPayPalCheckout(plan, button) {
  const status = document.getElementById("paypalCheckoutStatus");
  const say = message => { if (status) status.textContent = message; };
  if (!supabaseClient) { say("Account service is not ready. Please try again."); return; }
  const originalText = button?.textContent || "Subscribe";
  if (button) { button.disabled = true; button.textContent = "Connecting to PayPal…"; }
  say("");
  try {
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (error || !session?.access_token) {
      say(language === "bg" ? "Влез в акаунта си, преди да избереш Premium." : "Please sign in before choosing Premium.");
      openAuth("login");
      return;
    }
    const response = await fetch(`${POSSIMIND_API_BASE}/api/paypal/create-subscription`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${session.access_token}`
      },
      body: JSON.stringify({ plan })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.approveUrl) throw new Error(result.error || "Could not start PayPal checkout");
    window.location.assign(result.approveUrl);
  } catch (error) {
    console.error("PayPal checkout error", error);
    say(error.message || "PayPal is temporarily unavailable. Please try again.");
  } finally {
    if (button) { button.disabled = false; button.textContent = originalText; }
  }
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-paypal-plan]");
  if (!button) return;
  startPayPalCheckout(button.dataset.paypalPlan, button);
});

window.addEventListener("load", () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get("paypal") === "success") {
    const status = document.getElementById("paypalCheckoutStatus");
    if (status) status.textContent = "PayPal approval received. Premium will appear after the server verifies the subscription.";
    if (supabaseClient) refreshSubscriptionStatus();
    history.replaceState({}, document.title, window.location.pathname + window.location.hash);
  } else if (params.get("paypal") === "cancel") {
    const status = document.getElementById("paypalCheckoutStatus");
    if (status) status.textContent = "PayPal checkout was cancelled. No Premium access was activated.";
    history.replaceState({}, document.title, window.location.pathname + window.location.hash);
  }
});

setLanguage(language);
document.querySelectorAll(".dash-category").forEach(button => button.addEventListener("click", () => openServiceModule(button.dataset.category)));
initSupabase();
