(()=>{
// Additional sections; edit contact endpoint here when a verified service is configured.

const tri=(f,e,a)=>[f,e,a];
const tr=(f,e,a)=>L(tri(f,e,a));
const section=(id,title,body)=>`<section id="${id}" class="alt"><div class="w rv"><span class="k">${title}</span><h2>${title}</h2><div class="extra-grid">${body}</div></div></section>`;
const entry=(label,date,title,desc,link,logo,extra='')=>`<article class="entry org-entry" data-org="${e(label)}"><div class="entry-top">${logo?`<img class="org-logo" src="${logo}" alt="${e(label)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'org-placeholder',textContent:this.alt}))">`:`<div class="org-placeholder" aria-hidden="true">${e(label)}</div>`}<div><span class="k">${date}</span><h3>${title}</h3><p class="m">${desc}</p></div></div>${link?btn(link,tr('Site officiel ↗','Official website ↗','الموقع الرسمي ↗')):''}${extra}</article>`;
function education(){return section('education',tr('Parcours académique','Education','المسار الأكاديمي'),entry('ENSAM','2024 — '+tr('Présent','Present','الآن'),'ENSAM Casablanca',tr('Cycle ingénieur — Management des Systèmes Électriques Intelligents (MSEI) · Option Systèmes Industriels Connectés (SIC)','Engineering degree — Intelligent Electrical Systems Management (MSEI) · Connected Industrial Systems (SIC)','سلك المهندسين — تدبير الأنظمة الكهربائية الذكية، تخصص الأنظمة الصناعية المتصلة'),'https://www.ensam-casa.ma/filieres/details?id=22','assets/education/ensam.webp')+entry('FSO','2022 — 2024','DEUG',tr('Faculté des Sciences d’Oujda · Université Mohammed Premier · Mention Bien','Faculty of Sciences, Oujda · Mohammed First University · Mention Bien','كلية العلوم بوجدة · جامعة محمد الأول · ميزة حسن'),'http://fso.ump.ma/','assets/education/fso.png'))}
function experience(){return section('experience',tr('Parcours professionnel','Experience','الخبرة المهنية'),entry('CCPS',tr('15 juin – 15 sept. 2026','15 June – 15 Sept. 2026','15 يونيو – 15 شتنبر 2026'),'CCPS Lab',tr('Stage PFA — Déploiement et benchmark d’un assistant IA local sur Raspberry Pi 5.','Engineering internship — Deployment and benchmarking of a local AI assistant on Raspberry Pi 5.','تدريب هندسي — نشر وتقييم مساعد ذكاء اصطناعي محلي على Raspberry Pi 5.'),'','assets/experience/ccps/logo.webp',`<div class="row">${btn('project.html?id=ccps',tr('Voir le projet','View project','عرض المشروع'))}</div><video class="exp-video" controls preload="none" playsinline src="https://sadasc.com/videos/Lccps_presentation.mp4" aria-label="CCPS presentation"></video><a class="m" href="https://sadasc.com/videos/Lccps_presentation.mp4">${tr('Vidéo de présentation du laboratoire','Lab presentation video','فيديو تقديم المختبر')}</a>`)+entry('OCP',tr('Juil. – août 2025','July – Aug. 2025','يوليوز – غشت 2025'),'OCP Group',tr('Stage d’observation — Étude et planification de la déviation d’une ligne HT 60 kV double terne sur 650 m ; analyse du tracé, contraintes techniques, sécurité, exigences HSE et suivi terrain.','Observation internship — Study and planning of a 650 m double-circuit 60 kV high-voltage line diversion; route analysis, technical constraints, safety, HSE and field monitoring.','تدريب ملاحظة — دراسة وتخطيط تحويل خط جهد عال 60 كيلوفولت مزدوج على 650 متراً، وتحليل المسار والقيود التقنية والسلامة ومتطلبات HSE والمتابعة الميدانية.'),'https://www.ocpgroup.ma/','https://upload.wikimedia.org/wikipedia/commons/d/d9/Ocp-group.png'))}
function expertise() {
  const complementary = [
    [tri("Développement et intégration", "Development and integration", "التطوير والتكامل"), ["Python", "C", "C++", "FastAPI", "Git", "GitHub"]],
    [tri("Simulation et prototypage", "Simulation and prototyping", "المحاكاة والنمذجة الأولية"), ["MATLAB", "Simulink", "Proteus", "Unity", "Vuforia"]]
  ];
  return `<section id="expertise" class="technical-section">
    <div class="w rv">
      <h2>${tr("Expertises techniques", "Technical expertise", "الخبرات التقنية")}</h2>
      ${expertSlider()}
      <h3 class="subhead complementary-title">${tr("Outils complémentaires", "Complementary tools", "أدوات إضافية")}</h3>
      <div class="complementary-grid">${complementary.map(([name,values]) =>
        `<article class="entry complementary-card"><h3>${e(L(name))}</h3>${chips(values)}</article>`
      ).join("")}</div>
    </div>
  </section>`;
}
function certificates(){let c=[['CCPS WORKSHOP',
tr(
    'Workshop CCPS — Membre du comité d’organisation',
    'CCPS Workshop — Organizing Committee Member',
    'ورشة CCPS — عضو اللجنة المنظمة'
),
'19/12/2026',
tr(
    'CCPS Lab · ENSAM Casablanca · Ingénierie assistée par l’IA, systèmes connectés et matériaux avancés pour l’énergie durable.',
    'CCPS Lab · ENSAM Casablanca · AI-Driven Engineering, Connected Systems and Advanced Materials for Sustainable Energy.',
    'مختبر CCPS · المدرسة الوطنية العليا للفنون والمهن بالدار البيضاء · الهندسة المدعومة بالذكاء الاصطناعي والأنظمة المتصلة والمواد المتقدمة للطاقة المستدامة.'
),
'ai-driven-engineering-2026.jpg'],['KHDEM 3LA RASSEK',
tr(
    'KHDEM 3LA RASSEK — Certificat de participation',
    'KHDEM 3LA RASSEK — Participation certificate',
    'خدم على راسك — شهادة مشاركة'
),
'28/11/2026',
tr(
    'Hope Wahda Morocco · Employabilité et développement professionnel',
    'Hope Wahda Morocco · Employability and professional development',
    'Hope Wahda Morocco · قابلية التشغيل والتطوير المهني'
),
'khdem-3la-rassek.webp'],['SECOURISME',
tr(
    'Journée de secourisme — Certificat de participation',
    'First Aid Day — Participation certificate',
    'يوم الإسعافات الأولية — شهادة مشاركة'
),
'23/11/2026',
tr(
    'Club Sawaid Al Amal · ENSAM Casablanca · Formation animée par des formateurs certifiés du Croissant-Rouge Marocain',
    'Sawaid Al Amal Club · ENSAM Casablanca · Training led by Moroccan Red Crescent-certified instructors',
    'نادي سواعد الأمل · المدرسة الوطنية العليا للفنون والمهن بالدار البيضاء · تأطير من طرف مكونين معتمدين من الهلال الأحمر المغربي'
),
'secourisme.webp'],['SNEE',tr('Statut National Étudiant Entrepreneur','National Student Entrepreneur Status','الصفة الوطنية للطالب المقاول'),'23/06/2026','Université Hassan II · 2025–2026','snee.webp'],['SALEEM',tr('Compétences entrepreneuriales','Entrepreneurial skills','المهارات المقاولاتية'),'23/06/2026','Université Hassan II · SALEEM','saleem.webp'],['MATLAB','MATLAB Onramp','27/06/2026','MathWorks · 100%','matlab.webp'],['AGIOS',tr('Certificat de participation — AGIOS V1','Participation certificate — AGIOS V1','شهادة مشاركة — AGIOS V1'),'24/04/2025','Arts & Métiers Mechatronics','agios.webp']];return section('certificates',tr('Certifications & distinctions','Certificates & distinctions','الشهادات والتميّز'),c.map(([org,title,date,desc,file])=>`<article class="entry cert"><img class="zoomable" tabindex="0" role="button" src="assets/certificates/${file}" loading="lazy" alt="${e(title)}"><span class="k">${date}</span><h3>${title}</h3><p class="m">${desc}</p>${btn('assets/certificates/'+file,tr('Voir le certificat','View certificate','عرض الشهادة'))}</article>`).join(''))}
function languages(){return section('languages',tr('Langues','Languages','اللغات'),[['العربية',tr('Langue maternelle','Native','اللغة الأم')],['Français',tr('Courant','Fluent','طلاقة')],['English',tr('Compétence professionnelle','Professional Working Proficiency','كفاءة مهنية')]].map(([n,v])=>`<article class="entry"><h3>${n}</h3><p class="m">${v}</p></article>`).join(''))}
function contact(){return `<section id="contact" class="alt"><div class="w rv contact-simple"><span class="k">${U('contact')}</span><h2>${tr('Restons en contact','Let’s connect','لنبق على تواصل')}</h2><p class="m">${tr('Ouvert aux opportunités professionnelles et aux collaborations industrielles, scientifiques et technologiques.','Open to professional opportunities and industrial, scientific and technological collaborations.','منفتح على الفرص المهنية والتعاون الصناعي والعلمي والتكنولوجي.')}</p><p class="m">Casablanca, ${tr('Maroc','Morocco','المغرب')}</p><div class="contact-tiles">${[["✉",tr('E-mail professionnel','Professional email','البريد المهني'),'mailto:'+S.email],["in","LinkedIn",S.links.linkedin],[`<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>`,"GitHub",S.links.github],["↓",tr('Télécharger mon CV','Download my CV','تحميل السيرة الذاتية'),S.links.cv]].map(([icon,label,url])=>url?`<a class="entry" href="${e(url)}" ${url===S.links.cv?'download':'target="_blank" rel="noopener"'}><strong aria-hidden="true">${icon}</strong><span>${label}</span>${url.startsWith('mailto:')?`<small>${e(S.email)}</small>`:''}</a>`:'').join('')}</div></div></section>`}

const expertiseSlides=[["iot", ["IoT & IIoT", "IoT & IIoT", "إنترنت الأشياء الصناعي"], ["LoRaWAN", "MQTT", "Zigbee", "Node-RED"], ["Conception de chaînes IoT industrielles reliant capteurs, microcontrôleurs et passerelles. Les données sont transmises via LoRaWAN ou MQTT, puis exploitées dans des interfaces de supervision pour suivre les équipements à distance.", "Design of industrial IoT chains connecting sensors, microcontrollers and gateways. Data is transmitted using LoRaWAN or MQTT and displayed in monitoring interfaces for remote equipment supervision.", "تصميم منظومات إنترنت الأشياء الصناعية التي تربط المستشعرات والمتحكمات والبوابات. تُنقل البيانات عبر LoRaWAN أو MQTT وتُعرض في واجهات لمراقبة المعدات عن بعد."], ["SENSORS", "ESP32", "GATEWAY", "MQTT", "DASHBOARD"]], ["industry", ["Industrie 4.0", "Industry 4.0", "الصناعة 4.0"], ["MES", "ERP", "SCADA", "IIoT"], ["Digitalisation des processus de production grâce à l’intégration des automates, de la supervision SCADA et des systèmes MES et ERP. L’objectif est de relier les données du terrain au pilotage de la production et à la gestion des ressources.", "Digitalization of production processes through the integration of PLCs, SCADA supervision, MES and ERP systems. The goal is to connect shop-floor data with production management and resource planning.", "رقمنة عمليات الإنتاج عبر دمج المتحكمات الصناعية وأنظمة SCADA وMES وERP، لربط بيانات الميدان بإدارة الإنتاج وتخطيط الموارد."], ["FIELD", "PLC", "SCADA", "MES", "ERP"]], ["embedded", ["Systèmes embarqués", "Embedded systems", "الأنظمة المدمجة"], ["ESP32", "Raspberry Pi", "I2C", "SPI", "UART", "CAN"], ["Développement de solutions sur ESP32, Arduino et Raspberry Pi pour acquérir des signaux, traiter les données et commander des actionneurs. Les interfaces I²C, SPI, UART et CAN permettent de connecter les composants selon les besoins du système.", "Development of solutions on ESP32, Arduino and Raspberry Pi to acquire signals, process data and control actuators. I²C, SPI, UART and CAN interfaces connect components according to system requirements.", "تطوير حلول باستخدام ESP32 وArduino وRaspberry Pi لاكتساب الإشارات ومعالجة البيانات والتحكم في المشغلات، وربط المكونات عبر I²C وSPI وUART وCAN حسب متطلبات النظام."], ["SENSORS", "I²C / SPI", "MCU", "UART / CAN", "ACTUATORS"]], ["edge", ["Edge AI & TinyML", "Edge AI & TinyML", "الذكاء الاصطناعي الطرفي"], ["PyTorch", "TensorFlow Lite", "Ollama", "LLM"], ["Déploiement de modèles d’intelligence artificielle directement sur des équipements embarqués, sans dépendance systématique au cloud. L’optimisation tient compte de la mémoire, de la latence et des ressources de calcul, du TinyML aux LLM locaux.", "Deployment of AI models directly on embedded devices without relying systematically on the cloud. Optimization accounts for memory, latency and computing resources, from TinyML to local LLMs.", "نشر نماذج الذكاء الاصطناعي مباشرة على الأجهزة المدمجة دون الاعتماد الدائم على السحابة، مع مراعاة الذاكرة وزمن الاستجابة وموارد الحوسبة، من TinyML إلى النماذج اللغوية المحلية."], ["INPUT", "MODEL", "EDGE DEVICE", "INFERENCE", "OUTPUT"]], ["vision", ["Computer Vision", "Computer Vision", "الرؤية الحاسوبية"], ["OpenCV", "Anomaly Detection", "Heatmaps"], ["Analyse d’images pour l’inspection industrielle et le contrôle qualité assisté par IA. Les modèles de détection d’anomalies apprennent les caractéristiques des pièces saines et signalent les zones suspectes au moyen de cartes de chaleur, soumises à la validation humaine.", "Image analysis for industrial inspection and AI-assisted quality control. Anomaly detection models learn normal product features and highlight suspicious areas using heatmaps for human review.", "تحليل الصور للفحص الصناعي ومراقبة الجودة بمساعدة الذكاء الاصطناعي. تتعلم نماذج كشف الشذوذ خصائص القطع السليمة وتحدد المناطق المشبوهة بخرائط حرارية للمراجعة البشرية."], ["CAMERA", "IMAGE", "AI MODEL", "HEATMAP", "REVIEW"]], ["scada", ["SCADA & Supervision", "SCADA & Monitoring", "المراقبة والتحكم"], ["HMI", "SCADA", "Node-RED", "MQTT"], ["Conception d’interfaces de supervision pour visualiser les états des équipements, les mesures et les alarmes. Les tableaux de bord, historiques et tendances facilitent le suivi des procédés et l’aide à la décision.", "Design of monitoring interfaces displaying equipment states, measurements and alarms. Dashboards, historical data and trends support process monitoring and decision-making.", "تصميم واجهات مراقبة تعرض حالات المعدات والقياسات والإنذارات. تساعد لوحات المعلومات والسجلات والاتجاهات على متابعة العمليات واتخاذ القرارات."], ["PROCESS", "PLC", "NETWORK", "SCADA", "OPERATOR"]], ["automation", ["Automatisation industrielle", "Industrial automation", "الأتمتة الصناعية"], ["TIA Portal", "PLC", "Ladder", "GRAFCET"], ["Programmation de systèmes automatisés à partir du GRAFCET et du langage Ladder dans TIA Portal. Les automates traitent les signaux des capteurs et pilotent les actionneurs selon la logique séquentielle du procédé.", "Programming automated systems using GRAFCET and Ladder logic in TIA Portal. PLCs process sensor signals and control actuators according to the sequential logic of the process.", "برمجة الأنظمة الآلية باستخدام GRAFCET ولغة Ladder في TIA Portal. تعالج المتحكمات الصناعية إشارات المستشعرات وتتحكم في المشغلات وفق المنطق التسلسلي للعملية."], ["SENSORS", "INPUT", "PLC / LADDER", "OUTPUT", "ACTUATORS"]], ["maintenance", ["Maintenance prédictive", "Predictive maintenance", "الصيانة التنبؤية"], ["Machine Learning", "TinyML", "RUL"], ["Exploitation des données de température, de vibration et de fonctionnement pour identifier les signes de dégradation. Les méthodes de Machine Learning visent à détecter les anomalies et à estimer la durée de vie utile restante (RUL).", "Use of temperature, vibration and operating data to identify signs of degradation. Machine learning methods aim to detect anomalies and estimate remaining useful life (RUL).", "استغلال بيانات الحرارة والاهتزاز والتشغيل لتحديد مؤشرات التدهور. تهدف طرق التعلم الآلي إلى كشف الشذوذ وتقدير العمر التشغيلي المتبقي (RUL)."], ["MACHINE", "SENSORS", "FEATURES", "ML MODEL", "RUL / ALERT"]], ["arvr", ["AR & VR", "AR & VR", "الواقع المعزز والافتراضي"], ["Unity", "Vuforia", "3D"], ["Création d’expériences immersives avec Unity et Vuforia pour visualiser des équipements et leurs composants en 3D. La réalité augmentée et virtuelle peut faciliter la formation technique et la compréhension des opérations de maintenance.", "Creation of immersive experiences using Unity and Vuforia to visualize equipment and components in 3D. Augmented and virtual reality can support technical training and understanding of maintenance operations.", "إنشاء تجارب غامرة باستخدام Unity وVuforia لعرض المعدات ومكوناتها ثلاثية الأبعاد. يمكن للواقع المعزز والافتراضي دعم التدريب التقني وفهم عمليات الصيانة."], ["CAMERA", "TRACKING", "3D MODEL", "UNITY", "AR / VR"]]];
let expertIndex=0, expertTimer;function expertSlider(){return `<div class="expert-slider" id="expert-slider" tabindex="0" aria-label="${tr('Diaporama des expertises','Expertise slideshow','عرض الخبرات')}"><div id="expert-frame"></div><div class="expert-controls"><button class="b s" id="expert-prev" aria-label="${tr('Précédent','Previous','السابق')}">‹</button><div class="dots" id="expert-dots">${expertiseSlides.map((x,i)=>`<button data-slide="${i}" aria-label="${e(L(x[1]))}"></button>`).join('')}</div><button class="b s" id="expert-next" aria-label="${tr('Suivant','Next','التالي')}">›</button><button class="b s" id="expert-pause" aria-label="${tr('Pause ou lecture','Pause or play','إيقاف أو تشغيل')}">Ⅱ</button></div></div>`}
function bindExpert(){clearInterval(expertTimer);const el=document.getElementById('expert-slider');if(!el)return;let paused=true,hover=false,focus=false,x=0;const draw=()=>{const [slug,title,tech,desc]=expertiseSlides[expertIndex];document.getElementById('expert-frame').innerHTML=`<div class="expert-slide" data-domain="${slug}"><img src="assets/expertise/${slug}.webp" alt="${e(L(title))} — ${tr('Illustration générée par IA','AI-generated illustration','صورة مولدة بالذكاء الاصطناعي')}"><div class="expert-caption"><span class="k">${String(expertIndex+1).padStart(2,'0')} / 09</span><h3>${e(L(title))}</h3><p class="m">${e(L(desc))}</p>${chips(tech)}<small class="ai-caption">${tr("Illustration conceptuelle générée par IA","AI-generated conceptual illustration","صورة توضيحية مولدة بالذكاء الاصطناعي")}</small></div></div>`;el.querySelectorAll('[data-slide]').forEach((b,i)=>{b.classList.toggle('on',i===expertIndex);b.setAttribute('aria-current',i===expertIndex?'true':'false')})};const go=n=>{expertIndex=(n+expertiseSlides.length)%expertiseSlides.length;draw()};const restart=()=>{clearInterval(expertTimer);if(!paused&&!hover&&!focus&&!document.hidden)expertTimer=setInterval(()=>go(expertIndex+1),8000);const toggle=el.querySelector('#expert-pause');toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',paused?tr("Lancer le diaporama","Play slideshow","تشغيل العرض"):tr("Mettre en pause","Pause slideshow","إيقاف العرض مؤقتاً"))};el.querySelector('#expert-prev').onclick=()=>{go(expertIndex-1);restart()};el.querySelector('#expert-next').onclick=()=>{go(expertIndex+1);restart()};el.querySelector('#expert-pause').onclick=()=>{paused=!paused;restart()};el.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>{go(+b.dataset.slide);restart()});el.onmouseenter=()=>{hover=true;restart()};el.onmouseleave=()=>{hover=false;restart()};el.onfocusin=()=>{focus=true;restart()};el.onfocusout=ev=>{if(!el.contains(ev.relatedTarget)){focus=false;restart()}};el.onkeydown=ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();go(expertIndex+(ev.key==='ArrowRight'?1:-1));restart()}};el.addEventListener('touchstart',ev=>{x=ev.changedTouches[0].clientX},{passive:true});el.addEventListener('touchend',ev=>{const d=ev.changedTouches[0].clientX-x;if(Math.abs(d)>45){go(expertIndex+(d<0?1:-1));restart()}},{passive:true});document.onvisibilitychange=restart;draw();restart()}

const S=window.SITE,P=window.PROJECTS,page=document.body.dataset.page,app=document.getElementById("app");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let lang="fr",th="dark";try{lang=localStorage.getItem("lang")||"fr";th=localStorage.getItem("theme")||"dark"}catch(e){}
const L=p=>Array.isArray(p)?(p[lang==="ar"?2:lang==="en"?1:0]||p[0]||""):(p||"");
const UI={
home:["Accueil","Home"],projects:["Projets","Projects"],contact:["Contact","Contact"],
see:["Voir les projets","View projects"],cv:["Mon CV","My CV"],cvSoon:["CV bientôt disponible","CV coming soon"],
ints:["Domaines d'intérêt","Areas of interest"],all:["Tous les projets","All projects"],feat:["Réalisations","Work"],about:["Profil","Profile"],
skills:["Compétences techniques","Technical skills"],more:["Découvrir le projet →","Discover the project →"],back:["← Tous les projets","← All projects"],
sP:["Projets","Projects"],sD:["Terminés","Completed"],sC:["En cours","In progress"],
ctx:["Contexte et problématique","Context and problem"],detail:["Description détaillée","Detailed description"],goals:["Objectifs","Objectives"],featT:["Fonctionnalités","Features"],
arch:["Architecture technique","Technical architecture"],tech:["Technologies","Technologies"],steps:["Étapes de réalisation","Implementation steps"],
res:["Résultats","Results"],planned:["Mesures envisagées","Planned measurements"],noRes:["Aucun résultat mesuré publié pour l'instant.","No measured result published yet."],
gal:["Images","Images"],addImg:["Image à ajouter dans","Image to add in"],
platform:["Ouvrir la plateforme ↗","Open the platform ↗"],github:["Code sur GitHub ↗","Code on GitHub ↗"],demo:["Démonstration ↗","Demo ↗"],
prev:["← Précédent","← Previous"],next:["Suivant →","Next →"],nf:["Projet introuvable.","Project not found."],
done:["Terminé","Done"],progress:["En cours","In progress"],todo:["À faire","To do"],demoS:["Prototype en ligne","Live prototype"],tbc:["État à confirmer","Status to be confirmed"]
};
Object.keys(UI).forEach((k,i)=>UI[k].push(["الرئيسية", "المشاريع", "تواصل", "عرض المشاريع", "سيرتي الذاتية", "السيرة الذاتية قريباً", "مجالات الاهتمام", "جميع المشاريع", "الإنجازات", "الملف الشخصي", "المهارات التقنية", "اكتشف المشروع ←", "جميع المشاريع", "المشاريع", "مكتملة", "قيد التطوير", "السياق والإشكالية", "الوصف المفصل", "الأهداف", "الوظائف", "البنية التقنية", "التقنيات", "مراحل الإنجاز", "النتائج", "القياسات المخطط لها", "لا توجد نتائج منشورة بعد.", "الصور", "إضافة صورة إلى", "فتح المنصة ↗", "الشيفرة على GitHub ↗", "عرض توضيحي ↗", "السابق", "التالي", "المشروع غير موجود.", "مكتمل", "قيد التطوير", "مخطط", "نموذج على الإنترنت", "الحالة غير مؤكدة"][i]));
const U=k=>L(UI[k]);const stl=s=>U(s==="demo"?"demoS":s);
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const btn=(h,t,c="")=>h?`<a class="b ${c}" href="${e(h)}" target="${h.startsWith("http")?"_blank":"_self"}" rel="noopener">${t}</a>`:"";
const chips=a=>`<div class="chips">${a.map(x=>`<span class="chip">${e(Array.isArray(x)?L(x):x)}</span>`).join("")}</div>`;
const ART={
ccps:'<rect x="72" y="32" width="56" height="56" rx="8"/><rect class="fl" x="86" y="46" width="28" height="28" rx="4"/><path d="M84 32V18M100 32V18M116 32V18M84 88v14M100 88v14M116 88v14M72 46H58M72 60H58M72 74H58M128 46h14M128 60h14M128 74h14"/><circle class="pl" cx="100" cy="60" r="44"/>',
qualivision:'<rect x="48" y="22" width="104" height="76" rx="8"/><circle class="fl" cx="112" cy="58" r="16"/><circle class="pl" cx="112" cy="58" r="16"/><path d="M48 40h104M48 76h104" stroke-dasharray="4 5" opacity=".5"/>',
atlas:'<path d="M42 98h116M42 98V22"/><rect class="fl bar" x="56" y="58" width="16" height="40"/><rect class="fl bar" x="82" y="40" width="16" height="58"/><rect class="fl bar" x="108" y="68" width="16" height="30"/><rect class="fl bar" x="134" y="30" width="16" height="68"/>',
lorawan:'<path d="M100 98V52M88 98h24"/><circle class="fl" cx="100" cy="46" r="6"/><circle class="pl" cx="100" cy="46" r="18"/><circle class="pl d2" cx="100" cy="46" r="34"/><rect x="28" y="84" width="16" height="16" rx="3"/><rect x="156" y="84" width="16" height="16" rx="3"/><path d="M44 88L90 52M156 88L110 52" stroke-dasharray="3 4"/>',
radar:'<circle cx="100" cy="60" r="46"/><circle cx="100" cy="60" r="30"/><circle cx="100" cy="60" r="14"/><path d="M54 60h92M100 14v92" opacity=".5"/><path class="fl sweep" d="M100 60L146 60A46 46 0 0 0 132.5 27.5Z"/><circle class="fl pl" cx="124" cy="42" r="4"/>',
vrar:'<rect x="46" y="44" width="108" height="46" rx="16"/><circle cx="80" cy="67" r="11"/><circle cx="120" cy="67" r="11"/><path d="M46 67H34M154 67h12M92 90l8 8 8-8"/><path class="fl float" d="M100 10l16 9v18l-16 9-16-9V19z"/>',
def:'<path class="fl" d="M100 18l36 21v42l-36 21-36-21V39z"/><circle class="pl" cx="100" cy="60" r="30"/>'};
const vis=p=>`<div class="vis"><svg viewBox="0 0 200 120" fill="none" stroke="currentColor" aria-hidden="true">${ART[p.id]||ART.def}</svg>${p.cover?`<img src="${e(p.cover)}" alt="" loading="lazy" onerror="this.remove()">`:""}</div>`;
const card=p=>`<a class="card rv" href="project.html?id=${p.id}">${vis(p)}<div class="t"><span class="st ${p.status}">${stl(p.status)}</span><h3>${e(L(p.title))}</h3><p class="m">${e(L(p.tag))}</p>${chips((p.tech||[]).slice(0,4))}<span class="more">${U("more")}</span></div></a>`;
const head=()=>`<div id="bar"></div><header><div class="w"><a class="logo ak-brand" href="index.html" aria-label="AK Connected Engineering — ${U("home")}"><img src="assets/logo-ak.svg" alt="" width="42" height="42"><span class="ak-brand-text" dir="ltr"><strong>Connected</strong><small>Engineering</small></span></a><nav id="nav"><a href="index.html" class="${page==="home"?"on":""}">${U("home")}</a><a href="projects.html" class="${page!=="home"?"on":""}">${U("projects")}</a><a href="index.html#education">${tr("Parcours","Background","المسار")}</a><a href="index.html#expertise">${tr("Expertises","Expertise","الخبرات")}</a><a href="index.html#certificates">${tr("Certifications","Certificates","الشهادات")}</a><a href="index.html#contact">${U("contact")}</a></nav><button class="b s" id="th" aria-label="Theme">${th==="dark"?"☀":"☾"}</button><select class="b s language-select" id="lang" aria-label="Language"><option value="fr" ${lang==="fr"?"selected":""}>FR</option><option value="en" ${lang==="en"?"selected":""}>EN</option><option value="ar" ${lang==="ar"?"selected":""}>AR</option></select><button class="b s" id="burger" aria-label="Menu" aria-expanded="false">☰</button></div></header>`;
const foot=()=>`<footer><div class="w">© ${new Date().getFullYear()} ${S.name} · ENSAM Casablanca</div></footer><div id="lb"><img alt=""></div>`;
const social=()=>`<div class="row">${btn("mailto:"+S.email,S.email,"f")}${btn(S.links.linkedin,"LinkedIn")}${btn(S.links.github,"GitHub")}${S.links.cv?btn(S.links.cv,U("cv")):`<span class="b d">${U("cvSoon")}</span>`}</div>`;
const techs=()=>[...new Set([...P.flatMap(p=>p.tech||[]),...S.skills.flatMap(g=>g.i)])];

function specializations() {
  const cards = [
    [
      ["Automatisation et contrôle-commande", "Industrial automation and control", "الأتمتة والتحكم الصناعي"],
      "PLC, Ladder, GRAFCET, HMI",
      "M3 4h18v16H3z M6 7h12v5H6z M6 16h2m3 0h2m3 0h2"
    ],
    [
      ["Digitalisation industrielle", "Industrial digitalization", "الرقمنة الصناعية"],
      ["MES, ERP, SCADA, Industrie 4.0", "MES, ERP, SCADA, Industry 4.0", "MES, ERP, SCADA, Industry 4.0"],
      "M3 21V4h4v10l5-4v4l5-4v4h4v7z M7 17h1m4 0h1m4 0h1"
    ],
    [
      ["IoT industriel et réseaux de communication", "Industrial IoT and communication networks", "إنترنت الأشياء الصناعي وشبكات الاتصال"],
      "LoRaWAN, MQTT, Zigbee, CAN Bus",
      "M10 3h4v4h-4z M3 17h4v4H3z M17 17h4v4h-4z M12 7v5H5v5m7-5h7v5"
    ],
    [
      ["Systèmes embarqués et Edge Computing", "Embedded systems and Edge Computing", "الأنظمة المدمجة والحوسبة الطرفية"],
      "ESP32, Raspberry Pi, I²C, UART",
      "M6 6h12v12H6z M9 9h6v6H9z M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"
    ],
    [
      ["Intelligence artificielle appliquée à l’industrie", "Artificial intelligence for industry", "الذكاء الاصطناعي المطبق في الصناعة"],
      "Edge AI, Computer Vision, LLM, RAG, TinyML",
      "M12 5a3 3 0 0 0-5-2l-1 3a4 4 0 0 0-3 6 4 4 0 0 0 3 6 3 3 0 0 0 6 1V5zm0 0a3 3 0 0 1 5-2l1 3a4 4 0 0 1 3 6 4 4 0 0 1-3 6 3 3 0 0 1-6 1M6 6h3m6 0h3m-12 12h3m6 0h3"
    ],
    [
      ["Maintenance prédictive et optimisation des systèmes", "Predictive maintenance and system optimization", "الصيانة التنبؤية وتحسين الأنظمة"],
      ["Machine Learning, détection d’anomalies, benchmark", "Machine Learning, anomaly detection, benchmarking", "تعلم الآلة، كشف الشذوذ، تقييم الأداء"],
      "M3 21h18M5 17v-4m4 4V9m4 8v-6m4 6V5M4 10l5-5 4 2 7-5m-4 0h4v4"
    ]
  ];

  return `<section id="specializations">
    <div class="w rv">
      <span class="k">${U("about")}</span>
      <h2>${L(["Domaines de spécialisation", "Areas of specialization", "مجالات التخصص"])}</h2>
      <div class="specialization-grid">
        ${cards.map(([title, subtitle, icon]) => `
          <article class="specialization-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="${icon}"/>
            </svg>
            <h3>${e(L(title))}</h3>
            <p>${e(L(subtitle))}</p>
          </article>
        `).join("")}
      </div>
    </div>
  </section>`;
}

/* Engineering approach — distinguish methods from technology domains. */
const engineeringDomains = [
  tri("Automatisation industrielle", "Industrial automation", "الأتمتة الصناعية"),
  tri("Digitalisation industrielle", "Industrial digitalization", "الرقمنة الصناعية"),
  tri("IoT industriel & réseaux", "Industrial IoT & networks", "إنترنت الأشياء الصناعي والشبكات"),
  tri("Systèmes embarqués & Edge", "Embedded systems & Edge", "الأنظمة المدمجة والحوسبة الطرفية"),
  tri("Intelligence artificielle industrielle", "Industrial artificial intelligence", "الذكاء الاصطناعي الصناعي"),
  tri("Maintenance prédictive", "Predictive maintenance", "الصيانة التنبؤية")
];
const engineeringStages = [
  {
    title: tri("Analyse & cadrage du problème", "Analysis & problem definition", "التحليل وتحديد الإشكالية"),
    icon:"M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM7 10h6M10 7v6",
    desc:tri("Comprendre le besoin, identifier les contraintes techniques et définir des critères de réussite mesurables.", "Understand the need, identify technical constraints and define measurable success criteria.", "فهم الحاجة وتحديد القيود التقنية ومعايير النجاح القابلة للقياس."),
    example:tri("CCPS Lab : définir les besoins d’un assistant local et les contraintes de calcul du Raspberry Pi 5.", "CCPS Lab: define the requirements of a local assistant and the Raspberry Pi 5 computing constraints.", "مختبر CCPS: تحديد متطلبات المساعد المحلي وقيود الحوسبة على Raspberry Pi 5."),
    project:"ccps"
  },
  {
    title:tri("Conception de solutions", "Solution design", "تصميم الحلول"),
    icon:"M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
    desc:tri("Comparer les approches, choisir une architecture adaptée et justifier les choix matériels et logiciels.", "Compare approaches, choose a suitable architecture and justify hardware and software decisions.", "مقارنة المقاربات واختيار بنية مناسبة وتبرير الخيارات العتادية والبرمجية."),
    example:tri("Maintenance prédictive IIoT : architecture reliant capteurs, LoRaWAN, supervision et inférence locale.", "IIoT predictive maintenance: architecture connecting sensors, LoRaWAN, monitoring and local inference.", "الصيانة التنبؤية: بنية تجمع المستشعرات وLoRaWAN والمراقبة والاستدلال المحلي."),
    project:"lorawan"
  },
  {
    title:tri("Prototypage & intégration", "Prototyping & integration", "النمذجة الأولية والتكامل"),
    icon:"M8 6 2 12l6 6m8-12 6 6-6 6M14 3l-4 18",
    desc:tri("Construire un prototype fonctionnel, intégrer les composants et documenter les interfaces.", "Build a working prototype, integrate components and document interfaces.", "بناء نموذج أولي وظيفي ودمج المكونات وتوثيق الواجهات."),
    example:tri("QualiVision AI : contribution à l’interface opérateur et à la visualisation des anomalies.", "QualiVision AI: contribution to the operator interface and anomaly visualization.", "QualiVision AI: المساهمة في واجهة المشغل وعرض مناطق الشذوذ."),
    project:"qualivision"
  },
  {
    title:tri("Validation & évaluation", "Validation & evaluation", "التحقق والتقييم"),
    icon:"M3 3v18h18M7 15l4-4 3 2 6-7m-5 0h5v5",
    desc:tri("Définir un protocole de test, mesurer les performances, analyser les résultats et identifier les limites.", "Define a test protocol, measure performance, analyze results and identify limitations.", "تحديد بروتوكول الاختبار وقياس الأداء وتحليل النتائج وتحديد الحدود."),
    example:tri("QualiVision AI : comparaison de trois méthodes de détection sur cinq familles de produits.", "QualiVision AI: comparison of three detection methods across five product categories.", "QualiVision AI: مقارنة ثلاث طرق للكشف عبر خمس فئات من المنتجات."),
    project:"qualivision"
  },
  {
    title:tri("Optimisation & innovation", "Optimization & innovation", "التحسين والابتكار"),
    icon:"M9 18h6m-5 4h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7v1H8zM12 2V0",
    desc:tri("Identifier les leviers d’amélioration, arbitrer entre qualité, coût, ressources et performance, puis tester les améliorations.", "Identify opportunities for improvement, balance quality, cost, resources and performance, then test changes.", "تحديد فرص التحسين والموازنة بين الجودة والتكلفة والموارد والأداء ثم اختبار التحسينات."),
    example:tri("CCPS Lab : benchmark des modèles et configurations pour sélectionner un compromis adapté aux ressources disponibles.", "CCPS Lab: benchmarking models and configurations to select a suitable trade-off for available resources.", "مختبر CCPS: مقارنة النماذج والإعدادات لاختيار حل يناسب الموارد المتاحة."),
    project:"ccps"
  }
];

let methodIndex=0;
function methodContent(index) {
  const stage=engineeringStages[index], p=P.find(x=>x.id===stage.project);
  return `<h3>${e(L(stage.title))}</h3>
    <p class="m">${e(L(stage.desc))}</p>
    ${p?`<div class="method-example"><span class="method-example-label">${tr("Exemple dans mes projets","Example from my projects","مثال من مشاريعي")}</span><p>${e(L(stage.example))}</p><a class="method-link" href="project.html?id=${encodeURIComponent(p.id)}">${e(L(p.title))} <span aria-hidden="true">↗</span></a></div>`:""}`;
}
function engineeringMethod(){
  return `<section id="engineering" class="engineering-section"><div class="w rv">
    <h2>${tr("Ma démarche d’ingénierie","My engineering approach","منهجيتي الهندسية")}</h2>
    <div class="method-layout">
      <div class="method-steps" aria-label="${tr("Étapes de la démarche","Engineering stages","مراحل المنهجية")}">
      ${engineeringStages.map((s,i)=>`<button type="button" class="method-step${i===methodIndex?" is-active":""}" data-method="${i}" aria-pressed="${i===methodIndex}" aria-controls="method-content">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${s.icon}"/></svg>
        <span>${e(L(s.title))}</span><span class="method-arrow" aria-hidden="true">→</span>
      </button>`).join("")}
      </div>
      <div id="method-content" class="method-content" aria-live="polite">${methodContent(methodIndex)}</div>
    </div>
    <div class="method-cross"><span>${tr("Compétences transversales","Cross-functional skills","مهارات عرضانية")}</span>
      <div class="method-cross-tags">${[
        tri("Gestion de projet","Project management","إدارة المشاريع"),
        tri("Travail en équipe","Teamwork","العمل الجماعي"),
        tri("Communication technique","Technical communication","التواصل التقني"),
        tri("Veille technologique","Technology scouting","اليقظة التكنولوجية")
      ].map(x=>`<span class="chip">${e(L(x))}</span>`).join("")}</div>
    </div>
  </div></section>`;
}

function bindEngineeringMethod(){
  const panel=document.getElementById("method-content");
  if(!panel)return;
  const buttons=[...document.querySelectorAll("[data-method]")];
  const select=index=>{
    methodIndex=index;
    buttons.forEach((b,i)=>{
      b.classList.toggle("is-active",i===index);
      b.setAttribute("aria-pressed",String(i===index));
    });
    panel.innerHTML=methodContent(index);
  };
  buttons.forEach((b,i)=>{b.onclick=()=>select(i);});
}
let domainTimer;
function bindDomainRotation(){
  clearTimeout(domainTimer);
  const target=document.getElementById("domain-rotation"), toggle=document.getElementById("domain-toggle");
  if(!target||!toggle||reduce)return;
  const values=engineeringDomains.map(v=>Array.from(L(v)));
  let index=0, chars=values[0].length, deleting=false, paused=false;
  const setPlayState=()=>{
    toggle.textContent=paused?"▶":"Ⅱ";
    toggle.setAttribute("aria-pressed",String(paused));
    target.parentElement.classList.toggle("is-paused",paused);
    toggle.setAttribute("aria-label",paused?tr("Reprendre l’animation des domaines","Resume domain animation","استئناف حركة المجالات"):tr("Mettre en pause l’animation des domaines","Pause domain animation","إيقاف حركة المجالات"));
  };
  const schedule=delay=>{clearTimeout(domainTimer);if(!paused)domainTimer=setTimeout(tick,delay);};
  function tick(){
    if(!target.isConnected||paused)return;
    if(document.hidden){schedule(500);return;}
    const word=values[index];
    if(!deleting&&chars===word.length){deleting=true;schedule(1700);return}
    if(deleting&&chars===0){index=(index+1)%values.length;deleting=false;schedule(180);return}
    chars+=deleting?-1:1;
    target.textContent=values[index].slice(0,chars).join("");
    schedule(deleting?35:55);
  }
  toggle.onclick=()=>{
    paused=!paused;clearTimeout(domainTimer);
    if(paused){chars=values[index].length;deleting=false;target.textContent=values[index].join("");}
    setPlayState();if(!paused)schedule(800);
  };
  setPlayState();
  schedule(1300);
}

function engineeringVision(){
  const flow = [
    [tri("Infrastructure existante","Existing infrastructure","البنية التحتية القائمة"),
     tri("Équipements, réseaux et systèmes industriels","Industrial equipment, networks and systems","المعدات والشبكات والأنظمة الصناعية"),
     "M3 21V4h4v10l5-4v4l5-4v4h4v7z M7 17h1m4 0h1m4 0h1"],
    [tri("Couche d’intelligence","Intelligence layer","طبقة ذكاء إضافية"),
     tri("Intégration, connectivité et traitements intelligents","Integration, connectivity and intelligent processing","التكامل والاتصال والمعالجة الذكية"),
     "M6 6h12v12H6z M9 9h6v6H9z M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"],
    [tri("Amélioration continue","Continuous improvement","التحسين المستمر"),
     tri("Performance, fiabilité et évolutivité","Performance, reliability and scalability","الأداء والموثوقية وقابلية التوسع"),
     "M3 21h18M5 17v-4m4 4V9m4 8v-6m4 6V5M4 10l5-5 4 2 7-5m-4 0h4v4"]
  ];
  const principles = [
    tri("Intégration","Integration","التكامل"),
    tri("Interopérabilité","Interoperability","قابلية التشغيل البيني"),
    tri("Optimisation","Optimization","التحسين"),
    tri("Évolutivité","Scalability","قابلية التوسع"),
    tri("Innovation","Innovation","الابتكار")
  ];
  return `<section id="engineering-vision" class="vision-section">
    <div class="w rv">
      <div class="vision-panel">
        <h2>${tr("Ma vision de l’ingénierie","My engineering vision","رؤيتي للهندسة")}</h2>
        <p class="vision-statement">${tr(
          "Concevoir des solutions intelligentes, modulaires et évolutives, capables de s’intégrer aux infrastructures industrielles existantes afin d’en optimiser les performances, sans nécessiter leur remplacement complet.",
          "Designing intelligent, modular and scalable solutions that integrate with existing industrial infrastructure to enhance system performance without requiring a complete redesign.",
          "تصميم حلول ذكية ووحداتية وقابلة للتوسع، تندمج مع البنى التحتية الصناعية القائمة لتحسين أداء الأنظمة دون الحاجة إلى استبدالها بالكامل."
        )}</p>
        <ol class="vision-flow" aria-label="${tr("Principe d’intégration industrielle","Industrial integration approach","مبدأ التكامل الصناعي")}">
          ${flow.map(([title,detail,icon])=>`<li class="vision-node">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icon}"/></svg>
            <div><h3>${e(L(title))}</h3><p class="m">${e(L(detail))}</p></div>
          </li>`).join("")}
        </ol>
        <div class="vision-principles">${principles.map(p=>`<span class="chip">${e(L(p))}</span>`).join("")}</div>
      </div>
    </div>
  </section>`;
}

function home() {
  const n = status => P.filter(p => p.status === status).length;
  const selected = ["ccps", "qualivision", "lorawan"]
    .map(id => P.find(p => p.id === id)).filter(Boolean);
  const featured = [...selected, ...P.filter(p =>
    !selected.includes(p) && (p.status === "done" || p.status === "demo")
  )].slice(0, 3);
  const ongoing = P.filter(p => p.status === "progress");
  const cv = S.links.cv || "assets/cv.pdf";
  const fullName = e(S.name);
  const stats = [
    [P.length, U("sP")],
    [n("done") + n("demo"), U("sD")],
    [n("progress"), U("sC")]
  ];
  return `
    <section class="hero hero-compact">
      <canvas id="net" aria-hidden="true"></canvas>
      <div class="w hero-layout">
        <div class="hero-intro">
          <span class="k">ENSAM Casablanca · MSEI · SIC</span>
          <h1>${fullName}</h1>
          <p class="hero-position">${tr("Élève-ingénieur en systèmes industriels connectés", "Engineering student in connected industrial systems", "طالب مهندس في الأنظمة الصناعية المتصلة")}</p>
          <div class="domain-animation">
            <span class="sr-only">${engineeringDomains.map(x=>e(L(x))).join(" · ")}</span>
            <span class="domain-motion" aria-hidden="true"><span id="domain-rotation">${e(L(engineeringDomains[0]))}</span><span class="domain-caret"></span></span>
            <button type="button" id="domain-toggle" class="domain-toggle" aria-label="${tr("Mettre en pause l’animation des domaines","Pause domain animation","إيقاف حركة المجالات")}">Ⅱ</button>
          </div>
          <p class="hero-summary">${tr(
            "Je conçois, prototype et évalue des solutions appliquées aux systèmes industriels, avec une attention portée à la performance et à l’amélioration continue.",
            "I design, prototype and evaluate solutions for industrial systems, focusing on performance and continuous improvement.",
            "أصمم وأطور نماذج أولية وأقيّم حلولاً للأنظمة الصناعية مع التركيز على الأداء والتحسين المستمر."
          )}</p>
          <div class="row">
            ${btn("#work", U("see"), "f")}
            <a class="b" href="${e(cv)}" target="_blank" rel="noopener">${tr("Consulter mon CV", "View my CV", "الاطلاع على سيرتي الذاتية")}</a>
            ${btn("#contact", U("contact"))}
          </div>
        </div>
        <figure class="hero-portrait"><img src="assets/profile.png" alt="${fullName}" width="1101" height="1376" fetchpriority="high" onerror="this.closest('.hero-portrait').hidden=true;this.closest('.hero-layout').classList.add('no-portrait')"></figure>
      </div>
    </section>
    <section class="alt overview-stats" aria-label="${tr("État des projets","Project status","حالة المشاريع")}">
      <div class="w"><div class="stats">${stats.map(([number, label]) => `<div><b>${number}</b><span>${e(label)}</span></div>`).join("")}</div></div>
    </section>
    ${specializations()}
    ${engineeringVision()}
    ${engineeringMethod()}
    <section id="work" class="alt featured-section">
      <div class="w">
        <div class="featured-head">
          <h2>${tr("Projets sélectionnés", "Selected projects", "مشاريع مختارة")}</h2>
          ${btn("projects.html", U("all") + " →")}
        </div>
        <div class="grid featured-grid">${featured.map(card).join("")}</div>
        ${ongoing.length ? `<div class="ongoing-projects">
          <span class="ongoing-status"><span class="status-dot" aria-hidden="true"></span>${U("sC")}</span>
          <div class="ongoing-list">${ongoing.map(p => `<a href="project.html?id=${encodeURIComponent(p.id)}">${e(L(p.title))} <span aria-hidden="true">→</span></a>`).join("")}</div>
        </div>` : ""}
      </div>
    </section>
    ${experience()}
    ${education()}
    ${expertise()}
    ${certificates()}
    ${languages()}
    ${contact()}`;
}

function projects(){const sts=[...new Set(P.map(p=>p.status))];
return `<div class="w ph"><span class="k">${U("projects")}</span><h1>${U("all")}</h1><div class="flt" id="flt"><button class="b s f" data-s="all">${U("all")}</button>${sts.map(s=>`<button class="b s" data-s="${s}">${stl(s)}</button>`).join("")}</div><div class="grid" id="pl">${P.map(card).join("")}</div></div>`}

function project(){const id=new URLSearchParams(location.search).get("id"),i=P.findIndex(p=>p.id===id),p=P[i];
if(!p)return `<div class="w ph"><p>${U("nf")}</p>${btn("projects.html",U("back"))}</div>`;
document.title=L(p.title)+" — "+S.name;const k=p.links||{},sec=(t,b)=>b?`<div class="rv"><h2>${t}</h2>${b}</div>`:"";
const li=a=>`<ul class="l">${a.map(x=>`<li>${e(L(x))}</li>`).join("")}</ul>`;
const imgs=(p.images||[]).length?p.images.map(m=>`<figure><img src="${e(m.src)}" alt="${e(L(m.alt))}" loading="lazy">${m.alt?`<figcaption>${e(L(m.alt))}</figcaption>`:""}</figure>`).join(""):"";
const n=P[(i+1)%P.length],pv=P[(i-1+P.length)%P.length];
return `<div class="w ph"><a class="m" href="projects.html">${U("back")}</a><br><br><div class="ph2"><div><span class="st ${p.status}">${stl(p.status)}</span><h1>${e(L(p.title))}</h1><p class="m">${e(L(p.tag))}</p><br><div class="row">${btn(k.platform,U("platform"),"f")}${btn(k.github,U("github"))}${btn(k.demo,U("demo"))}</div></div>${vis(p)}</div></div>
<div class="w pg" style="padding:2.5rem 1.25rem 4rem">${p.id==="qualivision"?`<p class="note">${e(L(p.note))}</p>`:""}${imgs?`<div class="gal rv">${imgs}</div>`:""}${p.videos?.length?`<div class="rv"><h2>${tr("Vidéos de benchmark","Benchmark videos","فيديوهات الاختبار")}</h2><div class="video-grid">${p.videos.map(v=>`<figure><video controls playsinline preload="none" src="${e(v.src)}"></video><figcaption>${e(L(v.alt))}</figcaption></figure>`).join("")}</div></div>`:""}
${sec(U("ctx"),`<p>${e(L(p.context))}</p>`+(p.role?`<br><p><strong>${e(L(p.role))}</strong></p>`:""))}
${sec(U("detail"),p.detail?.length&&`<div class="dt">${p.detail.map(d=>`<div><h3>${e(L(d[0]))}</h3><p class="m">${e(L(d[1]))}</p></div>`).join("")}</div>`)}
${sec(U("goals"),p.goals?.length&&li(p.goals))}${sec(U("featT"),p.feat?.length&&li(p.feat))}
${sec(U("arch"),p.arch?.length&&`<div class="flow">${p.arch.map((a,j)=>(j?"<i>→</i>":"")+`<span>${e(L(a))}</span>`).join("")}</div>`)}
${sec(U("tech"),p.tech&&p.tech.length&&chips(p.tech))}
${sec(U("steps"),p.steps&&p.steps.length&&`<ul class="tl">${p.steps.map(s=>`<li class="${s[0]}">${e(L(s[1]))}<small>${U(s[0])}</small></li>`).join("")}</ul>`)}
${sec(U("res"),(p.results&&p.results.length?li(p.results):`<p class="m">${U("noRes")}</p>`)+(p.planned?.length?`<br><h3 class="m" style="font-size:1rem">${U("planned")}</h3><br>${chips(p.planned)}`:"")+(p.note&&p.id!=="qualivision"?`<br><p class="note">${e(L(p.note))}</p>`:""))}
<div class="pn"><a class="b" href="project.html?id=${pv.id}">${U("prev")}</a><a class="b" href="project.html?id=${n.id}">${U("next")}</a></div></div>`}

let raf;
function net(){const c=document.getElementById("net");cancelAnimationFrame(raf);if(!c||reduce)return;
const x=c.getContext("2d");let w,h,pt,mx=-999,my=-999;const init=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;pt=Array.from({length:Math.min(80,w/16|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))};init();onresize=init;
c.parentNode.onpointermove=ev=>{const r=c.getBoundingClientRect();mx=ev.clientX-r.left;my=ev.clientY-r.top};
(function f(){x.clearRect(0,0,w,h);pt.forEach((p,i)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.fillStyle="rgba(34,211,238,.8)";x.fillRect(p.x,p.y,2.2,2.2);
const dm=Math.hypot(p.x-mx,p.y-my);if(dm<150){x.strokeStyle="rgba(129,140,248,"+.6*(1-dm/150)+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mx,my);x.stroke()}
for(let j=i+1;j<pt.length;j++){const q=pt[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle="rgba(34,211,238,"+.22*(1-d/120)+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});raf=requestAnimationFrame(f)})()}
const count=el=>{const n=+el.dataset.n;if(reduce||!n){el.textContent=n;return}let v=0;(function s(){v++;el.textContent=v;if(v<n)setTimeout(s,160)})()};

function render(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.documentElement.dataset.theme=th;app.innerHTML=head()+"<main>"+({home,projects,project}[page]())+"</main>"+foot();
if(page==="home"){document.title=S.name+" | "+tr("Systèmes industriels connectés","Connected industrial systems","الأنظمة الصناعية المتصلة");net();bindDomainRotation();bindEngineeringMethod()}if(page==="projects")document.title=U("projects")+" — "+S.name;
if(window.__akObserver)window.__akObserver.disconnect();const io=window.__akObserver=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");x.target.querySelectorAll("[data-n]").forEach(count);io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".rv").forEach(x=>io.observe(x));
document.getElementById("lang").onchange=ev=>{lang=ev.target.value;try{localStorage.setItem("lang",lang)}catch(e){}render()};
document.getElementById("th").onclick=()=>{th=th==="dark"?"light":"dark";try{localStorage.setItem("theme",th)}catch(e){}render()};
const nv=document.getElementById("nav"),bg=document.getElementById("burger");bg.onclick=()=>{bg.setAttribute("aria-expanded",nv.classList.toggle("o"))};nv.onclick=()=>nv.classList.remove("o");
const f=document.getElementById("flt");if(f)f.onclick=ev=>{const b=ev.target.closest("button");if(!b)return;f.querySelectorAll("button").forEach(x=>x.classList.toggle("f",x===b));
document.querySelectorAll("#pl .card").forEach((c,i)=>c.style.display=b.dataset.s==="all"||P[i].status===b.dataset.s?"":"none")};
const lb=document.getElementById("lb");document.querySelectorAll(".gal img,.zoomable").forEach(m=>{m.tabIndex=0;m.setAttribute("role","button");m.onclick=()=>{lb.firstChild.src=m.src;lb.firstChild.alt=m.alt;lb.classList.add("o")};m.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();m.click()}}});lb.onclick=()=>lb.classList.remove("o");document.onkeydown=ev=>{if(ev.key==="Escape")lb.classList.remove("o")};bindExpert()}
addEventListener("scroll",()=>{const b=document.getElementById("bar");if(b)b.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight||1)*100+"%"},{passive:true});
document.addEventListener("pointermove",ev=>{const c=ev.target.closest&&ev.target.closest(".card");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",ev.clientX-r.left+"px");c.style.setProperty("--my",ev.clientY-r.top+"px")}});
render();

})();