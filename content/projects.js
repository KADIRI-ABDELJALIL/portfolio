window.PROJECTS=[
  {
    "id": "ccps",
    "status": "done",
    "cover": "assets/images/ccps/open-webui.webp",
    "title": [
      "CCPS Lab Assistant",
      "CCPS Lab Assistant",
      "مساعد مختبر CCPS"
    ],
    "tag": [
      "Assistant IA local sur Raspberry Pi 5 : comparaison de modèles et de configurations, dont le RAG.",
      "Local AI assistant on Raspberry Pi 5: model and configuration benchmarking, including RAG.",
      "مساعد ذكاء اصطناعي محلي على Raspberry Pi 5 مع مقارنة النماذج والإعدادات."
    ],
    "context": [
      "Les utilisateurs du laboratoire CCPS de l'ENSAM Casablanca doivent retrouver et comprendre des informations dispersées dans la documentation, parfois avec une connexion Internet limitée. Le projet explore une approche Edge AI : tout fonctionne en local sur un Raspberry Pi 5 (16 Go de RAM).",
      "Users of the CCPS lab at ENSAM Casablanca need to find and understand information spread across the documentation, sometimes with limited Internet access. The project explores an Edge AI approach: everything runs locally on a Raspberry Pi 5 (16 GB RAM).",
      "يبحث المشروع في تشغيل مساعد محلي على Raspberry Pi 5 بذاكرة 16 جيجابايت لتسهيل الوصول إلى وثائق المختبر."
    ],
    "detail": [
      [
        [
          "Pourquoi un assistant local ?",
          "Why a local assistant?"
        ],
        [
          "La documentation du laboratoire est volumineuse et répartie dans plusieurs documents. Un assistant qui répond en langage naturel fait gagner du temps, mais un service en ligne dépend de la connexion Internet. Ici, le modèle et les documents restent sur le Raspberry Pi.",
          "The lab documentation is large and spread across many documents. A natural-language assistant saves time, but an online service depends on Internet access. Here, the model and the documents stay on the Raspberry Pi."
        ]
      ],
      [
        [
          "Approche explorée : RAG",
          "Approach explored: RAG",
          "نهج الاسترجاع المعزز"
        ],
        [
          "Les documents sont organisés en collections. À chaque question, le système retrouve les passages les plus proches dans ces collections, puis les transmet au modèle Gemma 3 4B quantifié, exécuté par Ollama, qui rédige la réponse. Open WebUI fournit l'interface de discussion.",
          "Documents are organized in collections. For each question, the system retrieves the closest passages from these collections and passes them to the quantized Gemma 3 4B model, run by Ollama, which writes the answer. Open WebUI provides the chat interface."
        ]
      ],
      [
        [
          "Pourquoi l'Edge AI ?",
          "Why Edge AI?"
        ],
        [
          "Un Raspberry Pi 5 de 16 Go offre des ressources limitées. Le projet cherche à savoir si un assistant utile peut tourner sur une carte à faible coût, et à quel prix en latence, mémoire, CPU et température.",
          "A 16 GB Raspberry Pi 5 has limited resources. The project asks whether a useful assistant can run on a low-cost board, and at what cost in latency, memory, CPU and temperature."
        ]
      ],
      [
        [
          "Protocole d'évaluation",
          "Evaluation protocol"
        ],
        [
          "Un banc d'essai automatisé exécute une série de 36 cas de test et enregistre, pour chaque cas, des scores de qualité (correspondance exacte, ROUGE, mots-clés, similarité sémantique), la latence, le débit en tokens/s, l'utilisation du CPU, la RAM et la température.",
          "An automated benchmark runs a series of 36 test cases and records, for each case, quality scores (exact match, ROUGE, keywords, semantic similarity), latency, tokens/s, CPU usage, RAM and temperature."
        ]
      ]
    ],
    "goals": [
      [
        "Répondre aux questions techniques à partir de la documentation du laboratoire",
        "Answer technical questions from the lab documentation"
      ],
      [
        "Fonctionner hors ligne ou avec une connexion limitée",
        "Work offline or with limited connectivity"
      ],
      [
        "Évaluer la faisabilité sur une carte à faible coût",
        "Assess feasibility on a low-cost board"
      ]
    ],
    "arch": [
      [
        "Documentation",
        "Documentation"
      ],
      [
        "Collections",
        "Collections"
      ],
      [
        "Recherche RAG",
        "RAG retrieval"
      ],
      [
        "Gemma 3 4B · Ollama",
        "Gemma 3 4B · Ollama"
      ],
      [
        "Open WebUI",
        "Open WebUI"
      ]
    ],
    "tech": [
      "Raspberry Pi 5 (16 Go)",
      "Ollama",
      "Open WebUI",
      "Gemma 3 4B (quantifié)",
      "RAG"
    ],
    "steps": [
      [
        "done",
        [
          "Documentation organisée en collections",
          "Documentation organized in collections"
        ]
      ],
      [
        "done",
        [
          "Assistant local : Ollama + Open WebUI + Gemma 3 4B",
          "Local assistant: Ollama + Open WebUI + Gemma 3 4B"
        ]
      ],
      [
        "done",
        [
          "Banc d'essai de modèles locaux (essais intermédiaires avec gemma3:1b et qwen2.5:3b) : qualité, latence, RAM, CPU, température. Modèle retenu pour la version finale : Gemma 3 4B",
          "Benchmark of local models (intermediate runs with gemma3:1b and qwen2.5:3b): quality, latency, RAM, CPU, temperature. Model kept for the final version: Gemma 3 4B"
        ]
      ]
    ],
    "planned": [
      [
        "Qualité des réponses",
        "Answer quality"
      ],
      [
        "Latence",
        "Latency"
      ],
      [
        "Mémoire RAM",
        "RAM usage"
      ],
      [
        "Utilisation CPU",
        "CPU usage"
      ],
      [
        "Température du Raspberry Pi",
        "Raspberry Pi temperature"
      ]
    ],
    "results": [
      [
        "36 cas de test ; configuration retenue : Gemma 3 4B en few-shot sans RAG.",
        "36 test cases; selected configuration: Gemma 3 4B, few-shot without RAG.",
        "36 حالة اختبار؛ الإعداد المختار Gemma 3 4B بأمثلة قليلة دون RAG."
      ]
    ],
    "note": [
      "Le RAG fait partie des approches étudiées. Les vidéos et captures de benchmark illustrent les essais intermédiaires, pas une démonstration finale.",
      "RAG was one of the approaches studied. Benchmark videos and screenshots illustrate intermediate tests, not the final demonstration.",
      "تمت دراسة RAG ضمن عدة مناهج. الصور والفيديوهات توثق الاختبارات الوسيطة لا العرض النهائي."
    ],
    "links": {
      "platform": "",
      "github": "https://github.com/gh-ita/projet_stagiaires_ccps/tree/main/ABDELJALIL_LLM",
      "demo": ""
    },
    "images": [
      {
        "src": "assets/images/ccps/open-webui.webp",
        "alt": [
          "Interface Open WebUI de l'assistant CCPS",
          "Open WebUI interface of the CCPS assistant"
        ]
      },
      {
        "src": "assets/images/ccps/eval-gemma3-1b.webp",
        "alt": [
          "Évaluation intermédiaire (gemma3:1b) : qualité, latence, tokens/s, CPU, RAM, température",
          "Intermediate evaluation (gemma3:1b): quality, latency, tokens/s, CPU, RAM, temperature"
        ]
      },
      {
        "src": "assets/images/ccps/eval-qwen2-5-3b.webp",
        "alt": [
          "Évaluation intermédiaire (qwen2.5:3b)",
          "Intermediate evaluation (qwen2.5:3b)"
        ]
      },
      {
        "src": "assets/projects/edge-ai/images/assistant-response.webp",
        "alt": [
          "Exemple de réponse de l’assistant",
          "Example assistant response",
          "مثال على إجابة المساعد"
        ]
      }
    ],
    "videos": []
  },
  {
    "id": "lorawan",
    "status": "done",
    "cover": "assets/projects/iiot-maintenance/images/rack.webp",
    "title": [
      "IoT industriel LoRaWAN + Edge AI",
      "Industrial IoT LoRaWAN + Edge AI",
      "إنترنت الأشياء الصناعي والصيانة التنبؤية"
    ],
    "tag": [
      "Maintenance prédictive combinant LoRaWAN et Edge AI.",
      "Predictive maintenance combining LoRaWAN and Edge AI.",
      "الصيانة التنبؤية باستخدام LoRaWAN والذكاء الطرفي."
    ],
    "context": [
      "Prototype pédagogique de maintenance prédictive intégrant des capteurs, une chaîne LoRaWAN, la supervision et une inférence locale.",
      "Educational predictive maintenance prototype integrating sensors, LoRaWAN, monitoring and local inference.",
      "نموذج تعليمي للصيانة التنبؤية يجمع المستشعرات وLoRaWAN والمراقبة والاستدلال المحلي."
    ],
    "tech": [
      "ESP32",
      "DHT11",
      "LoRa RF96",
      "LoRaWAN",
      "ChirpStack",
      "MQTT",
      "Node-RED",
      "Raspberry Pi 3",
      "TensorFlow Lite",
      "Flask"
    ],
    "steps": [],
    "results": [],
    "links": {
      "platform": "",
      "github": "",
      "demo": ""
    },
    "images": [
      {
        "src": "assets/projects/iiot-maintenance/images/rack.webp",
        "alt": [
          "Banc de test",
          "Test rig",
          "منصة الاختبار"
        ]
      },
      {
        "src": "assets/projects/iiot-maintenance/images/gateway.webp",
        "alt": [
          "Passerelle",
          "Gateway",
          "البوابة"
        ]
      },
      {
        "src": "assets/projects/iiot-maintenance/images/prototype.webp",
        "alt": [
          "Prototype ESP32",
          "ESP32 prototype",
          "نموذج ESP32"
        ]
      },
      {
        "src": "assets/projects/iiot-maintenance/images/raspberry-pi.webp",
        "alt": [
          "Raspberry Pi 3",
          "Raspberry Pi 3",
          "Raspberry Pi 3"
        ]
      },
      {
        "src": "assets/projects/iiot-maintenance/diagrams/architecture.webp",
        "alt": [
          "Architecture de référence",
          "Reference architecture",
          "البنية المرجعية"
        ]
      },
      {
        "src": "assets/projects/iiot-maintenance/flyer.webp",
        "alt": [
          "Flyer de synthèse",
          "Project overview flyer",
          "ملصق المشروع"
        ]
      }
    ],
    "arch": [
      [
        "Capteurs",
        "Sensors",
        "المستشعرات"
      ],
      [
        "ESP32 + LoRa",
        "ESP32 + LoRa",
        "ESP32 + LoRa"
      ],
      [
        "Passerelle / ChirpStack",
        "Gateway / ChirpStack",
        "البوابة"
      ],
      [
        "MQTT / Node-RED",
        "MQTT / Node-RED",
        "المراقبة"
      ],
      [
        "Raspberry Pi 3 / TinyML",
        "Raspberry Pi 3 / TinyML",
        "الذكاء الطرفي"
      ]
    ],
    "detail": [
      [
        [
          "Acquisition et communication",
          "Acquisition and communication",
          "اكتساب البيانات والاتصال"
        ],
        [
          "Mesures de température et d’humidité transmises par LoRaWAN, avec visualisation Node-RED.",
          "Temperature and humidity readings transmitted over LoRaWAN and visualized in Node-RED.",
          "قياسات الحرارة والرطوبة عبر LoRaWAN وعرضها في Node-RED."
        ]
      ],
      [
        [
          "Inférence embarquée",
          "Embedded inference",
          "الاستدلال المدمج"
        ],
        [
          "Modèle Conv1D TensorFlow Lite sur Raspberry Pi 3, avec états NORMAL, WARNING et DANGER.",
          "Conv1D TensorFlow Lite model on Raspberry Pi 3, with NORMAL, WARNING and DANGER states.",
          "نموذج Conv1D على Raspberry Pi 3 مع ثلاث حالات تشغيل."
        ]
      ]
    ],
    "note": [
      "Prototype pédagogique : température et humidité mesurées ; d’autres signaux sont simulés. Pas de validation en usine.",
      "Educational prototype: temperature and humidity measured; other signals simulated. No factory validation.",
      "نموذج تعليمي: تم قياس الحرارة والرطوبة ومحاكاة إشارات أخرى دون تحقق ميداني."
    ]
  },
  {
    "id": "radar",
    "status": "done",
    "cover": "assets/projects/smart-road/images/dashboard.webp",
    "title": [
      "Radar intelligent",
      "Smart radar",
      "المراقبة الطرقية الذكية"
    ],
    "tag": [
      "Contrôle routier connecté : mesure de vitesse et identification de plaques.",
      "Connected road monitoring: speed estimation and plate identification.",
      "مراقبة الطرق المتصلة وقياس السرعة والتعرف على اللوحات."
    ],
    "context": [
      "Prototype pédagogique utilisant un capteur ultrasonique pour estimer une vitesse, un smartphone pour capturer une image et une chaîne IoT pour afficher les données.",
      "Educational prototype using an ultrasonic sensor to estimate speed, a smartphone for image capture and an IoT pipeline for visualization.",
      "نموذج تعليمي يستخدم مستشعر الموجات فوق الصوتية لتقدير السرعة وهاتفاً لالتقاط الصور وسلسلة إنترنت الأشياء للعرض."
    ],
    "tech": [
      "ESP32",
      "HC-SR04",
      "LoRa P2P",
      "MQTT",
      "Mosquitto",
      "Firebase",
      "OCR",
      "Node-RED"
    ],
    "steps": [],
    "results": [],
    "links": {
      "platform": "",
      "github": "",
      "demo": ""
    },
    "images": [
      {
        "src": "assets/projects/smart-road/images/dashboard.webp",
        "alt": [
          "Tableau de bord de test",
          "Test dashboard",
          "لوحة الاختبار"
        ]
      },
      {
        "src": "assets/projects/smart-road/images/node-red.webp",
        "alt": [
          "Flux Node-RED",
          "Node-RED flow",
          "تدفق Node-RED"
        ]
      },
      {
        "src": "assets/projects/smart-road/flyer.webp",
        "alt": [
          "Flyer de présentation — illustration",
          "Presentation flyer — illustration",
          "ملصق توضيحي"
        ]
      }
    ],
    "role": [
      "Contribution : ESP32 récepteur, LoRa, MQTT et tableau de bord Node-RED.",
      "Contribution: ESP32 receiver, LoRa, MQTT and Node-RED dashboard.",
      "المساهمة: مستقبل ESP32 وLoRa وMQTT ولوحة Node-RED."
    ],
    "arch": [
      [
        "Capteur + caméra",
        "Sensor + camera",
        "المستشعر والكاميرا"
      ],
      [
        "ESP32 / OCR",
        "ESP32 / OCR",
        "ESP32 / OCR"
      ],
      [
        "LoRa",
        "LoRa",
        "LoRa"
      ],
      [
        "MQTT",
        "MQTT",
        "MQTT"
      ],
      [
        "Node-RED",
        "Node-RED",
        "Node-RED"
      ]
    ],
    "note": [
      "Prototype de laboratoire, non homologué pour le contrôle routier réel.",
      "Lab prototype, not approved for real road enforcement.",
      "نموذج مختبري غير معتمد للمراقبة الطرقية الفعلية."
    ]
  },
  {
    "id": "vrar",
    "status": "done",
    "cover": "assets/projects/ar-vr/images/ar/ar-p09-02.webp",
    "title": [
      "VR/AR pour la maintenance industrielle",
      "VR/AR for industrial maintenance",
      "الواقع المعزز والافتراضي"
    ],
    "tag": [
      "Réalité virtuelle et augmentée appliquée à la maintenance industrielle.",
      "Virtual and augmented reality applied to industrial maintenance.",
      "الواقع المعزز والافتراضي للصيانة الصناعية."
    ],
    "context": [
      "Application pédagogique en réalité augmentée pour explorer un moteur asynchrone triphasé, avec vue éclatée des composants et explications audio. La VR est présentée comme activité de formation.",
      "Educational augmented reality application for exploring a three-phase induction motor, with exploded component view and audio explanations. VR is presented as a training activity.",
      "تطبيق تعليمي للواقع المعزز لاستكشاف محرك حثي ثلاثي الطور مع عرض مكونات مفككة وشروح صوتية. الواقع الافتراضي نشاط تدريبي."
    ],
    "tech": [
      "Unity",
      "Vuforia",
      "Image Target",
      "3D",
      "AR",
      "VR"
    ],
    "steps": [],
    "results": [],
    "links": {
      "platform": "",
      "github": "",
      "demo": ""
    },
    "images": [
      {
        "src": "assets/projects/ar-vr/images/ar/ar-p09-02.webp",
        "alt": [
          "Illustration du moteur",
          "Motor illustration",
          "صورة من تقرير المشروع"
        ]
      },
      {
        "src": "assets/projects/ar-vr/images/ar/ar-p15-01.webp",
        "alt": [
          "Scène Unity",
          "Unity scene",
          "صورة من تقرير المشروع"
        ]
      },
      {
        "src": "assets/projects/ar-vr/images/ar/ar-p16-01.webp",
        "alt": [
          "Configuration de l’interactivité",
          "Interactivity setup",
          "صورة من تقرير المشروع"
        ]
      },
      {
        "src": "assets/projects/ar-vr/flyer.webp",
        "alt": [
          "Flyer illustratif",
          "Illustrative flyer",
          "ملصق توضيحي"
        ]
      }
    ],
    "arch": [
      [
        "Marqueur image",
        "Image target",
        "علامة الصورة"
      ],
      [
        "Vuforia",
        "Vuforia",
        "Vuforia"
      ],
      [
        "Unity / modèle 3D",
        "Unity / 3D model",
        "نموذج ثلاثي الأبعاد"
      ],
      [
        "Vue éclatée + audio",
        "Exploded view + audio",
        "عرض مفكك وصوت"
      ]
    ],
    "note": [
      "Tests dans Unity avec webcam ; compilation mobile non confirmée.",
      "Tested in Unity with webcam; mobile build not confirmed.",
      "تم الاختبار في Unity بكاميرا ويب؛ بناء نسخة الهاتف غير مؤكد."
    ]
  },
  {
    "id": "atlas",
    "status": "done",
    "cover": "assets/images/atlas/dashboard.webp",
    "title": [
      "Atlas RH",
      "Atlas RH",
      "Atlas RH — إدارة التدريب"
    ],
    "tag": [
      "Plateforme de gestion, planification et suivi des formations professionnelles.",
      "Platform for managing, scheduling and tracking professional training.",
      "منصة إدارة وتخطيط وتتبع التدريب المهني."
    ],
    "context": [
      "Projet pédagogique de l'ENSAM Casablanca : plan annuel de formation 2027 d'un cas entièrement fictif (Atlas Industrie Maroc), réalisé en équipe de cinq. L'application tourne dans le navigateur, sans serveur : les données sont enregistrées localement.",
      "Educational project at ENSAM Casablanca: 2027 annual training plan for an entirely fictional case (Atlas Industrie Maroc), built by a team of five. The app runs in the browser without a server: data is stored locally.",
      "مشروع تعليمي لخطة تدريب سنوية في شركة افتراضية. يعمل التطبيق محلياً في المتصفح."
    ],
    "detail": [
      [
        [
          "Objectif pédagogique",
          "Educational goal"
        ],
        [
          "Illustrer la structuration d'un plan de formation, le pilotage du budget économique et le suivi prévisionnel, sur le cas fictif Atlas Industrie Maroc (100 collaborateurs : 20 managers, 50 commerciaux, 30 techniciens).",
          "Illustrate how to structure a training plan, manage the economic budget and forecast follow-up, on the fictional Atlas Industrie Maroc case (100 employees: 20 managers, 50 sales, 30 technicians)."
        ]
      ],
      [
        [
          "Budget économique",
          "Economic budget"
        ],
        [
          "Il regroupe la pédagogie (324 900 MAD HT), les frais annexes (41 050 MAD HT) et le temps interne valorisé (335 100 MAD). Ce n'est pas une facture HT unique. Les scénarios S0 à S4 comparent des hypothèses : ce sont des simulations.",
          "It combines training fees (324,900 MAD excl. VAT), ancillary costs (41,050 MAD excl. VAT) and valued internal time (335,100 MAD). It is not a single invoice. Scenarios S0 to S4 compare hypotheses: they are simulations."
        ]
      ],
      [
        [
          "Architecture sans serveur",
          "Serverless architecture"
        ],
        [
          "HTML, CSS et JavaScript natif, avec un générateur XLSX intégré sans dépendance externe. L'application fonctionne hors ligne en ouvrant simplement index.html ; elle est aussi déployée sur Cloudflare Workers depuis GitHub.",
          "Plain HTML, CSS and JavaScript, with a built-in XLSX generator and no external dependency. The app works offline by simply opening index.html; it is also deployed on Cloudflare Workers from GitHub."
        ]
      ],
      [
        [
          "Limites assumées",
          "Stated limits"
        ],
        [
          "La sauvegarde est locale au navigateur et non synchronisée entre utilisateurs. Le planning ne contrôle pas les disponibilités réelles des salles et formateurs, et les évaluations ne prouvent pas une causalité formation → performance.",
          "Saving is local to the browser and not synced between users. Scheduling does not check real room and trainer availability, and evaluations do not prove a training → performance causality."
        ]
      ]
    ],
    "feat": [
      [
        "Tableau de bord : indicateurs, effectifs, coûts pédagogiques, budget économique",
        "Dashboard: indicators, workforce, training costs, economic budget"
      ],
      [
        "Plan de formation : catégories, groupes, formations, durées, tarifs, scénarios S0 à S4",
        "Training plan: categories, groups, courses, durations, rates, scenarios S0 to S4"
      ],
      [
        "Planification : calendrier prévisionnel des sessions",
        "Scheduling: forecast calendar of sessions"
      ],
      [
        "Suivi et évaluations : présences, statuts, résultats avant/après, satisfaction",
        "Follow-up and evaluations: attendance, status, before/after results, satisfaction"
      ],
      [
        "Export Excel (6 feuilles), CSV, sauvegarde et import JSON",
        "Excel export (6 sheets), CSV, JSON save and import"
      ]
    ],
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript natif",
      "Export XLSX intégré",
      "GitHub",
      "Cloudflare Workers"
    ],
    "steps": [
      [
        "done",
        [
          "Application complète : tableau de bord, plan, planification, suivi",
          "Complete app: dashboard, plan, scheduling, follow-up"
        ]
      ],
      [
        "done",
        [
          "Exports Excel, CSV et JSON",
          "Excel, CSV and JSON exports"
        ]
      ],
      [
        "done",
        [
          "Tests de calcul et d'export Excel",
          "Calculation and Excel export tests"
        ]
      ],
      [
        "done",
        [
          "Déploiement en ligne (Cloudflare Workers)",
          "Online deployment (Cloudflare Workers)"
        ]
      ]
    ],
    "results": [
      [
        "Cas fictif : 100 collaborateurs, 6 actions de formation, 16 sessions",
        "Fictional case: 100 employees, 6 training actions, 16 sessions"
      ],
      [
        "Simulation : budget économique de 701 050 MAD (S0) contre 634 310 MAD (S4 optimisé)",
        "Simulation: economic budget of 701,050 MAD (S0) versus 634,310 MAD (optimized S4)"
      ]
    ],
    "note": [
      "Données entièrement fictives. Les scénarios sont des simulations, pas des économies constatées. La sauvegarde reste dans le navigateur : n'importez pas de données personnelles réelles.",
      "Entirely fictional data. Scenarios are simulations, not observed savings. Data stays in the browser: do not import real personal data."
    ],
    "links": {
      "platform": "https://atlas-rh-formation.abdeljalil-kad.workers.dev/",
      "github": "https://github.com/KADIRI-ABDELJALIL/atlas-rh-formation",
      "demo": ""
    },
    "images": [
      {
        "src": "assets/images/atlas/dashboard.webp",
        "alt": [
          "Tableau de bord d'Atlas RH (données fictives)",
          "Atlas RH dashboard (fictional data)"
        ]
      },
      {
        "src": "assets/projects/atlas-rh/images/planning.webp",
        "alt": [
          "Planification (données fictives)",
          "Scheduling (fictional data)",
          "بيانات افتراضية"
        ]
      },
      {
        "src": "assets/projects/atlas-rh/images/followup.webp",
        "alt": [
          "Suivi (données fictives)",
          "Follow-up (fictional data)",
          "بيانات افتراضية"
        ]
      },
      {
        "src": "assets/projects/atlas-rh/flyer.webp",
        "alt": [
          "Flyer illustratif",
          "Illustrative flyer",
          "ملصق توضيحي"
        ]
      }
    ]
  },
  {
    "id": "qualivision",
    "status": "done",
    "cover": "assets/projects/qualivision/defaut.jpg",
    "title": [
      "QualiVision AI",
      "QualiVision AI",
      "QualiVision AI"
    ],
    "tag": [
      "Inspection visuelle industrielle assistée par IA",
      "AI-assisted industrial visual inspection",
      "الفحص البصري الصناعي بمساعدة الذكاء الاصطناعي"
    ],
    "note": [
      "Projet d’équipe · ENSAM Casablanca · Décembre 2026",
      "Team project · ENSAM Casablanca · December 2026",
      "مشروع جماعي · المدرسة الوطنية العليا للفنون والمهن بالدار البيضاء · دجنبر 2026"
    ],
    "context": [
      "Un éclat sur le bord d’une bouteille peut passer inaperçu. QualiVision AI signale les pièces suspectes et indique à l’opérateur où regarder avant de prendre sa décision.",
      "A chip on a bottle rim can be easy to miss. QualiVision AI flags suspicious parts and shows operators where to look before making a decision.",
      "قد يصعب ملاحظة كسر صغير في حافة زجاجة. يلفت QualiVision AI انتباه المشغّل إلى القطع المشتبه بها ويحدّد موضع الفحص قبل اتخاذ القرار."
    ],
    "role": [
      "J’ai contribué à l’interface opérateur et à la visualisation des anomalies.",
      "I helped build the operator interface and the defect visualization features.",
      "ساهمت في تطوير واجهة المشغّل وعرض مواضع العيوب."
    ],
    "feat": [
      [
        "Détection des anomalies visuelles",
        "Visual anomaly detection",
        "كشف العيوب البصرية"
      ],
      [
        "Localisation des zones à examiner",
        "Highlighting areas for review",
        "تحديد المناطق التي تستدعي الفحص"
      ],
      [
        "Historique des décisions par lot",
        "Decision history by batch",
        "تتبّع قرارات الفحص حسب الدفعة"
      ]
    ],
    "tech": [
      "Computer Vision",
      "AI",
      "Python"
    ],
    "results": [
      [
        "Sur les images de test de MVTec AD, le prototype a détecté 391 pièces défectueuses sur 476, soit un rappel de 82,14 % sur cinq familles de produits.",
        "On the MVTec AD test images, the prototype detected 391 of 476 defective parts, achieving 82.14% recall across five product categories.",
        "اكتشف النموذج الأولي 391 قطعة معيبة من أصل 476 في صور اختبار MVTec AD، بنسبة استرجاع بلغت 82.14% عبر خمس فئات من المنتجات."
      ]
    ],
    "images": [
      {
        "src": "assets/projects/qualivision/reference.jpg",
        "alt": [
          "MVTec AD · Goulot conforme",
          "MVTec AD · Intact bottle rim",
          "MVTec AD · حافة زجاجة سليمة"
        ]
      },
      {
        "src": "assets/projects/qualivision/defaut.jpg",
        "alt": [
          "MVTec AD · Éclat sur le bord droit",
          "MVTec AD · Chip on the right rim",
          "MVTec AD · كسر في الحافة اليمنى"
        ]
      }
    ]
  }
];




// === Mise à jour QualiVision AI — décembre 2026 ===
// À ajouter à la fin de content/projects.js (mise à jour avec les cinq visuels sélectionnés).
// Remplace la fiche existante par son identifiant, ou l'ajoute si elle est absente.
;(() => {
  if (!Array.isArray(window.PROJECTS)) return;
  const t = (fr, en, ar) => [fr, en, ar];
  const base = "assets/projects/Qualivsion/";
  const images = [
    {src: base + "inspection-reelle.webp", alt: t("Capture réelle du prototype QualiVision AI : inspection de la bouteille, carte d’anomalie et décision opérateur.", "Actual QualiVision AI prototype screenshot: bottle inspection, anomaly map and operator decision.", "لقطة فعلية لنموذج QualiVision AI: فحص القنينة وخريطة الشذوذ وقرار المشغل.")},
    {src: base + "anomaly-map.webp", alt: t("Exemple illustratif : pièces normales et défectueuses, masques de référence et cartes d’anomalies.", "Illustrative example: normal and defective parts, reference masks and anomaly maps.", "مثال توضيحي: قطع سليمة ومعيبة وأقنعة مرجعية وخرائط الشذوذ.")},
    {src: base + "bottle.webp", alt: t("Visuel de référence : détection d’une anomalie sur un bouchon de bouteille.", "Reference illustration: anomaly detection on a bottle cap.", "صورة مرجعية توضح كشف شذوذ على غطاء قنينة.")},
    {src: base + "interface.webp", alt: t("Interface de référence pour la détection visuelle de défauts (illustration, non capture de QualiVision AI).", "Reference interface for visual defect detection (illustration, not a QualiVision AI screenshot).", "واجهة مرجعية لكشف العيوب البصرية (صورة توضيحية، ليست لقطة من QualiVision AI).")},
    {src: base + "flyer.webp", alt: t("Flyer conceptuel de QualiVision AI : maquette historique réalisée avant les résultats expérimentaux.", "Conceptual QualiVision AI flyer: historical design produced before the experimental results.", "ملصق تصوري لـ QualiVision AI: تصميم سابق للنتائج التجريبية.")}
  ];
  const projet = {
    id: "qualivision",
    title: "QualiVision AI",
    tag: t("Inspection visuelle industrielle et détection non supervisée des anomalies", "Industrial visual inspection and unsupervised anomaly detection", "الفحص البصري الصناعي والكشف غير الخاضع للإشراف عن الشذوذ"),
    status: "done",
    note: t("Projet d’expertise en équipe · ENSAM Casablanca · Décembre 2026. Prototype académique : la qualification sur des lots de production indépendants reste à réaliser.", "Team engineering project · ENSAM Casablanca · December 2026. Academic prototype: qualification on independent production batches is still required.", "مشروع هندسي جماعي · ENSAM Casablanca · ديسمبر 2026. نموذج أولي أكاديمي يتطلب التحقق على دفعات إنتاج مستقلة."),
    cover: base + "inspection-reelle.webp",
    context: t("Les défauts visuels rares sont difficiles à apprendre avec un classificateur supervisé. QualiVision AI apprend l’apparence normale de pièces conformes, puis signale les écarts et localise les zones suspectes pour assister l’opérateur du contrôle qualité.", "Rare visual defects are difficult to learn with supervised classifiers. QualiVision AI learns the normal appearance of conforming parts, then flags deviations and localizes suspicious regions to support the quality inspector.", "يصعب تعلم العيوب البصرية النادرة باستخدام المصنفات الخاضعة للإشراف. يتعلم QualiVision AI المظهر الطبيعي للقطع المطابقة، ثم يكشف الانحرافات ويحدد المناطق المشبوهة لمساعدة مراقب الجودة."),
    role: t("Ma contribution : interface opérateur et visualisation des anomalies (cartes de chaleur).", "My contribution: operator interface and anomaly visualization (heatmaps).", "مساهمتي: واجهة المشغل وعرض مناطق الشذوذ (الخرائط الحرارية)."),
    detail: [
      [t("Corpus et protocole", "Dataset and protocol", "البيانات والبروتوكول"), t("MVTec AD : 1 832 images de cinq familles (bouteilles, câbles, capsules, écrous, vis), dont 640 en test, et 476 masques de référence. Quinze expériences sur Tesla T4 avec Anomalib ; apprentissage sur images conformes et seuils calibrés sur un ensemble distinct.", "MVTec AD: 1,832 images from five categories (bottles, cables, capsules, metal nuts and screws), including 640 test images, and 476 reference masks. Fifteen experiments on Tesla T4 using Anomalib; learning from conforming images and threshold calibration on a separate set.", "MVTec AD: 1832 صورة لخمس فئات (قنينات وكابلات وكبسولات وصواميل وبراغي)، منها 640 للاختبار و476 قناعاً مرجعياً. 15 تجربة على Tesla T4 باستخدام Anomalib، مع التدريب على الصور المطابقة ومعايرة العتبات على مجموعة منفصلة.")],
      [t("Benchmark et sélection", "Benchmark and selection", "المقارنة واختيار النموذج"), t("PatchCore, PaDiM et EfficientAD évalués sur les mêmes partitions. PatchCore est retenu avec 94,15 % de score composite macro (moyenne AUROC image, AUROC pixel et F1 image), devant PaDiM (87,65 %) et EfficientAD (86,69 %).", "PatchCore, PaDiM and EfficientAD evaluated on the same partitions. PatchCore is selected with a 94.15% macro composite score (mean image AUROC, pixel AUROC and image F1), ahead of PaDiM (87.65%) and EfficientAD (86.69%).", "تم تقييم PatchCore وPaDiM وEfficientAD على نفس تقسيمات البيانات. تم اختيار PatchCore بنتيجة مركبة 94.15% (متوسط AUROC للصورة والبكسل وF1 للصورة)، متقدماً على PaDiM (87.65%) وEfficientAD (86.69%).")],
      [t("Prototype local et traçabilité", "Local prototype and traceability", "النموذج المحلي والتتبع"), t("Une interface web reliée à FastAPI, cinq modèles PatchCore via Anomalib/PyTorch et un historique SQLite. Les images, scores, seuils et décisions humaines sont associés aux lots ; export CSV. La démonstration HTTP fournie séparément est une simulation de traçabilité, sans inférence IA.", "A web interface connected to FastAPI, five PatchCore models via Anomalib/PyTorch and SQLite inspection history. Images, scores, thresholds and human decisions are linked to batches; CSV export. The separately supplied HTTP demo simulates traceability without AI inference.", "واجهة ويب مرتبطة بـ FastAPI وخمسة نماذج PatchCore عبر Anomalib/PyTorch وسجل SQLite. ترتبط الصور والدرجات والعتبات والقرارات البشرية بدفعات الإنتاج مع تصدير CSV. العرض التجريبي HTTP المنفصل يحاكي التتبع دون استدلال ذكاء اصطناعي.")]
    ],
    goals: [
      t("Apprendre à reconnaître la normalité sans exemples de défauts à l’entraînement.", "Learn normality without defect examples during training.", "تعلم الحالة الطبيعية دون أمثلة للعيوب في التدريب."),
      t("Détecter et localiser des anomalies inconnues ; comparer les performances de trois méthodes.", "Detect and localize unseen anomalies; compare three methods.", "كشف وتحديد الشذوذ غير المعروف ومقارنة ثلاث طرق."),
      t("Assister la décision humaine et assurer la traçabilité des inspections.", "Support human decisions and inspection traceability.", "دعم القرار البشري وضمان تتبع عمليات الفحص.")
    ],
    feat: [
      t("Score d’anomalie et seuil par catégorie ; carte de chaleur pour l’examen visuel.", "Anomaly score and category-specific threshold; heatmap for visual review.", "درجة شذوذ وعتبة لكل فئة وخريطة حرارية للمراجعة البصرية."),
      t("Interface opérateur : image, produit, lot, poste, résultat et décision humaine.", "Operator interface: image, product, batch, station, result and human decision.", "واجهة المشغل: الصورة والمنتج والدفعة والمحطة والنتيجة والقرار البشري."),
      t("Historique des inspections et export CSV.", "Inspection history and CSV export.", "سجل الفحوصات وتصدير CSV.")
    ],
    arch: [
      t("Image de la pièce", "Part image", "صورة القطعة"),
      t("Prétraitement", "Preprocessing", "المعالجة الأولية"),
      "PatchCore / Anomalib",
      t("Score + carte", "Score + map", "الدرجة والخريطة"),
      t("Revue opérateur", "Operator review", "مراجعة المشغل"),
      "SQLite / CSV"
    ],
    tech: ["Computer Vision", "Python", "PyTorch", "Anomalib", "PatchCore", "PaDiM", "EfficientAD", "MVTec AD", "FastAPI", "SQLite"],
    steps: [
      ["done", t("Audit, partitionnement et calibration du corpus.", "Dataset audit, partitioning and calibration.", "تدقيق البيانات وتقسيمها ومعايرتها.")],
      ["done", t("Comparaison des trois modèles sur cinq familles.", "Comparison of three models on five categories.", "مقارنة ثلاثة نماذج على خمس فئات.")],
      ["done", t("Prototype local et essais fonctionnels documentés.", "Local prototype and documented functional tests.", "النموذج المحلي والاختبارات الوظيفية الموثقة.")],
      ["todo", t("Validation indépendante et qualification industrielle.", "Independent validation and industrial qualification.", "التحقق المستقل والتأهيل الصناعي.")]
    ],
    results: [
      t("PatchCore : AUROC image 96,23 %, AUROC pixel 98,08 %, F1 image 88,16 % ; score composite macro 94,15 % (ce n’est pas une accuracy).", "PatchCore: image AUROC 96.23%, pixel AUROC 98.08%, image F1 88.16%; macro composite score 94.15% (not accuracy).", "PatchCore: AUROC للصورة 96.23% وللبكسل 98.08%، وF1 للصورة 88.16%؛ نتيجة مركبة 94.15% (ليست دقة التصنيف)."),
      t("391 défauts détectés sur 476 : rappel global 82,14 %. 19 fausses alertes sur 164 pièces conformes (11,59 %).", "391 of 476 defects detected: overall recall 82.14%. 19 false alarms on 164 conforming parts (11.59%).", "تم كشف 391 من أصل 476 عيباً: استدعاء إجمالي 82.14%، و19 إنذاراً خاطئاً على 164 قطعة مطابقة (11.59%)."),
      t("Limite : rappel de 44,54 % sur les vis ; contrôle humain et validation indépendante indispensables.", "Limitation: 44.54% recall on screws; human review and independent validation remain essential.", "الحدود: استدعاء 44.54% للبراغي؛ المراجعة البشرية والتحقق المستقل ضروريان."),
      t("Essai fonctionnel sur une bouteille suspecte : 176,99 ms d’inférence observés sur un essai isolé, sans garantie de cadence industrielle.", "Functional test on a suspicious bottle: 176.99 ms observed inference time in one isolated test, not an industrial throughput guarantee.", "اختبار وظيفي لقنينة مشبوهة: زمن استدلال 176.99 مللي ثانية في اختبار منفرد، دون ضمان سرعة الإنتاج الصناعي.")
    ],
    planned: [
      t("Validation sur lots indépendants", "Independent batch validation", "التحقق على دفعات مستقلة"),
      t("Recalibration des vis", "Screw threshold recalibration", "إعادة معايرة عتبة البراغي"),
      t("Qualification de la latence cible", "Target latency qualification", "تأهيل زمن الاستجابة المستهدف")
    ],
    links: {github:"https://github.com/krhazoua/QualiVision-AI"},
    images
  };
  const i = window.PROJECTS.findIndex(p => p.id === projet.id);
  if (i < 0) {
    window.PROJECTS.unshift(projet);
    return;
  }
  const ancien = window.PROJECTS[i];
  // Conserve les autres propriétés, liens et images existants ; évite les doublons.
  // Les cinq images sélectionnées remplacent les deux graphiques proposés auparavant
  // dans la galerie ; les autres images déjà présentes sont conservées.
  const selectedNames = new Set(images.map(m => m.src.split("/").pop()));
  const oldProposals = new Set(["benchmark-modeles.webp", "rappel-par-famille.webp"]);
  const previous = (Array.isArray(ancien.images) ? ancien.images : []).filter(m => {
    if (!m || typeof m.src !== "string") return false;
    const name = m.src.split("/").pop();
    return !selectedNames.has(name) && !oldProposals.has(name);
  });
  const galerie = [...images, ...previous];
  window.PROJECTS[i] = {
    ...ancien, ...projet,
    links: {...(ancien.links || {}), ...projet.links},
    images: images
  };
})();
;(() => {
  const projets = window.PROJECTS;
  const id = "projet-industriel";

  if (!Array.isArray(projets) || projets.some(p => p.id === id)) return;

  projets.push({
    id,
    status: "progress",
    title: [
      "Nouveau projet industriel",
      "New industrial project",
      "مشروع صناعي جديد"
    ],
    tag: [
      "Projet industriel en cours de développement.",
      "Industrial project under development.",
      "مشروع صناعي قيد التطوير."
    ],
    context: [
      "Plus de détails prochainement.",
      "More details coming soon.",
      "المزيد من التفاصيل قريباً."
    ]
  });
})();
