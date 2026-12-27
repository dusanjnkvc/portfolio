export type Lang = 'en' | 'de' | 'sk' | 'sr';

export const languageNames: { id: Lang; label: string; short: string }[] = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'de', label: 'Deutsch', short: 'DE' },
  { id: 'sk', label: 'Slovenčina', short: 'SK' },
  { id: 'sr', label: 'Srpski', short: 'SR' },
];

const en = {
  meta: {
    title: 'Dušan Janković — Logistics Engineering & Digital Solutions',
    description: 'Automotive logistics, warehouse planning and technical project leadership. Explore Dušan Janković’s engineering experience and independent software project LogEN.',
  },
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', approach: 'Interactive lab', expertise: 'Expertise', contact: 'Contact' },
  ui: { explore: 'Explore my work', experience: 'View my experience', resume: 'Download résumé', linkedin: 'Connect on LinkedIn', menu: 'Open navigation', close: 'Close', theme: 'Change theme', light: 'Light', dark: 'Dark', language: 'Language', details: 'View project', back: 'Back to projects', skip: 'Skip to content', project: 'Engineering project', technologies: 'Tools & competencies', responsibilities: 'My responsibilities', overview: 'Project overview', approach: 'Technical approach', results: 'Documented scope' },
  hero: {
    eyebrow: 'LOGISTICS ENGINEERING × DIGITAL INNOVATION',
    roles: ['Senior Internal Logistics Engineer', 'Technical Project Leader', 'Warehouse Optimization Specialist', 'Logistics Technology Developer'],
    statement: 'Engineering smarter logistics through optimized material flows, intelligent warehouse design, and practical digital innovation.',
    location: 'Based in Trnava, Slovakia',
    scroll: 'Discover the work',
    discipline: 'From the shop floor to the digital workspace.',
  },
  about: {
    kicker: '01 / THE ENGINEER',
    title: 'Operational insight.\nEngineering precision.',
    body: [
      'I connect the realities of automotive production with the structure of logistics engineering. My background spans warehouse operations, material planning, internal logistics and technical project leadership.',
      'From storage layouts to cross-functional coordination, I focus on solutions that people can put to work. Electrical and computer science training also shapes how I approach digital tools — including my independent project, LogEN.',
    ],
    stats: [{ value: '2018', label: 'Automotive logistics since' }, { value: '03', label: 'Project countries in my CV' }, { value: '05', label: 'Languages listed in my CV' }, { value: '01', label: 'Self made tools' }],
    portraitCaption: 'Dušan Janković · Engineer & project leader',
  },
  experience: {
    kicker: '02 / CAREER PATH',
    title: 'Experience built\nwhere logistics happens.',
    intro: 'A progression from operational logistics to engineering design and technical project leadership.',
    sourceNote: "Work experience aligned with the updated CV and LinkedIn profile.",
    roles: [
      { id: 'vertiv', company: 'SEGULA Technologies · Vertiv', title: 'Logistic Engineer', date: 'Aug 2026 — Present', bullets: ['Internal Logistics Engineer / Flow Specialist at Vertiv.', 'Nové Mesto nad Váhom, Slovakia · Hybrid.'], tags: ['Internal logistics', 'Material flow', 'Supply Chain Optimization'] },
      { id: 'segula-kragujevac', company: 'SEGULA Technologies', title: 'Logistics Engineer / Technical project leader', date: 'Feb 2025 — Sep 2026', bullets: ['Kragujevac, Serbia · On-site.', 'Technical project leadership, team management, and logistics process coordination.', 'Material-flow design, manpower and headcount planning, and packaging control.'], tags: ['Project leadership', 'Material flow', 'Headcount planning'] },
      { id: 'segula-eisenach', company: 'SEGULA Technologies · Opel', title: 'Internal Logistics Engineer / Flow Specialist', date: 'Jan 2023 — Jan 2025', bullets: ['Opel Eisenach, Germany · Hybrid.', 'Warehouse surface and storage capacity calculations.', 'AutoCAD storage layout design, material-flow engineering, and parts/packaging planning.'], tags: ['AutoCAD', 'Warehouse design', 'Storage planning'] },
      { id: 'stellantis', company: 'Stellantis / PSA', title: 'Logistics Assistant', date: 'Jan 2020 — Jan 2023', bullets: ['Logistics team supervision and manpower coordination.', 'Inventory planning and tracking.', 'Operational logistics support in automotive production.'], tags: ['Team supervision', 'Inventory', 'Operations'] },
      { id: 'volkswagen', company: 'Volkswagen', title: 'Logistics Assistant', date: 'Oct 2018 — Jan 2020', bullets: ['Small-box logistics implementation.', 'Inventory tracking and material planning.'], tags: ['Small-box logistics', 'Material planning'] },
      { id: 'enigma', company: 'Enigma', title: 'IT Support Specialist', date: 'Dec 2017 — Oct 2018', bullets: ['IT service and customer support.', 'Software development.'], tags: ['IT support', 'Software development'] },
    ],
  },
  projects: {
    kicker: '03 / SELECTED ENGINEERING WORK',
    title: 'Different plants.\nOne systems mindset.',
    intro: "Automotive and industrial logistics assignments across Slovakia, Germany and Serbia. Explore the responsibilities and engineering focus behind each project.",
    items: [
      { id: 'volkswagen', company: 'Volkswagen', location: 'Bratislava, Slovakia' },
      { id: 'opel', company: 'Opel', location: 'Eisenach, Germany' },
      { id: 'stellantis', company: 'Stellantis', location: 'Kragujevac, Serbia' },
      { id: 'vertiv', company: 'Vertiv', location: 'Nové Mesto nad Váhom, Slovakia' },
    ],
  },
  logen: {
    kicker: '04 / ENGINEERING MEETS SOFTWARE',
    title: 'Engineering experience, turned into software.',
    body: 'An independently developed logistics engineering application, bringing my operational experience and software-building interests into the same workspace.',
    status: 'Independent project · feature status to be confirmed',
    disclaimer: 'Illustrative interface concept. These are not screenshots of LogEN. The capabilities shown below are planned concepts pending confirmation of the implemented feature set.',
    tabs: [
      { label: 'Capacity', title: 'Make storage decisions visible.', description: 'Concept for pallet and rack capacity calculations, ground storage planning and space-utilization analysis.' },
      { label: 'Layout', title: 'Connect calculations to space.', description: 'Concept for warehouse layout planning, CAD-based workflows and material-consumption calculations.' },
      { label: '3D view', title: 'Explore the plan in context.', description: 'Concept for interactive warehouse visualization, 3D layout viewing and logistics decision support.' },
    ],
    planned: ['Storage & capacity planning', 'Layout & CAD workflows', 'Interactive & 3D visualization'],
    cta: 'Discuss LogEN',
  },
  approach: { kicker: '05 / INTERACTIVE ENGINEERING LAB', title: 'Explore my\nengineering approach.', body: 'A small, fictional warehouse. Select racks, switch layers and follow a material route to explore how storage, movement and space work together.' },
  warehouse: {
    racks: 'Racks', flow: 'Material flow', zones: 'Zones', play: 'Play route', pause: 'Pause route', reset: 'Reset view', title: 'Concept warehouse', concept: 'Fictional engineering demonstration with simulated data. Not LogEN or a customer facility.', select: 'Select a rack to inspect it', selected: 'Selected rack', capacity: 'Capacity', utilization: 'Utilization', receiving: 'Receiving', storage: 'Storage', dispatch: 'Dispatch', flowHelp: 'A clear route connects receiving, storage and dispatch. In practice, flow must be assessed against the actual operation.', rackHelp: 'Rack capacity connects storage positions with the space available. The values here are simulated.', zoneHelp: 'Zones give each activity a defined place. Their relationship influences travel and material handling.', rack: 'Rack', pallets: 'pallet positions', simulation: 'SIMULATED DATA',
  },
  expertise: {
    kicker: '06 / CORE COMPETENCIES', title: 'A practical,\nconnected skill set.',
    categories: [
      { title: 'Logistics engineering', skills: ['Internal logistics', 'Warehouse design', 'Material-flow engineering', 'Capacity calculations', 'Storage planning', 'Packaging planning', 'Lean logistics', 'Headcount planning and management'] },
      { title: 'Software & technology', skills: ['AutoCAD', 'WMS', 'SAP', 'Microsoft Office / Excel', 'Software development'] },
      { title: 'Project & operations', skills: ['Technical project leadership', 'Team coordination', 'Headcount planning', 'Process improvement', 'Operational problem solving'] },
      { title: 'Languages', skills: ['English', 'German', 'Slovak', 'Serbian', 'Romanian'] },
    ],
    languageNote: 'Languages are listed as in the CV. No proficiency levels or certifications are implied.',
  },
  education: { kicker: '07 / EDUCATION', title: 'A technical foundation.', items: [{ degree: 'Engineer of Electrical and Computer Science', school: 'VPSKP · Blace, Serbia', date: '2013 — 2016' }, { degree: 'Computer Technician', school: 'Technical School · Negotin, Serbia', date: '2009 — 2013' }] },
  contact: { kicker: 'LET’S CONNECT', title: 'Let’s engineer\nsomething better.', body: 'Open to discussing engineering opportunities, warehouse optimization, logistics technology, and international projects.', country: 'Slovakia · Serbia · International collaboration', linkedin: 'Connect on LinkedIn', resume: 'Download résumé', email: 'Send an email' },
  footer: { tagline: 'Engineering logistics. Connecting systems.', concept: 'All warehouse diagrams are illustrative.', top: 'Back to top' },
};

export type Content = typeof en;

const de: Content = {
  meta: { title: 'Dušan Janković — Logistikengineering & digitale Lösungen', description: 'Automobillogistik, Lagerplanung und technische Projektleitung. Entdecken Sie die Engineering-Erfahrung von Dušan Janković und sein unabhängiges Softwareprojekt LogEN.' },
  nav: { about: 'Über mich', experience: 'Erfahrung', projects: 'Projekte', approach: 'Interaktives Labor', expertise: 'Kompetenzen', contact: 'Kontakt' },
  ui: { explore: 'Meine Projekte entdecken', experience: 'Berufserfahrung ansehen', resume: 'Lebenslauf herunterladen', linkedin: 'Auf LinkedIn vernetzen', menu: 'Navigation öffnen', close: 'Schließen', theme: 'Darstellung wechseln', light: 'Hell', dark: 'Dunkel', language: 'Sprache', details: 'Projekt ansehen', back: 'Zurück zu den Projekten', skip: 'Zum Inhalt springen', project: 'Engineering-Projekt', technologies: 'Werkzeuge & Kompetenzen', responsibilities: 'Meine Aufgaben', overview: 'Projektübersicht', approach: 'Technischer Ansatz', results: 'Dokumentierter Umfang' },
  hero: { eyebrow: 'LOGISTIKENGINEERING × DIGITALE INNOVATION', roles: ['Senior-Ingenieur für interne Logistik', 'Technischer Projektleiter', 'Spezialist für Lageroptimierung', 'Entwickler für Logistiktechnologie'], statement: 'Intelligentere Logistik durch optimierte Materialflüsse, durchdachte Lagerplanung und praxisnahe digitale Innovation.', location: 'Standort Trnava, Slowakei', scroll: 'Die Arbeit entdecken', discipline: 'Von der Fertigung zum digitalen Arbeitsplatz.' },
  about: { kicker: '01 / DER INGENIEUR', title: 'Operative Erfahrung.\nPräzises Engineering.', body: ['Ich verbinde die Anforderungen der Automobilproduktion mit strukturiertem Logistikengineering. Mein Hintergrund umfasst Lagerbetrieb, Materialplanung, interne Logistik und technische Projektleitung.', 'Von Lagerlayouts bis zur bereichsübergreifenden Koordination konzentriere ich mich auf praktisch einsetzbare Lösungen. Meine Ausbildung in Elektrotechnik und Informatik prägt auch die Entwicklung digitaler Werkzeuge — darunter mein unabhängiges Projekt LogEN.'], stats: [{ value: '2018', label: 'In der Automobillogistik seit' }, { value: '03', label: 'Projektländer laut Lebenslauf' }, { value: '05', label: 'Sprachen im Lebenslauf' }, { value: '01', label: 'Selbstentwickelte Tools' }], portraitCaption: 'Dušan Janković · Ingenieur & Projektleiter' },
  experience: {
    kicker: '02 / BERUFLICHER WEG', title: 'Erfahrung dort,\nwo Logistik stattfindet.', intro: 'Von der operativen Logistik über die technische Planung bis zur technischen Projektleitung.', sourceNote: "Berufserfahrung abgestimmt mit dem aktualisierten Lebenslauf und LinkedIn-Profil.",
    roles: [
      { id: 'vertiv', company: 'SEGULA Technologies · Vertiv', title: 'Logistikingenieur', date: 'Aug. 2026 — heute', bullets: ['Ingenieur für interne Logistik / Materialflussspezialist bei Vertiv.', 'Nové Mesto nad Váhom, Slowakei · Hybrid.'], tags: ['Interne Logistik', 'Materialfluss', 'Lieferkettenoptimierung'] },
      { id: 'segula-kragujevac', company: 'SEGULA Technologies', title: 'Logistikingenieur / Technischer Projektleiter', date: 'Feb. 2025 — Sep. 2026', bullets: ['Kragujevac, Serbien · Vor Ort.', 'Technische Projektleitung, Teamführung und Koordination von Logistikprozessen.', 'Materialflussplanung, Personal- und Kapazitätsplanung sowie Verpackungskontrolle.'], tags: ['Projektleitung', 'Materialfluss', 'Personalplanung'] },
      { id: 'segula-eisenach', company: 'SEGULA Technologies · Opel', title: 'Ingenieur für interne Logistik / Materialflussspezialist', date: 'Jan. 2023 — Jan. 2025', bullets: ['Opel Eisenach, Deutschland · Hybrid.', 'Berechnung von Lagerflächen und Lagerkapazitäten.', 'Lagerlayoutplanung mit AutoCAD, Materialflussengineering sowie Teile- und Verpackungsplanung.'], tags: ['AutoCAD', 'Lagerplanung', 'Lagerkonzepte'] },
      { id: 'stellantis', company: 'Stellantis / PSA', title: 'Logistikassistent', date: 'Jan. 2020 — Jan. 2023', bullets: ['Führung des Logistikteams und Koordination des Personaleinsatzes.', 'Bestandsplanung und -verfolgung.', 'Unterstützung der operativen Logistik in der Automobilproduktion.'], tags: ['Teamführung', 'Bestände', 'Operative Logistik'] },
      { id: 'volkswagen', company: 'Volkswagen', title: 'Logistikassistent', date: 'Okt. 2018 — Jan. 2020', bullets: ['Implementierung der Kleinbehälterlogistik.', 'Bestandsverfolgung und Materialplanung.'], tags: ['Kleinbehälterlogistik', 'Materialplanung'] },
      { id: 'enigma', company: 'Enigma', title: 'IT-Support-Spezialist', date: 'Dez. 2017 — Okt. 2018', bullets: ['IT-Service und Kundensupport.', 'Softwareentwicklung.'], tags: ['IT-Support', 'Softwareentwicklung'] },
    ],
  },
  projects: {
    kicker: '03 / AUSGEWÄHLTE ENGINEERING-PROJEKTE', title: 'Verschiedene Werke.\nEin systemischer Blick.', intro: "Logistikprojekte in der Automobilindustrie und Industrie in der Slowakei, Deutschland und Serbien. Entdecken Sie Aufgaben und Engineering-Schwerpunkte der Projekte.",
    items: [
      { id: 'volkswagen', company: 'Volkswagen', location: 'Bratislava, Slowakei' },
      { id: 'opel', company: 'Opel', location: 'Eisenach, Deutschland' },
      { id: 'stellantis', company: 'Stellantis', location: 'Kragujevac, Serbien' },
      { id: 'vertiv', company: 'Vertiv', location: 'Nové Mesto nad Váhom, Slowakei' },
    ],
  },
  logen: { kicker: '04 / ENGINEERING TRIFFT SOFTWARE', title: 'Engineering-Erfahrung wird Software.', body: 'Eine unabhängig entwickelte Anwendung für Logistikengineering, die meine operative Erfahrung und mein Interesse an Softwareentwicklung zusammenführt.', status: 'Unabhängiges Projekt · Funktionsumfang noch zu bestätigen', disclaimer: 'Illustratives Oberflächenkonzept. Dies sind keine Screenshots von LogEN. Die unten gezeigten Fähigkeiten sind geplante Konzepte; der implementierte Funktionsumfang muss noch bestätigt werden.', tabs: [{ label: 'Kapazität', title: 'Lagerentscheidungen sichtbar machen.', description: 'Konzept für Paletten- und Regalkapazitätsberechnungen, Bodenlagerplanung und Flächennutzungsanalysen.' }, { label: 'Layout', title: 'Berechnungen mit Raum verbinden.', description: 'Konzept für Lagerlayoutplanung, CAD-basierte Abläufe sowie Material- und Verbrauchsberechnungen.' }, { label: '3D-Ansicht', title: 'Den Plan im Zusammenhang erkunden.', description: 'Konzept für interaktive Lagervisualisierung, 3D-Layoutansichten und logistische Entscheidungsunterstützung.' }], planned: ['Lager- & Kapazitätsplanung', 'Layout- & CAD-Abläufe', 'Interaktive & 3D-Visualisierung'], cta: 'Über LogEN sprechen' },
  approach: { kicker: '05 / INTERAKTIVES ENGINEERING-LABOR', title: 'Meinen Engineering-\nAnsatz erkunden.', body: 'Ein kleines, fiktives Lager. Wählen Sie Regale, wechseln Sie Ebenen und folgen Sie einer Materialroute, um das Zusammenspiel von Lagerung, Bewegung und Fläche zu entdecken.' },
  warehouse: { racks: 'Regale', flow: 'Materialfluss', zones: 'Zonen', play: 'Route starten', pause: 'Route pausieren', reset: 'Ansicht zurücksetzen', title: 'Konzeptlager', concept: 'Fiktive Engineering-Demonstration mit simulierten Daten. Weder LogEN noch eine Kundenanlage.', select: 'Ein Regal zur Prüfung auswählen', selected: 'Ausgewähltes Regal', capacity: 'Kapazität', utilization: 'Auslastung', receiving: 'Wareneingang', storage: 'Lagerung', dispatch: 'Versand', flowHelp: 'Eine klare Route verbindet Wareneingang, Lagerung und Versand. In der Praxis muss der Fluss anhand des tatsächlichen Betriebs bewertet werden.', rackHelp: 'Die Regalkapazität verbindet Lagerplätze mit der verfügbaren Fläche. Die Werte hier sind simuliert.', zoneHelp: 'Zonen weisen jeder Tätigkeit einen festen Ort zu. Ihre Anordnung beeinflusst Wege und Materialhandhabung.', rack: 'Regal', pallets: 'Palettenplätze', simulation: 'SIMULIERTE DATEN' },
  expertise: { kicker: '06 / KERNKOMPETENZEN', title: 'Praxisnah.\nVernetzt. Vielseitig.', categories: [{ title: 'Logistikengineering', skills: ['Interne Logistik', 'Lagerplanung', 'Materialflussengineering', 'Kapazitätsberechnungen', 'Lagerkonzepte', 'Verpackungsplanung', 'Lean Logistics', 'Personalplanung und -management'] }, { title: 'Software & Technologie', skills: ['AutoCAD', 'WMS', 'SAP', 'Microsoft Office / Excel', 'Softwareentwicklung'] }, { title: 'Projekte & Betrieb', skills: ['Technische Projektleitung', 'Teamkoordination', 'Personalplanung', 'Prozessverbesserung', 'Operative Problemlösung'] }, { title: 'Sprachen', skills: ['Englisch', 'Deutsch', 'Slowakisch', 'Serbisch', 'Rumänisch'] }], languageNote: 'Die Sprachen entsprechen dem Lebenslauf. Es werden keine Sprachniveaus oder Zertifikate behauptet.' },
  education: { kicker: '07 / AUSBILDUNG', title: 'Ein technisches Fundament.', items: [{ degree: 'Ingenieur für Elektrotechnik und Informatik', school: 'VPSKP · Blace, Serbien', date: '2013 — 2016' }, { degree: 'Computertechniker', school: 'Technische Schule · Negotin, Serbien', date: '2009 — 2013' }] },
  contact: { kicker: 'KONTAKT AUFNEHMEN', title: 'Gemeinsam bessere\nLösungen entwickeln.', body: 'Offen für Gespräche über Engineering-Positionen, Lageroptimierung, Logistiktechnologie und internationale Projekte.', country: 'Slowakei · Serbien · Internationale Zusammenarbeit', linkedin: 'Auf LinkedIn vernetzen', resume: 'Lebenslauf herunterladen', email: 'E-Mail senden' },
  footer: { tagline: 'Logistik gestalten. Systeme verbinden.', concept: 'Alle Lagerdiagramme dienen der Veranschaulichung.', top: 'Zurück nach oben' },
};

const sk: Content = {
  meta: { title: 'Dušan Janković — Logistické inžinierstvo a digitálne riešenia', description: 'Automobilová logistika, plánovanie skladov a technické vedenie projektov. Spoznajte inžinierske skúsenosti Dušana Jankovića a jeho nezávislý softvérový projekt LogEN.' },
  nav: { about: 'O mne', experience: 'Skúsenosti', projects: 'Projekty', approach: 'Interaktívne laboratórium', expertise: 'Kompetencie', contact: 'Kontakt' },
  ui: { explore: 'Preskúmať moju prácu', experience: 'Pozrieť skúsenosti', resume: 'Stiahnuť životopis', linkedin: 'Spojiť sa na LinkedIne', menu: 'Otvoriť navigáciu', close: 'Zavrieť', theme: 'Zmeniť vzhľad', light: 'Svetlý', dark: 'Tmavý', language: 'Jazyk', details: 'Pozrieť projekt', back: 'Späť na projekty', skip: 'Preskočiť na obsah', project: 'Inžiniersky projekt', technologies: 'Nástroje a kompetencie', responsibilities: 'Moje zodpovednosti', overview: 'Prehľad projektu', approach: 'Technický prístup', results: 'Zdokumentovaný rozsah' },
  hero: { eyebrow: 'LOGISTICKÉ INŽINIERSTVO × DIGITÁLNE INOVÁCIE', roles: ['Senior inžinier internej logistiky', 'Technický vedúci projektu', 'Špecialista na optimalizáciu skladov', 'Vývojár logistických technológií'], statement: 'Inteligentnejšia logistika vďaka optimalizovaným materiálovým tokom, premyslenému návrhu skladov a praktickým digitálnym inováciám.', location: 'Pôsobím v Trnave na Slovensku', scroll: 'Spoznajte moju prácu', discipline: 'Od výrobnej haly po digitálne pracovisko.' },
  about: { kicker: '01 / INŽINIER', title: 'Prevádzkové skúsenosti.\nInžinierska presnosť.', body: ['Spájam realitu automobilovej výroby so systematickým logistickým inžinierstvom. Moje skúsenosti zahŕňajú skladové operácie, plánovanie materiálu, internú logistiku a technické vedenie projektov.', 'Od skladových dispozícií po koordináciu medzi oddeleniami sa sústreďujem na riešenia využiteľné v praxi. Vzdelanie v elektrotechnike a informatike ovplyvňuje aj môj prístup k digitálnym nástrojom vrátane nezávislého projektu LogEN.'], stats: [{ value: '2018', label: 'V automobilovej logistike od' }, { value: '03', label: 'Krajiny projektov v životopise' }, { value: '05', label: 'Jazyky uvedené v životopise' }, { value: '01', label: 'Vlastné nástroje' }], portraitCaption: 'Dušan Janković · Inžinier a vedúci projektov' },
  experience: {
    kicker: '02 / PROFESIJNÁ CESTA', title: 'Skúsenosti priamo\nv prostredí logistiky.', intro: 'Od prevádzkovej logistiky cez inžiniersky návrh až po technické vedenie projektov.', sourceNote: "Pracovné skúsenosti zosúladené s aktualizovaným životopisom a profilom na LinkedIne.",
    roles: [
      { id: 'vertiv', company: 'SEGULA Technologies · Vertiv', title: 'Logistický inžinier', date: 'Aug 2026 — súčasnosť', bullets: ['Inžinier internej logistiky / Špecialista na materiálové toky vo Vertive.', 'Nové Mesto nad Váhom, Slovensko · Hybridne.'], tags: ['Interná logistika', 'Materiálový tok', 'Optimalizácia dodávateľského reťazca'] },
      { id: 'segula-kragujevac', company: 'SEGULA Technologies', title: 'Logistický inžinier / Technický vedúci projektu', date: 'Feb 2025 — sep 2026', bullets: ['Kragujevac, Srbsko · Na mieste.', 'Technické vedenie projektov, riadenie tímu a koordinácia logistických procesov.', 'Návrh materiálových tokov, personálne plánovanie a kontrola obalov.'], tags: ['Vedenie projektov', 'Materiálový tok', 'Personálne plánovanie'] },
      { id: 'segula-eisenach', company: 'SEGULA Technologies · Opel', title: 'Inžinier internej logistiky / Špecialista na materiálové toky', date: 'Jan 2023 — jan 2025', bullets: ['Opel Eisenach, Nemecko · Hybridne.', 'Výpočty skladových plôch a kapacity.', 'Návrh skladových dispozícií v AutoCADe, materiálové toky a plánovanie obalov a dielov.'], tags: ['AutoCAD', 'Návrh skladov', 'Plánovanie skladovania'] },
      { id: 'stellantis', company: 'Stellantis / PSA', title: 'Asistent logistiky', date: 'Jan 2020 — jan 2023', bullets: ['Dohľad nad logistickým tímom a koordinácia pracovných síl.', 'Plánovanie a sledovanie zásob.', 'Podpora prevádzkovej logistiky v automobilovej výrobe.'], tags: ['Vedenie tímu', 'Zásoby', 'Prevádzka'] },
      { id: 'volkswagen', company: 'Volkswagen', title: 'Asistent logistiky', date: 'Okt 2018 — jan 2020', bullets: ['Zavádzanie logistiky malých boxov.', 'Sledovanie zásob a plánovanie materiálu.'], tags: ['Logistika malých boxov', 'Plánovanie materiálu'] },
      { id: 'enigma', company: 'Enigma', title: 'Špecialista IT podpory', date: 'Dec 2017 — okt 2018', bullets: ['IT servis a zákaznícka podpora.', 'Vývoj softvéru.'], tags: ['IT podpora', 'Vývoj softvéru'] },
    ],
  },
  projects: {
    kicker: '03 / VYBRANÉ INŽINIERSKE PROJEKTY', title: 'Rôzne závody.\nJeden systémový pohľad.', intro: "Logistické projekty v automobilovom a priemyselnom prostredí na Slovensku, v Nemecku a Srbsku. Spoznajte zodpovednosti a inžinierske zameranie projektov.",
    items: [
      { id: 'volkswagen', company: 'Volkswagen', location: 'Bratislava, Slovensko' },
      { id: 'opel', company: 'Opel', location: 'Eisenach, Nemecko' },
      { id: 'stellantis', company: 'Stellantis', location: 'Kragujevac, Srbsko' },
      { id: 'vertiv', company: 'Vertiv', location: 'Nové Mesto nad Váhom, Slovensko' },
    ],
  },
  logen: { kicker: '04 / INŽINIERSTVO A SOFTVÉR', title: 'Inžinierske skúsenosti pretavené do softvéru.', body: 'Nezávisle vyvíjaná aplikácia pre logistické inžinierstvo, ktorá spája moje prevádzkové skúsenosti a záujem o tvorbu softvéru.', status: 'Nezávislý projekt · stav funkcií sa má potvrdiť', disclaimer: 'Ilustračný koncept rozhrania. Nejde o snímky aplikácie LogEN. Zobrazené možnosti sú plánované koncepty, kým sa nepotvrdí rozsah implementovaných funkcií.', tabs: [{ label: 'Kapacita', title: 'Zviditeľniť rozhodnutia o skladovaní.', description: 'Koncept výpočtov kapacity paliet a regálov, plánovania podlahového skladovania a analýzy využitia priestoru.' }, { label: 'Dispozícia', title: 'Prepojiť výpočty s priestorom.', description: 'Koncept plánovania skladových dispozícií, CAD pracovných postupov a výpočtov materiálu a spotreby.' }, { label: '3D pohľad', title: 'Preskúmať plán v súvislostiach.', description: 'Koncept interaktívnej vizualizácie skladu, 3D zobrazenia dispozície a podpory logistického rozhodovania.' }], planned: ['Plánovanie skladovania a kapacity', 'Dispozície a CAD postupy', 'Interaktívna a 3D vizualizácia'], cta: 'Porozprávajme sa o LogEN' },
  approach: { kicker: '05 / INTERAKTÍVNE INŽINIERSKE LABORATÓRIUM', title: 'Preskúmajte môj\ninžiniersky prístup.', body: 'Malý fiktívny sklad. Vyberte regály, prepínajte vrstvy a sledujte trasu materiálu, aby ste spoznali súvislosti medzi skladovaním, pohybom a priestorom.' },
  warehouse: { racks: 'Regály', flow: 'Materiálový tok', zones: 'Zóny', play: 'Spustiť trasu', pause: 'Pozastaviť trasu', reset: 'Obnoviť pohľad', title: 'Koncepčný sklad', concept: 'Fiktívna inžinierska ukážka so simulovanými údajmi. Nejde o LogEN ani zákaznícky závod.', select: 'Vyberte regál na preskúmanie', selected: 'Vybraný regál', capacity: 'Kapacita', utilization: 'Využitie', receiving: 'Príjem', storage: 'Skladovanie', dispatch: 'Expedícia', flowHelp: 'Jasná trasa spája príjem, skladovanie a expedíciu. V praxi sa tok musí posudzovať podľa skutočnej prevádzky.', rackHelp: 'Kapacita regálu prepája skladové pozície s dostupným priestorom. Uvedené hodnoty sú simulované.', zoneHelp: 'Zóny určujú miesto každej činnosti. Ich vzájomná poloha ovplyvňuje presuny a manipuláciu s materiálom.', rack: 'Regál', pallets: 'paletových miest', simulation: 'SIMULOVANÉ ÚDAJE' },
  expertise: { kicker: '06 / HLAVNÉ KOMPETENCIE', title: 'Praktické a\nprepojené zručnosti.', categories: [{ title: 'Logistické inžinierstvo', skills: ['Interná logistika', 'Návrh skladov', 'Návrh materiálových tokov', 'Kapacitné výpočty', 'Plánovanie skladovania', 'Plánovanie obalov', 'Štíhla logistika', 'Personálne plánovanie a riadenie'] }, { title: 'Softvér a technológie', skills: ['AutoCAD', 'WMS', 'SAP', 'Microsoft Office / Excel', 'Vývoj softvéru'] }, { title: 'Projekty a prevádzka', skills: ['Technické vedenie projektov', 'Koordinácia tímu', 'Personálne plánovanie', 'Zlepšovanie procesov', 'Riešenie prevádzkových problémov'] }, { title: 'Jazyky', skills: ['Angličtina', 'Nemčina', 'Slovenčina', 'Srbčina', 'Rumunčina'] }], languageNote: 'Jazyky sú uvedené podľa životopisu. Neuvádzajú sa úrovne znalostí ani certifikáty.' },
  education: { kicker: '07 / VZDELANIE', title: 'Technický základ.', items: [{ degree: 'Inžinier elektrotechniky a informatiky', school: 'VPSKP · Blace, Srbsko', date: '2013 — 2016' }, { degree: 'Počítačový technik', school: 'Technická škola · Negotin, Srbsko', date: '2009 — 2013' }] },
  contact: { kicker: 'SPOJME SA', title: 'Tvorme spolu\nlepšie riešenia.', body: 'Rád sa porozprávam o inžinierskych príležitostiach, optimalizácii skladov, logistických technológiách a medzinárodných projektoch.', country: 'Slovensko · Srbsko · Medzinárodná spolupráca', linkedin: 'Spojiť sa na LinkedIne', resume: 'Stiahnuť životopis', email: 'Poslať e-mail' },
  footer: { tagline: 'Navrhujem logistiku. Prepájam systémy.', concept: 'Všetky skladové schémy sú ilustračné.', top: 'Späť hore' },
};

const sr: Content = {
  meta: { title: 'Dušan Janković — Logističko inženjerstvo i digitalna rešenja', description: 'Automobilska logistika, planiranje skladišta i tehničko vođenje projekata. Upoznajte inženjersko iskustvo Dušana Jankovića i njegov nezavisni softverski projekat LogEN.' },
  nav: { about: 'O meni', experience: 'Iskustvo', projects: 'Projekti', approach: 'Interaktivna laboratorija', expertise: 'Kompetencije', contact: 'Kontakt' },
  ui: { explore: 'Istražite moj rad', experience: 'Pogledajte iskustvo', resume: 'Preuzmite biografiju', linkedin: 'Povežimo se na LinkedInu', menu: 'Otvorite navigaciju', close: 'Zatvorite', theme: 'Promenite izgled', light: 'Svetlo', dark: 'Tamno', language: 'Jezik', details: 'Pogledajte projekat', back: 'Nazad na projekte', skip: 'Pređite na sadržaj', project: 'Inženjerski projekat', technologies: 'Alati i kompetencije', responsibilities: 'Moje odgovornosti', overview: 'Pregled projekta', approach: 'Tehnički pristup', results: 'Dokumentovani obim' },
  hero: { eyebrow: 'LOGISTIČKO INŽENJERSTVO × DIGITALNE INOVACIJE', roles: ['Viši inženjer interne logistike', 'Tehnički vođa projekta', 'Specijalista za optimizaciju skladišta', 'Razvojni inženjer logističkih tehnologija'], statement: 'Pametnija logistika kroz optimizovane tokove materijala, promišljen dizajn skladišta i praktične digitalne inovacije.', location: 'Trnava, Slovačka', scroll: 'Upoznajte moj rad', discipline: 'Od proizvodnog pogona do digitalnog radnog prostora.' },
  about: { kicker: '01 / INŽENJER', title: 'Operativno iskustvo.\nInženjerska preciznost.', body: ['Povezujem stvarne potrebe automobilske proizvodnje sa sistematičnim logističkim inženjerstvom. Moje iskustvo obuhvata skladišne operacije, planiranje materijala, internu logistiku i tehničko vođenje projekata.', 'Od rasporeda skladišta do koordinacije različitih timova, usmeren sam na rešenja koja se primenjuju u praksi. Obrazovanje u elektrotehnici i računarstvu oblikuje i moj pristup digitalnim alatima, uključujući nezavisni projekat LogEN.'], stats: [{ value: '2018', label: 'U automobilskoj logistici od' }, { value: '03', label: 'Zemlje projekata iz biografije' }, { value: '05', label: 'Jezici navedeni u biografiji' }, { value: '01', label: 'Sopstveni alati' }], portraitCaption: 'Dušan Janković · Inženjer i vođa projekata' },
  experience: {
    kicker: '02 / PROFESIONALNI PUT', title: 'Iskustvo tamo\ngde logistika živi.', intro: 'Od operativne logistike, preko inženjerskog projektovanja, do tehničkog vođenja projekata.', sourceNote: "Radno iskustvo usklađeno sa ažuriranom biografijom i LinkedIn profilom.",
    roles: [
      { id: 'vertiv', company: 'SEGULA Technologies · Vertiv', title: 'Logistički inženjer', date: 'Avg 2026 — danas', bullets: ['Inženjer interne logistike / Specijalista za tokove materijala u Vertivu.', 'Nové Mesto nad Váhom, Slovačka · Hibridno.'], tags: ['Interna logistika', 'Tok materijala', 'Optimizacija lanca snabdevanja'] },
      { id: 'segula-kragujevac', company: 'SEGULA Technologies', title: 'Logistički inženjer / Tehnički vođa projekta', date: 'Feb 2025 — sep 2026', bullets: ['Kragujevac, Srbija · Na lokaciji.', 'Tehničko vođenje projekata, upravljanje timom i koordinacija logističkih procesa.', 'Projektovanje tokova materijala, planiranje radne snage i kontrola ambalaže.'], tags: ['Vođenje projekata', 'Tok materijala', 'Planiranje zaposlenih'] },
      { id: 'segula-eisenach', company: 'SEGULA Technologies · Opel', title: 'Inženjer interne logistike / Specijalista za tokove materijala', date: 'Jan 2023 — jan 2025', bullets: ['Opel Eisenach, Nemačka · Hibridno.', 'Proračuni skladišnih površina i kapaciteta.', 'Projektovanje skladišnog rasporeda u AutoCAD-u, tokovi materijala i planiranje ambalaže i delova.'], tags: ['AutoCAD', 'Dizajn skladišta', 'Planiranje skladištenja'] },
      { id: 'stellantis', company: 'Stellantis / PSA', title: 'Asistent logistike', date: 'Jan 2020 — jan 2023', bullets: ['Nadzor logističkog tima i koordinacija radne snage.', 'Planiranje i praćenje zaliha.', 'Podrška operativnoj logistici u automobilskoj proizvodnji.'], tags: ['Vođenje tima', 'Zalihe', 'Operacije'] },
      { id: 'volkswagen', company: 'Volkswagen', title: 'Asistent logistike', date: 'Okt 2018 — jan 2020', bullets: ['Uvođenje logistike malih kutija.', 'Praćenje zaliha i planiranje materijala.'], tags: ['Logistika malih kutija', 'Planiranje materijala'] },
      { id: 'enigma', company: 'Enigma', title: 'Specijalista IT podrške', date: 'Dec 2017 — okt 2018', bullets: ['IT servis i korisnička podrška.', 'Razvoj softvera.'], tags: ['IT podrška', 'Razvoj softvera'] },
    ],
  },
  projects: {
    kicker: '03 / ODABRANI INŽENJERSKI PROJEKTI', title: 'Različite fabrike.\nJedan sistemski pristup.', intro: "Automobilski i industrijski logistički projekti u Slovačkoj, Nemačkoj i Srbiji. Upoznajte odgovornosti i inženjerski fokus svakog projekta.",
    items: [
      { id: 'volkswagen', company: 'Volkswagen', location: 'Bratislava, Slovačka' },
      { id: 'opel', company: 'Opel', location: 'Eisenach, Nemačka' },
      { id: 'stellantis', company: 'Stellantis', location: 'Kragujevac, Srbija' },
      { id: 'vertiv', company: 'Vertiv', location: 'Nové Mesto nad Váhom, Slovačka' },
    ],
  },
  logen: { kicker: '04 / SPOJ INŽENJERSTVA I SOFTVERA', title: 'Inženjersko iskustvo pretočeno u softver.', body: 'Nezavisno razvijana aplikacija za logističko inženjerstvo, koja spaja moje operativno iskustvo i interesovanje za razvoj softvera.', status: 'Nezavisni projekat · status funkcija treba potvrditi', disclaimer: 'Ilustrativni koncept interfejsa. Ovo nisu snimci aplikacije LogEN. Prikazane mogućnosti su planirani koncepti dok se ne potvrdi obim implementiranih funkcija.', tabs: [{ label: 'Kapacitet', title: 'Učiniti odluke o skladištenju vidljivim.', description: 'Koncept proračuna kapaciteta paleta i regala, planiranja podnog skladištenja i analize iskorišćenosti prostora.' }, { label: 'Raspored', title: 'Povezati proračune sa prostorom.', description: 'Koncept planiranja skladišnog rasporeda, CAD radnih tokova i proračuna materijala i potrošnje.' }, { label: '3D prikaz', title: 'Istražiti plan u celini.', description: 'Koncept interaktivne vizualizacije skladišta, 3D pregleda rasporeda i podrške logističkom odlučivanju.' }], planned: ['Planiranje skladištenja i kapaciteta', 'Raspored i CAD radni tokovi', 'Interaktivna i 3D vizualizacija'], cta: 'Razgovarajmo o LogEN-u' },
  approach: { kicker: '05 / INTERAKTIVNA INŽENJERSKA LABORATORIJA', title: 'Istražite moj\ninženjerski pristup.', body: 'Malo, izmišljeno skladište. Izaberite regale, menjajte slojeve i pratite materijalnu rutu da istražite kako skladištenje, kretanje i prostor funkcionišu zajedno.' },
  warehouse: { racks: 'Regali', flow: 'Tok materijala', zones: 'Zone', play: 'Pokrenite rutu', pause: 'Pauzirajte rutu', reset: 'Resetujte prikaz', title: 'Koncept skladišta', concept: 'Izmišljena inženjerska demonstracija sa simuliranim podacima. Nije LogEN niti pogon klijenta.', select: 'Izaberite regal za pregled', selected: 'Izabrani regal', capacity: 'Kapacitet', utilization: 'Iskorišćenost', receiving: 'Prijem', storage: 'Skladištenje', dispatch: 'Otprema', flowHelp: 'Jasna ruta povezuje prijem, skladištenje i otpremu. U praksi se tok mora proceniti prema stvarnoj operaciji.', rackHelp: 'Kapacitet regala povezuje skladišne pozicije sa dostupnim prostorom. Vrednosti su ovde simulirane.', zoneHelp: 'Zone određuju mesto za svaku aktivnost. Njihov odnos utiče na putanje i rukovanje materijalom.', rack: 'Regal', pallets: 'paletnih mesta', simulation: 'SIMULIRANI PODACI' },
  expertise: { kicker: '06 / KLJUČNE KOMPETENCIJE', title: 'Praktična i\npovezana znanja.', categories: [{ title: 'Logističko inženjerstvo', skills: ['Interna logistika', 'Projektovanje skladišta', 'Projektovanje tokova materijala', 'Proračuni kapaciteta', 'Planiranje skladištenja', 'Planiranje ambalaže', 'Lean logistika', 'Planiranje i upravljanje radnom snagom'] }, { title: 'Softver i tehnologije', skills: ['AutoCAD', 'WMS', 'SAP', 'Microsoft Office / Excel', 'Razvoj softvera'] }, { title: 'Projekti i operacije', skills: ['Tehničko vođenje projekata', 'Koordinacija tima', 'Planiranje broja zaposlenih', 'Unapređenje procesa', 'Rešavanje operativnih problema'] }, { title: 'Jezici', skills: ['Engleski', 'Nemački', 'Slovački', 'Srpski', 'Rumunski'] }], languageNote: 'Jezici su navedeni kao u biografiji. Nivoi znanja i sertifikati se ne podrazumevaju.' },
  education: { kicker: '07 / OBRAZOVANJE', title: 'Tehnička osnova.', items: [{ degree: 'Inženjer elektrotehnike i računarstva', school: 'VPSKP · Blace, Srbija', date: '2013 — 2016' }, { degree: 'Elektrotehničar računara', school: 'Tehnička škola · Negotin, Srbija', date: '2009 — 2013' }] },
  contact: { kicker: 'POVEŽIMO SE', title: 'Hajde da stvaramo\nbolja rešenja.', body: 'Otvoren sam za razgovor o inženjerskim prilikama, optimizaciji skladišta, logističkim tehnologijama i međunarodnim projektima.', country: 'Slovačka · Srbija · Međunarodna saradnja', linkedin: 'Povežimo se na LinkedInu', resume: 'Preuzmite biografiju', email: 'Pošaljite imejl' },
  footer: { tagline: 'Projektujem logistiku. Povezujem sisteme.', concept: 'Svi dijagrami skladišta su ilustrativni.', top: 'Nazad na vrh' },
};

export const content: Record<Lang, Content> = { en, de, sk, sr };



