export const comparisonSlugs = [
  "mac-diktierfunktion",
  "wispr-flow-alternative",
  "superwhisper-alternative",
  "sprecho-alternative",
  "voiceink-vs-witness",
  "macwhisper-alternative",
  "diktiersoftware-mac-dsgvo",
  "ki-spracherkennung",
] as const;

export type ComparisonSlug = (typeof comparisonSlugs)[number];

/**
 * English pages, in the order the page footer lists them. Empty until the first
 * one is written: the template exists first so that page is data only
 * (docs/seo/BACKLOG.md, item 2). A page lives under `/en/compare/<slug>` or
 * `/en/guides/<slug>`, whichever its `path` names.
 */
export const englishComparisonSlugs = [
  "best-dictation-apps-mac",
  "wispr-flow-alternatives",
  "mac-dictation",
  "dictation-missed-words",
  "wispr-flow-pricing",
  "is-wispr-flow-safe",
  "wispr-flow-vs-superwhisper",
] as const;

export type EnglishComparisonSlug = (typeof englishComparisonSlugs)[number];

export type ComparisonLocale = "de" | "en";

export type ComparisonSource = {
  id: string;
  title: string;
  publisher: string;
  url: string;
};

export type CitedCopy = {
  text: string;
  sources?: string[];
  /** Makes the first occurrence of `link.text` in `text` a link to another page of the site. */
  link?: { text: string; href: string };
};

export type ComparisonSection = {
  title: string;
  paragraphs: CitedCopy[];
  bullets?: CitedCopy[];
};

export type ComparisonFaq = {
  question: string;
  answer: string;
};

type PageFields = {
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  /** Substantive edit after the last source review. */
  editedIso?: string;
  /** Set only when this page was verified later than `comparisonUpdatedIso`. */
  updatedIso?: string;
  updatedLabel?: string;
  directAnswer: CitedCopy;
  /** Optional wording only. The free-download URL stays in the locale dictionary. */
  downloadCopy?: { label: string; note: string };
  table: {
    caption: string;
    headers: [string, string, string];
    rows: Array<[string, string, string]>;
  };
  sections: ComparisonSection[];
  verdict: CitedCopy;
  faqs: ComparisonFaq[];
  sources: ComparisonSource[];
};

/**
 * `locale` decides the page's chrome, its `lang`, its Open Graph locale and its
 * JSON-LD language. German is the default, so the pages written before English
 * existed need no field. An English page states its own check date: the shared
 * one is a German label.
 */
export type ComparisonPageData =
  | (PageFields & {
      locale?: "de";
      slug: ComparisonSlug;
      path: `/vergleich/${ComparisonSlug}`;
      /** The English version of this page, when there is one. */
      translation?: `/en/${"compare" | "guides"}/${EnglishComparisonSlug}`;
    })
  | (PageFields & {
      locale: "en";
      slug: EnglishComparisonSlug;
      path: `/en/${"compare" | "guides"}/${EnglishComparisonSlug}`;
      updatedIso: string;
      updatedLabel: string;
      /** The German version of this page, when there is one. */
      translation?: `/vergleich/${ComparisonSlug}`;
    });

export const comparisonUpdatedIso = "2026-10-01";
export const comparisonUpdatedLabel = "1. Oktober 2026";

const localSource: ComparisonSource = {
  id: "local-product",
  title: "Witness Produktseite und Produktstatus",
  publisher: "Witness",
  url: "/",
};

/** The same source for English pages. Exported because no English page exists yet to use it here. */
export const localSourceEn: ComparisonSource = {
  id: "local-product",
  title: "Witness product page",
  publisher: "Witness",
  url: "/en",
};

const wisprSources: ComparisonSource[] = [
  {
    id: "wispr-security",
    title: "Security and Compliance FAQ",
    publisher: "Wispr Flow",
    url: "https://docs.wisprflow.ai/articles/3467817258-security-and-compliance-faq",
  },
  {
    id: "wispr-languages",
    title: "Use Flow with multiple languages",
    publisher: "Wispr Flow",
    url: "https://docs.wisprflow.ai/articles/3191899797-use-flow-with-multiple-languages",
  },
  {
    id: "wispr-plans",
    title: "Plans and pricing",
    publisher: "Wispr Flow",
    url: "https://wisprflow.ai/pricing",
  },
  {
    id: "wispr-setup",
    title: "Setup guide",
    publisher: "Wispr Flow",
    url: "https://docs.wisprflow.ai/articles/3152211871-setup-guide",
  },
  {
    id: "wispr-privacy",
    title: "Dictation cloud storage and model training settings",
    publisher: "Wispr Flow",
    url: "https://docs.wisprflow.ai/articles/4709791908-understanding-privacy-mode-and-cloud-sync",
  },
  {
    id: "wispr-free",
    title: "Free tier weekly word cap and trial information",
    publisher: "Wispr Flow",
    url: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
  },
];

const wisprPlansDoc: ComparisonSource = {
  id: "wispr-plans-doc",
  title: "Flow plans and what's included",
  publisher: "Wispr Flow",
  url: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included",
};

const superwhisperSources: ComparisonSource[] = [
  {
    id: "super-pro",
    title: "Superwhisper Pro",
    publisher: "Superwhisper",
    url: "https://superwhisper.com/docs/get-started/sw-pro",
  },
  {
    id: "super-security",
    title: "Sensitive Data and Security",
    publisher: "Superwhisper",
    url: "https://superwhisper.com/docs/security/sensitive-data",
  },
  {
    id: "super-models",
    title: "Voice and language models",
    publisher: "Superwhisper",
    url: "https://superwhisper.com/models",
  },
  {
    id: "super-languages",
    title: "Language detection",
    publisher: "Superwhisper",
    url: "https://superwhisper.com/docs/common-issues/language-detection",
  },
  {
    id: "super-download",
    title: "Download and system requirements",
    publisher: "Superwhisper",
    url: "https://superwhisper.com/download",
  },
];

const sprechoSources: ComparisonSource[] = [
  {
    id: "sprecho-product",
    title: "Sprecho Produktseite",
    publisher: "Sprecho",
    url: "https://sprecho.ai/",
  },
  {
    id: "sprecho-pricing",
    title: "Preise",
    publisher: "Sprecho",
    url: "https://sprecho.ai/pricing",
  },
  {
    id: "sprecho-dpa",
    title: "Auftragsverarbeitungsvertrag (PDF)",
    publisher: "Sprecho",
    url: "https://sprecho.ai/Auftragsverarbeitungsvertrag-Sprecho.pdf",
  },
];

const voiceInkSources: ComparisonSource[] = [
  {
    id: "voiceink-product",
    title: "VoiceInk Produktseite und Preise",
    publisher: "VoiceInk",
    url: "https://tryvoiceink.com/",
  },
  {
    id: "voiceink-github",
    title: "VoiceInk Quellcode und README",
    publisher: "VoiceInk / GitHub",
    url: "https://github.com/Beingpax/VoiceInk",
  },
  {
    id: "voiceink-models",
    title: "AI Models",
    publisher: "VoiceInk",
    url: "https://tryvoiceink.com/docs/ai-models",
  },
  {
    id: "voiceink-terms",
    title: "Terms of Service",
    publisher: "VoiceInk",
    url: "https://tryvoiceink.com/terms",
  },
];

const macwhisperSources: ComparisonSource[] = [
  {
    id: "macwhisper-product",
    title: "MacWhisper Produktseite, Funktionen und Preise",
    publisher: "MacWhisper",
    url: "https://www.macwhisper.com/",
  },
  {
    id: "macwhisper-licensing",
    title: "Lizenz auf mehreren Geräten aktivieren",
    publisher: "MacWhisper Support",
    url: "https://docs.macwhisper.com/article/39-licensing",
  },
  {
    id: "macwhisper-docs",
    title: "MacWhisper Support-Dokumentation",
    publisher: "MacWhisper",
    url: "https://docs.macwhisper.com/",
  },
];

const appleSources: ComparisonSource[] = [
  {
    id: "apple-dictation",
    title: "Diktieren von Nachrichten und Dokumenten auf dem Mac",
    publisher: "Apple Support",
    url: "https://support.apple.com/de-de/guide/mac-help/mh40584/26/mac/26",
  },
  {
    id: "apple-privacy",
    title: "Siri, Diktierfunktion & Datenschutz",
    publisher: "Apple",
    url: "https://www.apple.com/de/legal/privacy/data/de/ask-siri-dictation/",
  },
  {
    id: "gdpr",
    title: "Verordnung (EU) 2016/679, insbesondere Artikel 4 und 28",
    publisher: "EUR-Lex",
    url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679",
  },
];

const spokenlySources: ComparisonSource[] = [
  {
    id: "spokenly-pricing",
    title: "Dictation App Pricing: Free & Pro Plans",
    publisher: "Spokenly",
    url: "https://spokenly.app/pricing",
  },
];

const fluidVoiceSources: ComparisonSource[] = [
  {
    id: "fluidvoice-product",
    title: "FluidVoice: free open source voice-to-text for macOS",
    publisher: "Altic",
    url: "https://fluidvoice.com/",
  },
];

const macParakeetSources: ComparisonSource[] = [
  {
    id: "macparakeet-product",
    title: "MacParakeet: local dictation and meeting recording for Mac",
    publisher: "MacParakeet",
    url: "https://macparakeet.com/",
  },
];

/** The English-language Apple Support page, for English pages. */
const appleDictationEn: ComparisonSource = {
  id: "apple-dictation-en",
  title: "Dictate messages and documents on Mac",
  publisher: "Apple Support",
  url: "https://support.apple.com/guide/mac-help/mh40584/mac",
};

const wispr: ComparisonPageData = {
  slug: "wispr-flow-alternative",
  path: "/vergleich/wispr-flow-alternative",
  eyebrow: "Wispr-Flow-Alternative",
  title: "Witness oder Wispr Flow? Lokalität ist die eigentliche Entscheidung",
  metaTitle: "Wispr-Flow-Alternative ohne Cloud und Konto | Witness",
  description:
    "Wispr Flow verarbeitet Diktate in den USA, Pro kostet $144 im Jahr. Witness rechnet auf deinem Mac, ohne Konto, für €99 einmal. 13 Tage gratis testen.",
  directAnswer: {
    text: "Die kurze Antwort: Witness ist die passende Wispr-Flow-Alternative, wenn Diktatinhalte den Mac nicht verlassen sollen. Wispr Flow beschreibt sich in der eigenen Dokumentation als Cloud-Dienst, der Kundendaten in den USA verarbeitet und speichert; der Satz, den du diktierst, geht zur Erkennung dorthin. Dazu verlangt die Einrichtung ein Konto, und Pro kostet $144 im Jahr. Witness rechnet auf dem eigenen Apple-Silicon-Mac, kommt ohne Produktkonto aus und kostet €99 einmal. Flow deckt dafür Windows, iPhone und Android mit ab.",
    sources: ["wispr-security", "wispr-languages", "local-product"],
  },
  table: {
    caption: "Die wichtigsten Unterschiede auf einen Blick",
    headers: ["Kriterium", "Witness", "Wispr Flow"],
    rows: [
      ["Inhaltsverarbeitung", "Lokal auf Apple Silicon", "Cloud-SaaS; Verarbeitung und Speicherung in den USA"],
      ["Plattformen", "macOS 14.4+, Apple Silicon", "macOS, Windows, iOS und Android"],
      ["Sprachwahl", "Angekreuzte Sprachen, eine je Diktat; vier end-to-end gemessen", "100+ Sprachen; Erkennung zu Sitzungsbeginn, eine je Segment"],
      ["Markierung unsicherer Stellen", "Zeichen in der Menüleiste, Prüfansicht mit Originalton und Rohtranskript", "Nicht öffentlich dokumentiert"],
      ["Konto", "Kein Produktkonto vorgesehen", "Anmeldung erforderlich"],
      ["Preis", "€99 lebenslang oder €49/Jahr", "Free; Pro $15/Monat oder $12/Monat bei jährlicher Zahlung ($144/Jahr)"],
    ],
  },
  sections: [
    {
      title: "Was „lokal“ und „Cloud“ hier konkret bedeuten",
      paragraphs: [
        {
          text: "Wispr Flow beschreibt sein Produkt selbst als vollständig cloudbasierte, mandantenfähige SaaS-Lösung ohne On-Premise-Variante. Laut Security FAQ liegen Infrastruktur, Datenverarbeitung und Speicherung in den USA; für Übermittlungen aus EU und Vereinigtem Königreich nennt der Anbieter Standardvertragsklauseln und einen Auftragsverarbeitungsvertrag. Das ist eine dokumentierte Architekturentscheidung, kein pauschales Sicherheitsurteil.",
          sources: ["wispr-security"],
        },
        {
          text: "Witness verfolgt den Gegenentwurf: Audio, Transkript, Wörterbuch und Inhalte der Ziel-App werden auf dem Mac verarbeitet. Audio bleibt standardmäßig nur für das aktuelle Diktat und eine mögliche Prüfung im Arbeitsspeicher. Netzwerkzugriffe für Aktivierung, Lizenz, Zahlung und Updates sind davon getrennt.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Auto-Erkennung oder selbst gewählte Sprachen",
      paragraphs: [
        {
          text: "Flow dokumentiert mehr als 100 unterstützte Sprachen und erkennt die Sprache am Anfang einer Diktatsitzung. Die offizielle Hilfeseite hält fest, dass ein Wechsel mitten im Satz dazu führen kann, dass das gesamte Segment in nur einer Sprache transkribiert wird. Wer viele Sprachen nutzt und Geräte wechselt, bekommt damit eine breite Abdeckung.",
          sources: ["wispr-languages"],
        },
        {
          text: "Auch Witness entscheidet sich pro Aufnahme für eine Sprache; gemischte Sätze kommen bei beiden Produkten gemischt heraus, und wir führen das deshalb nicht als Unterschied. Der Unterschied liegt darin, woher diese eine Sprache kommt und was danach passiert. Witness kennt dieselbe Größenordnung von 100 Sprachen, überlässt die Wahl aber dir: Du kreuzt an, welche du sprichst, und entschieden wird nur noch zwischen diesen. Wörter, die nach einer anderen deiner Sprachen aussehen, werden markiert. Für Deutsch, Englisch, Russisch und Ukrainisch ist der ganze Weg gemessen, von der Erkennung über die Textaufbereitung bis zu jeder Prüfmarkierung; bei den übrigen bleiben sprachabhängig kalibrierte Markierungen aus, statt zu raten. Begriffe und Eigennamen lassen sich im lokalen Wörterbuch hinterlegen.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Prüfen statt geglättete Unsicherheit zu übersehen",
      paragraphs: [
        {
          text: "Der besondere Fokus von Witness ist nicht eine behauptete höhere Trefferquote. Der Text steht sofort am Cursor, und Stellen, auf die du achten solltest, werden markiert: ein Zeichen in der Menüleiste, ein Klick öffnet sie. Dort kannst du den Originalton der Stelle erneut hören und das Rohtranskript sehen. Für eine entsprechende risikobasierte Markierung fanden wir in der öffentlichen Wispr-Flow-Dokumentation keinen Nachweis: nicht öffentlich dokumentiert.",
          sources: ["local-product", "wispr-security", "wispr-languages"],
        },
      ],
    },
    {
      title: "Konto, Preis und die praktische Wahl",
      paragraphs: [
        {
          text: "Wispr Flow setzt laut Setup-Anleitung eine Anmeldung voraus. Die Preisseite nennt Free für $0 sowie Pro für $15 pro Nutzer und Monat bei monatlicher oder $12 pro Monat bei jährlicher Zahlung ($144 pro Jahr). Für die meisten neuen Desktop-Einzelkonten dokumentiert Wispr inzwischen den Free-Tarif statt einer allgemeinen zeitlich begrenzten Pro-Testphase. Zwei getrennte Einstellungen regeln, was mit den Inhalten passiert: „Improve the model for everyone“ steuert die Nutzung für das Modelltraining, „Dictation Cloud Storage“ die Speicherung auf den Servern. Beide schalten die Verarbeitung in der Cloud nicht ab, sondern nur, was danach mit dem Text passiert.",
          sources: ["wispr-setup", "wispr-plans", "wispr-free", "wispr-privacy"],
        },
        {
          text: "Witness hat kein Produktkonto. Ein Lizenzschlüssel kommt per E-Mail; €99 als Einmalkauf oder €49 pro Jahr für zwei Macs. Wähle Wispr Flow für geräteübergreifenden Komfort auf Mac, Windows, iPhone und Android. Wähle Witness, wenn du einen Apple-Silicon-Mac nutzt, Inhaltsuploads vermeiden und markierte Stellen selbst prüfen willst.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Wenn du auf einem Apple-Silicon-Mac arbeitest und deine Diktate Inhalte enthalten, die das Gerät nicht verlassen sollen, nimm Witness. Einmal €99 statt $144 jedes Jahr, kein Konto, und Stellen, auf die du achten solltest, sind markiert. Wispr Flow bleibt die Wahl, wenn du dieselbe Oberfläche auf Windows, iPhone und Android brauchst. Einen Genauigkeitsvergleich behaupten wir nicht: Es gibt keinen veröffentlichten gemeinsamen Benchmark, der die beiden belastbar ordnet.",
    sources: ["wispr-security", "local-product"],
  },
  faqs: [
    {
      question: "Ist Wispr Flow eine Offline-Diktier-App?",
      answer: "Nein. Wispr Flow beschreibt sich offiziell als vollständig cloudbasierte SaaS-Lösung und nennt eine Internetverbindung als Voraussetzung.",
    },
    {
      question: "Wie gehen Witness und Wispr Flow mit Deutsch und Englisch in einem Satz um?",
      answer: "Beide unterstützen Deutsch und Englisch in einem Satz, und beide entscheiden sich pro Aufnahme für eine Sprache, und das ist kein Unterschied zwischen ihnen. Der Unterschied bei Witness: Du kreuzt vorher an, welche Sprachen überhaupt in Frage kommen, und ein Wort in einer Sprache, die du nicht angekreuzt hast, wird markiert.",
    },
    {
      question: "Gibt es eine Wispr-Flow-Alternative ohne Konto?",
      answer: "Ja. Witness braucht kein Produktkonto: Die Lizenz ist ein Schlüssel per E-Mail, und die Lizenzprüfung läuft offline auf dem Mac. Wispr Flow verlangt bei der Einrichtung eine Anmeldung. Witness kostet €99 einmal oder €49 im Jahr und lässt sich 13 Tage kostenlos testen, ohne Kreditkarte.",
    },
    {
      question: "Ist Witness bereits allgemein verfügbar?",
      answer: "Ja. Witness ist signiert, von Apple notarisiert und über /download erhältlich. Preis und Funktionen auf dieser Seite beschreiben die dort angebotene Version.",
    },
  ],
  sources: [localSource, ...wisprSources],
};

const superwhisper: ComparisonPageData = {
  slug: "superwhisper-alternative",
  path: "/vergleich/superwhisper-alternative",
  eyebrow: "Superwhisper-Alternative",
  title: "Witness oder Superwhisper? Zwei lokale Mac-Ansätze im Vergleich",
  metaTitle: "Superwhisper-Alternative für Mac | Witness",
  description:
    "Superwhisper und Witness im Quellenvergleich: lokale und Cloud-Modelle, Sprachen, Verifikation, Plattformen und Preise. Stand Oktober 2026.",
  directAnswer: {
    text: "Die kurze Antwort: Superwhisper kann lokal arbeiten, und der kostenlose Tarif erlaubt nach Anbieterangabe unbegrenztes Diktat mit lokalen Whisper-Modellen. Witness ist dann die passendere Wahl, wenn nicht die Modellauswahl deine Frage ist, sondern was mit einem unsicher erkannten Wort passiert: Stellen, auf die du achten solltest, werden markiert, und das unveränderte Rohtranskript lässt sich mit einem Klick zeigen. Superwhisper bietet dafür mehr Modelle, mehr Plattformen und Dateitranskription.",
    sources: ["super-models", "super-download", "local-product"],
  },
  table: {
    caption: "Witness und Superwhisper im direkten Vergleich",
    headers: ["Kriterium", "Witness", "Superwhisper"],
    rows: [
      ["Verarbeitung", "Inhaltsverarbeitung lokal", "Vollständig lokal konfigurierbar; optionale Cloud-Modelle"],
      ["Plattformen", "Apple Silicon, macOS 14.4+", "macOS 13.3+, Windows 10+, iOS 18+, Android"],
      ["Sprachen", "100 Sprachen zum Ankreuzen; DE, EN, RU, UK gemessen", "Lokale Whisper-Modelle für 100+ Sprachen"],
      ["Markierung unsicherer Stellen", "Zeichen in der Menüleiste, Prüfansicht mit Originalton und Rohtranskript", "Nicht öffentlich dokumentiert"],
      ["Modellauswahl", "Bewusst kuratiert", "Lokale und Cloud-Sprach- sowie Textmodelle"],
      ["Preis", "€99 lebenslang oder €49/Jahr", "Free mit lokalen Modellen; Pro $8.49/Monat, $84.99/Jahr oder $249.99 lebenslang"],
    ],
  },
  sections: [
    {
      title: "Lokal ist bei Superwhisper eine Konfiguration",
      paragraphs: [
        {
          text: "Superwhisper dokumentiert eine vollständig lokale Konfiguration auf macOS: Ein lokales Sprachmodell plus lokales Textmodell kann Audio und Text auf dem Gerät halten. Ein reiner Transkriptionsmodus ist ebenfalls beschrieben. Gleichzeitig bietet das Produkt Cloud-Sprach- und Cloud-Textmodelle an. Deshalb sollte ein Vergleich nicht pauschal behaupten, Superwhisper sende Inhalte immer in die Cloud; entscheidend ist die gewählte Konfiguration.",
          sources: ["super-security", "super-models"],
        },
        {
          text: "Witness macht diese Grenze zur Produktvorgabe. Audio, Transkript, Wörterbuch und Ziel-App-Inhalte sollen lokal bleiben; das Audio wird nach Diktat und möglicher Prüfung aus dem Arbeitsspeicher verworfen. Aktivierung, Lizenzprüfung, Checkout und Updates können Netzwerkzugriffe nutzen, jedoch keine Inhaltsdaten.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Modellvielfalt gegen einen engeren Arbeitsablauf",
      paragraphs: [
        {
          text: "Superwhisper stellt viele lokale und Cloud-Modelle bereit. Die Modellseite nennt lokale Whisper-Varianten mit Unterstützung für mehr als 100 Sprachen sowie Offline-Nutzung. Das ist attraktiv, wenn du Hardware, Qualität, Geschwindigkeit und Anbieter selbst austarieren möchtest. Eine allgemeine Aussage, welches Modell genauer ist, lässt sich ohne denselben veröffentlichten Testkorpus nicht seriös treffen.",
          sources: ["super-models"],
        },
        {
          text: "Witness reduziert die Modellauswahl zugunsten eines festen Ablaufs: Hotkey, sprechen, der Text steht am Cursor, nur markierte Stellen prüfst du nach. Bei den Sprachen bleibt die Wahl bei dir: Du kreuzt aus 100 an, welche vorkommen, statt sie bei jedem Segment frei erraten zu lassen. Deutsch, Englisch, Russisch und Ukrainisch sind dabei end-to-end gemessen.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Der Unterschied liegt nach der Transkription",
      paragraphs: [
        {
          text: "Witness markiert Stellen, auf die du achten solltest, nachdem der Text am Cursor steht. Zu den markierten Stellen sind Rohtranskript und kurzer Originalton vorgesehen. Das verspricht keine fehlerfreie Erkennung; es macht bestimmte Fehlerklassen sichtbar. Eine vergleichbare, risikobasierte Markierung ist in den von uns geprüften öffentlichen Superwhisper-Dokumenten nicht öffentlich dokumentiert.",
          sources: ["local-product", "super-security", "super-models"],
        },
        {
          text: "Superwhisper dokumentiert automatische Spracherkennung und mögliche Fehlzuordnungen. Vokabular-Hinweise können helfen; kompatible Modelle können während einer Sitzung Sprachen wechseln. Eine vorab angekreuzte Sprachauswahl, die den erwarteten Raum bewusst begrenzt, ist dort nicht öffentlich dokumentiert.",
          sources: ["super-languages"],
        },
      ],
    },
    {
      title: "Geräte und Kosten",
      paragraphs: [
        {
          text: "Superwhisper läuft laut Downloadseite auf macOS ab 13.3, Windows ab 10 und iOS ab 18. Die Pro-Dokumentation nennt $8.49 monatlich, $84.99 jährlich oder $249.99 lebenslang. Eine persönliche Lizenz gilt auf beliebig vielen Mac- und Windows-Rechnern sowie auf eigenen iPhones und iPads.",
          sources: ["super-download", "super-pro"],
        },
        {
          text: "Witness zielt ausschließlich auf Apple Silicon mit macOS 14.4 oder neuer. Vorgesehen sind zwei Macs pro Lizenz, €99 lebenslang oder €49 jährlich. Superwhisper bietet damit mehr Gerätefreiheit und Konfigurationsbreite. Witness setzt dagegen auf weniger Optionen, eine feste lokale Datenschutzgrenze und die Markierung unsicherer Stellen.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "Fazit: Superwhisper ist kein bloßer Cloud-Gegner, sondern kann auf dem Mac vollständig lokal laufen. Seine Stärke ist Auswahl. Witness differenziert sich nicht durch erfundene Genauigkeitswerte, sondern durch den engeren zweisprachigen Workflow und die vorgesehene Verifikation riskanter Fragmente.",
    sources: ["super-security", "local-product"],
  },
  faqs: [
    {
      question: "Kann Superwhisper vollständig offline laufen?",
      answer: "Ja. Auf macOS dokumentiert Superwhisper eine vollständig lokale Konfiguration mit lokalem Sprach- und lokalem Textmodell.",
    },
    {
      question: "Warum dann Witness wählen?",
      answer: "Witness konzentriert sich auf eine selbst angekreuzte Sprachauswahl und die Markierung von Stellen, auf die man achten sollte, statt möglichst viele Modelle anzubieten.",
    },
    {
      question: "Welche App ist genauer?",
      answer: "Dafür gibt es keinen gemeinsamen, offiziell veröffentlichten Vergleichstest. Eine belastbare allgemeine Rangfolge wäre daher spekulativ.",
    },
  ],
  sources: [localSource, ...superwhisperSources],
};

const sprecho: ComparisonPageData = {
  slug: "sprecho-alternative",
  editedIso: "2026-12-20",
  path: "/vergleich/sprecho-alternative",
  eyebrow: "Sprecho-Alternative",
  downloadCopy: {
    label: "Witness für Mac herunterladen",
    note: "13 Tage kostenlos testen. Für Apple Silicon ab macOS 14.4.",
  },
  title: "Sprecho-Alternative für den Mac: Wo bleibt dein Diktat?",
  metaTitle: "Sprecho-Alternative: Diktat bleibt auf dem Mac | Witness",
  description:
    "Sprecho erkennt Sprache auf Servern in Deutschland oder den Niederlanden, Pro kostet €12,99 im Monat. Witness rechnet auf dem Mac, €99 einmal. 13 Tage gratis.",
  updatedIso: "2026-10-14",
  updatedLabel: "14. Oktober 2026",
  directAnswer: {
    text: "Du suchst eine Sprecho-Alternative, bei der dein Diktat auf dem Mac bleibt? Witness verarbeitet Sprache lokal. Sprecho nutzt dafür Server in Deutschland oder den Niederlanden und läuft auch auf Windows, Linux, iOS und Android. Wenn du auf dem Mac zum Beispiel „Zahlbar bis zum fünfzehnten Mai“ diktierst, kannst du nach dem Einfügen eine markierte Stelle öffnen und das Datum mit dem Originalton vergleichen.",
    sources: ["sprecho-product", "sprecho-dpa", "local-product"],
  },
  table: {
    caption: "Die dokumentierten Unterschiede",
    headers: ["Kriterium", "Witness", "Sprecho"],
    rows: [
      ["Inhaltsverarbeitung", "Lokal auf dem Mac", "Cloud; Spracherkennung in Deutschland und/oder den Niederlanden, Speicherung in Deutschland"],
      ["Plattformen", "Apple Silicon, macOS 14.4+", "Mac, Windows, Linux, iOS und Android"],
      ["Sprachen", "100 Sprachen zum Ankreuzen; DE, EN, RU, UK gemessen", "100+ Sprachen mit Auto-Erkennung"],
      ["Markierung unsicherer Stellen", "Zeichen in der Menüleiste, Prüfansicht mit Originalton und Rohtranskript", "Nicht öffentlich dokumentiert"],
      ["Vertragliche Ebene", "Keine Inhaltsverarbeitung im Auftrag vorgesehen", "AVV wird angeboten"],
      ["Preis", "€99 lebenslang oder €49/Jahr", "Free mit 2 000 Wörtern/Woche; Pro €12,99/Monat oder €10,99/Monat bei Jahreszahlung (€131,88)"],
    ],
  },
  sections: [
    {
      title: "EU-Cloud ist nicht dasselbe wie lokale Verarbeitung",
      paragraphs: [
        {
          text: "Sprecho beschreibt sich als DSGVO-orientierte Cloud-Anwendung mit Hosting in Deutschland beziehungsweise der EU. Der offizielle Auftragsverarbeitungsvertrag erklärt den Ablauf genauer: Audio wird vom Endgerät an Server übertragen, dort transkribiert und formatiert; auch Speicherung und Synchronisation von Nutzerdaten gehören zum Leistungsumfang. Laut Vertragsdokument werden Daten ausschließlich in Deutschland gespeichert; die kurzzeitige Spracherkennung kann auf Servern in Deutschland und/oder den Niederlanden laufen.",
          sources: ["sprecho-product", "sprecho-dpa"],
        },
        {
          text: "Das kann für Organisationen ein sinnvoll dokumentierbarer Cloud-Weg sein. Es ist aber technisch etwas anderes als Witness: Dort sollen Audio, Transkript, Wörterbuch und Ziel-App-Inhalte den Mac nicht verlassen. Das Audio bleibt standardmäßig nur für Diktat und mögliche Prüfung im Arbeitsspeicher.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "AVV und Datenschutz richtig einordnen",
      paragraphs: [
        {
          text: "Sprecho stellt einen Auftragsverarbeitungsvertrag bereit. Das ist keine Schwäche, sondern die passende vertragliche Ebene, wenn ein Anbieter personenbezogene Inhalte im Auftrag verarbeitet. Ob und wie ein Unternehmen diesen Vertrag abschließen und seine Nutzung dokumentieren muss, hängt vom konkreten Einsatz ab. Diese Seite gibt keine Rechtsberatung und erklärt keine Lösung pauschal für rechtskonform.",
          sources: ["sprecho-dpa"],
        },
        {
          text: "Witness soll keine Diktatinhalte im Auftrag empfangen. Deshalb ist für diese Inhaltsverarbeitung kein AVV mit Witness vorgesehen. Lizenzierung, Zahlung und Updates bleiben getrennte Verarbeitungsvorgänge und müssen transparent beschrieben werden. Auch lokale Software entbindet ein Unternehmen nicht von eigenen Pflichten beim Umgang mit personenbezogenen Daten.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Breite Plattformabdeckung oder fokussierter Mac-Ablauf",
      paragraphs: [
        {
          text: "Sprecho nennt Apps für Mac, Windows, Linux, iOS und Android. Persönliches Wörterbuch, Snippets, Stile sowie Notizen und Verlauf sind dokumentierte Funktionen. Die Produkt- und Preisseiten nennen mehr als 100 Sprachen mit automatischer Erkennung. Für Teams mit gemischten Geräten ist diese Breite ein klarer praktischer Vorteil.",
          sources: ["sprecho-product", "sprecho-pricing"],
        },
        {
          text: "Witness läuft nur auf Apple Silicon mit macOS 14.4 oder neuer. Die Sprachen kreuzt du selbst an, 100 stehen zur Wahl, und die angekreuzten grenzen den erwarteten Raum bewusst ein, statt ihn automatisch erkennen zu lassen. Deutsch, Englisch, Russisch und Ukrainisch sind end-to-end gemessen. Namen, Abkürzungen und Fachbegriffe landen in einem lokalen Wörterbuch; der fertige Text wird am Cursor eingesetzt.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Was nach dem Einfügen sichtbar wird",
      paragraphs: [
        {
          text: "Der Text steht sofort am Cursor. Witness markiert Stellen, auf die man achten sollte, mit einem Zeichen in der Menüleiste. Der Nutzer kann dort das kurze Audiofragment erneut anhören und das unveränderte Rohtranskript ansehen. Das ist keine Behauptung perfekter Erkennung, sondern eine Kontrollstufe für mögliche Folgen eines Fehlers.",
          sources: ["local-product"],
        },
        {
          text: "Eine entsprechende automatische Unsicherheits- oder Risikomarkierung fanden wir auf den geprüften öffentlichen Sprecho-Seiten nicht: nicht öffentlich dokumentiert. Sprecho dokumentiert stattdessen AI-Formatierung, Grammatikkorrektur, automatische Zeichensetzung und Entfernung von Füllwörtern. Wer solche Cloud-gestützte Glättung auf mehreren Plattformen will, bekommt einen anderen Schwerpunkt.",
          sources: ["sprecho-product", "sprecho-pricing"],
        },
      ],
    },
    {
      title: "Preis und Entscheidung",
      paragraphs: [
        {
          text: "Sprecho nennt auf der offiziellen Preisseite einen dauerhaft kostenlosen Tarif mit 2 000 Wörtern pro Woche, Rücksetzung montags um 00:00 UTC, und Pro für €12,99 pro Monat oder €10,99 pro Monat bei Jahreszahlung, abgerechnet mit €131,88 inklusive Mehrwertsteuer. Dazu eine 14-tägige Testphase ohne Kreditkarte. Witness kostet €99 als Einmalkauf oder €49 jährlich für zwei Macs. Nach vier Jahren Pro hast du €527 gezahlt und die Verarbeitung liegt weiterhin auf fremden Servern; bei Witness bleibt es bei den €99, und der Mac rechnet selbst. 13 Tage lassen sich kostenlos testen, ohne Konto.",
          sources: ["sprecho-pricing", "local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Wenn du auf einem Apple-Silicon-Mac arbeitest und regelmäßig Namen, Beträge oder Fristen diktierst, nimm Witness. Du zahlst €99 einmal statt €131,88 jedes Jahr, die Inhalte bleiben auf dem Gerät, und du siehst, wo die Erkennung unsicher war. Sprecho bleibt sinnvoll, wenn du dieselbe Oberfläche zusätzlich auf Windows, Linux, iOS und Android brauchst oder für die Inhaltsverarbeitung einen Auftragsverarbeitungsvertrag vorlegen musst.",
    sources: ["sprecho-dpa", "local-product"],
  },
  faqs: [
    {
      question: "Verarbeitet Sprecho Diktate ausschließlich auf dem Gerät?",
      answer: "Nein. Der offizielle AVV beschreibt die Übertragung des Audios an Server, die Spracherkennung in Deutschland und/oder den Niederlanden und die Speicherung in Deutschland.",
    },
    {
      question: "Ist eine EU-Cloud automatisch DSGVO-konform?",
      answer: "Nein, nicht automatisch. Standort und AVV sind relevante Bausteine; die rechtliche Bewertung hängt zusätzlich vom konkreten Zweck, den Daten und der Organisation ab.",
    },
    {
      question: "Welche Sprecho-Alternative läuft ohne Inhaltsupload?",
      answer: "Witness ist dafür konzipiert, Audio und Text auf dem Apple-Silicon-Mac zu verarbeiten.",
    },
    {
      question: "Gibt es eine Sprecho-Alternative ohne Monatsabo?",
      answer: "Ja. Witness kostet €99 einmal oder €49 im Jahr, beides für zwei Macs. Sprecho Pro kostet €12,99 im Monat oder €131,88 im Jahr. Witness lässt sich vorher 13 Tage kostenlos testen, ohne Kreditkarte.",
    },
    {
      question: "Brauche ich für Witness ein Benutzerkonto?",
      answer: "Nein. Die Lizenz ist ein Schlüssel per E-Mail, ein Produktkonto gibt es nicht. Die Lizenzprüfung läuft offline auf dem Mac.",
    },
  ],
  sources: [localSource, ...sprechoSources],
};

const voiceInk: ComparisonPageData = {
  slug: "voiceink-vs-witness",
  path: "/vergleich/voiceink-vs-witness",
  eyebrow: "VoiceInk vs. Witness",
  title: "VoiceInk oder Witness: Wie prüfst du dein Diktat?",
  metaTitle: "VoiceInk vs. Witness: Mac-Diktat, Preise und Testversionen",
  description:
    "VoiceInk ab $25 einmalig oder Witness mit Prüfansicht und Originalton? Vergleiche lokale Modelle, macOS-Versionen und kostenlose Testzeiten auf dem Mac.",
  updatedIso: "2026-12-13",
  updatedLabel: "13. Dezember 2026",
  downloadCopy: {
    label: "Witness 13 Tage kostenlos testen",
    note: "Apple Silicon · macOS 14.4 oder neuer. 3 Tage ohne E-Mail, weitere 10 mit kostenlosem Testschlüssel. Keine Kreditkarte, kein automatisches Abo.",
  },
  directAnswer: {
    text: "Beide Apps diktieren lokal auf dem Mac. VoiceInk kostet ab $25 einmalig und lässt dich gespeicherte Aufnahmen erneut abspielen. Witness fügt den Text sofort ein und weist dich auf Stellen hin, die du prüfen solltest. Dort kannst du direkt den Originalton anhören und das Rohtranskript vergleichen.",
    sources: ["voiceink-product", "voiceink-history", "local-product"],
  },
  table: {
    caption: "VoiceInk und Witness auf einen Blick",
    headers: ["Kriterium", "Witness", "VoiceInk"],
    rows: [
      ["Mac", "Apple Silicon, macOS 14.4 oder neuer", "macOS 15 oder neuer; für lokale Modelle empfiehlt VoiceInk Apple Silicon"],
      ["Diktat", "Nur lokal auf dem Mac", "Lokal oder auf Wunsch über einen Cloud-Anbieter"],
      ["Sprachen", "Whisper: 100 Sprachen. Parakeet: 25 europäische Sprachen", "Abhängig vom gewählten Sprachmodell"],
      ["Text prüfen", "Markierte Stelle nachhören und mit dem Rohtranskript vergleichen", "Gespeicherte Aufnahme im Verlauf abspielen oder erneut transkribieren"],
      ["Lizenz", "Kommerzielle App", "GPLv3-Quellcode; kommerzielle vorkompilierte App"],
      ["Kostenlos testen", "13 Tage ohne Kreditkarte", "7 Tage"],
      ["Preis", "€99 einmalig oder €49 pro Jahr für zwei persönliche Macs", "$25 / $39 / $49 einmalig für einen / zwei / drei Macs"],
    ],
  },
  sections: [
    {
      title: "Den Originalton direkt mit dem Text vergleichen",
      paragraphs: [
        {
          text: "Diktiere zum Beispiel: „Das Review ist am Donnerstag. Das Budget liegt bei 14.000 Euro.“ Der Text steht sofort am Cursor. Wenn Witness eine Stelle markiert, kannst du genau diesen Ausschnitt nachhören, ohne die ganze Aufnahme abzuspielen. So sieht die Prüfung aus. Ein Hinweis ist keine Garantie: Auch unmarkierter Text kann Fehler enthalten.",
          link: { text: "So sieht die Prüfung aus", href: "/#verifikation" },
          sources: ["local-product"],
        },
        {
          text: "VoiceInk zeigt dir im Verlauf die einzelnen Schritte der Transkription. Du kannst gespeicherte Aufnahmen erneut abspielen oder mit einem anderen Modus neu transkribieren. Eine automatische Markierung einzelner unsicherer Textstellen ist in den verlinkten VoiceInk-Quellen nicht öffentlich dokumentiert.",
          sources: ["voiceink-history", "voiceink-product", "voiceink-github"],
        },
      ],
    },
    {
      title: "Wann bleibt das Diktat auf dem Mac?",
      paragraphs: [
        {
          text: "Bei VoiceInk kannst du ein lokales Sprachmodell wie Whisper oder Parakeet nutzen. Wählst du stattdessen ein Cloud-Sprachmodell, geht die Aufnahme an den ausgewählten Anbieter. Die optionale Textverbesserung über einen Cloud-Dienst übermittelt das Transkript und gegebenenfalls den von dir freigegebenen Kontext.",
          sources: ["voiceink-product", "voiceink-models", "voiceink-terms"],
        },
        {
          text: "Witness verarbeitet Diktate ausschließlich auf dem Mac. Während des Diktats und der Prüfung bleibt der Ton im Arbeitsspeicher. Für Aktivierung, Lizenzprüfung und Updates braucht die App eine Verbindung, nicht für die Spracherkennung mit einem installierten Modell.",
          sources: ["local-product", "witness-terms"],
        },
      ],
    },
    {
      title: "Welche Sprachen stehen zur Wahl?",
      paragraphs: [
        {
          text: "Witness bietet vier lokale Modelle an. Die beiden Whisper-Modelle unterstützen alle 100 Sprachen von Witness, die beiden Parakeet-Modelle 25 europäische Sprachen. Du wählst aus, welche davon du sprichst. Für Deutsch, Englisch, Russisch und Ukrainisch haben wir den Ablauf von der Erkennung bis zu den Prüfhinweisen gemessen. In anderen Sprachen bleiben nicht kalibrierte Hinweise aus.",
          sources: ["local-product"],
        },
        {
          text: "Auch bei VoiceInk hängen die verfügbaren Sprachen vom Modell ab. Wenn du etwa zwischen Deutsch und Englisch wechselst, teste denselben Satz auf deinem eigenen Mac mit beiden Apps.",
          sources: ["voiceink-models"],
        },
      ],
    },
    {
      title: "Was kosten die Mac-Apps nach dem Test?",
      paragraphs: [
        {
          text: "VoiceInk kannst du 7 Tage kostenlos testen. Die fertige App kostet einmalig $25 für einen Mac, $39 für zwei oder $49 für drei. Der Quellcode steht unter der GPLv3. Wer die App selbst bauen möchte, findet die Anleitung auf GitHub.",
          sources: ["voiceink-product", "voiceink-github", "voiceink-terms"],
        },
        {
          text: "Über den Download auf dieser Seite testest du Witness 13 Tage kostenlos. Die ersten 3 Tage brauchst du keine E-Mail-Adresse. Gib danach in der App deine E-Mail-Adresse für einen kostenlosen Schlüssel ein, um 10 weitere Tage freizuschalten. Der Test endet von selbst. Wenn du weitermachen möchtest, zahlst du €49 pro Jahr oder einmalig €99 für die aktuelle Hauptversion. Beide Lizenzen gelten für zwei persönliche Macs.",
          sources: ["local-product", "witness-terms"],
        },
      ],
    },
  ],
  verdict: {
    text: "Wähle VoiceInk, wenn dir ein günstiger Einmalkauf, offener Quellcode oder die Wahl zwischen lokalen und Cloud-Modellen wichtig ist. Teste Witness, wenn du beim Korrekturlesen direkt zu einer markierten Stelle springen und deine eigenen Worte nachhören möchtest.",
    sources: ["voiceink-product", "voiceink-github", "local-product"],
  },
  faqs: [
    {
      question: "Geht der kostenlose Witness-Test in ein Abo über?",
      answer: "Nein. Der Download auf dieser Seite ist 13 Tage kostenlos und erfordert keine Kreditkarte. Das separate Einführungsangebot ist kostenpflichtig: €4,99 für die ersten 14 Tage ab Kauf, danach automatisch €49 pro Jahr, wenn du nicht bis zum Ende des 14. Tages kündigst.",
    },
    {
      question: "Laufen VoiceInk und Witness auf einem Intel-Mac?",
      answer: "Witness benötigt Apple Silicon und mindestens macOS 14.4. VoiceInk läuft ab macOS 15 auch auf Intel-Macs, empfiehlt dort aber die Transkription über einen Cloud-Anbieter.",
    },
    {
      question: "Ist VoiceInk Open Source?",
      answer: "Ja. Der Quellcode steht unter der GPLv3. Die fertig gebaute Mac-App verkauft VoiceInk mit einer kommerziellen Lizenz.",
    },
    {
      question: "Kann ich mit beiden Apps offline diktieren?",
      answer: "Ja, wenn die lokalen Modelle installiert sind. Bei VoiceInk wählst du dafür ein lokales Sprachmodell und schaltest die Textverbesserung aus oder nutzt sie ebenfalls lokal.",
    },
  ],
  sources: [
    localSource,
    ...voiceInkSources,
    {
      id: "voiceink-history",
      title: "Transcription History",
      publisher: "VoiceInk",
      url: "https://tryvoiceink.com/docs/transcription-history",
    },
    {
      id: "witness-terms",
      title: "Kostenloser Test, Lizenzen und Einführungsangebot (Abschnitte 3, 4 und 8)",
      publisher: "Witness",
      url: "/agb",
    },
  ],
};

// Rewritten 13.12.2026: since 0.6.29 Witness transcribes audio and video files
// and since 0.6.27 has a Notetaker, so the old thesis ("Witness does none of
// this") was false about our own product. Rule 5 of the backlog still holds:
// MacWhisper has a free version, so this page is corrected, not grown, and
// argues the check and the missing cloud switch, never the price.
const macwhisper: ComparisonPageData = {
  slug: "macwhisper-alternative",
  path: "/vergleich/macwhisper-alternative",
  eyebrow: "MacWhisper-Alternative",
  title: "MacWhisper-Alternative: Dateien und Diktat lokal, mit Hinweis auf Stellen zum Nachprüfen",
  metaTitle: "MacWhisper-Alternative: Dateien und Diktat lokal prüfen",
  description:
    "Witness transkribiert Audio- und Videodateien und diktiert in jede App, nur auf dem Mac. Stellen zum Nachprüfen hörst du direkt im Originalton nach.",
  updatedIso: "2026-12-13",
  updatedLabel: "13. Dezember 2026",
  directAnswer: {
    text: "Die kurze Antwort: Witness kann inzwischen beides, wofür viele MacWhisper nutzen. Seit Version 0.6.29 transkribiert es Audio- und Videodateien, und es diktiert in jede App. Beides läuft nur auf dem Mac, ohne Schalter für Cloud-Anbieter. Der Unterschied liegt danach: Witness markiert Stellen, die einen zweiten Blick verdienen, im Diktat wie im gespeicherten Transkript, und spielt dir genau diesen Ausschnitt im Originalton vor. MacWhisper bietet mehr Werkzeuge für große Mengen, etwa Stapelverarbeitung, YouTube-Links und Übersetzung, und kostet als Pro-Version €64 einmalig neben einer kostenlosen Version.",
    sources: ["local-product", "witness-files", "macwhisper-product"],
  },
  table: {
    caption: "MacWhisper und Witness auf einen Blick",
    headers: ["Kriterium", "Witness", "MacWhisper"],
    rows: [
      ["Schwerpunkt", "Diktat an den Cursor und Transkription von Audio- und Videodateien", "Transkription von Dateien, Meetings, Podcasts und YouTube; dazu systemweites Diktat"],
      ["Verarbeitung", "Nur lokal auf dem Mac; keine Cloud-Option für Inhalte", "Lokale Modelle; optional eigene API-Schlüssel für OpenAI, Anthropic, Google und weitere Anbieter"],
      ["Stellen zum Nachprüfen", "Markiert im Diktat und im gespeicherten Transkript; Ausschnitt im Originalton nachhören", "Nicht öffentlich dokumentiert"],
      ["Export", "Text, Markdown, Word, SRT-Untertitel", "Text, Markdown, PDF, HTML, Word, SRT und VTT"],
      ["Meetings", "Notetaker (Beta): lokales Transkript mit Sprecherzuordnung, erst nach deinem Start", "Automatische Aufnahme in Zoom, Teams, Webex und weiteren Apps; Sprechererkennung"],
      ["Sprachen", "Whisper: 100 Sprachen. Parakeet: 25 europäische Sprachen", "100 Sprachen laut Anbieter"],
      ["Geräte", "Zwei persönliche Macs, Apple Silicon, macOS 14.4 oder neuer", "Persönliche Lizenz, Richtwert drei Geräte"],
      ["Preis", "€99 einmalig oder €49 pro Jahr; 13 Tage kostenlos testen", "Kostenlose Version; Pro €64 einmalig mit lebenslangen Updates"],
    ],
  },
  sections: [
    {
      title: "Seit 0.6.29 transkribiert Witness auch Dateien",
      paragraphs: [
        {
          text: "Du wählst in Witness eine Audio- oder Videodatei aus oder ziehst sie ins Fenster. Das Sprachmodell, das du auch zum Diktieren nutzt, verarbeitet sie auf deinem Mac. Das fertige Transkript liegt unter den gespeicherten Transkripten, und du exportierst es als Text, Markdown, Word-Dokument oder SRT-Untertitel. Witness legt dabei keine Kopie der Aufnahme an: Zum Nachhören liest die App deine Originaldatei.",
          sources: ["witness-files", "witness-privacy"],
        },
        {
          text: "MacWhisper ist hier breiter aufgestellt: Stapelverarbeitung, überwachte Ordner, YouTube- und Podcast-Transkription, Übersetzung, VTT und PDF als zusätzliche Exportformate sowie Weitergabe an Notion, Zapier oder per Webhook. Wenn du jede Woche Dutzende Aufnahmen automatisch durchschleust, ist das ein echtes Argument für MacWhisper.",
          sources: ["macwhisper-product"],
        },
      ],
    },
    {
      title: "Der Unterschied liegt nach der Transkription",
      paragraphs: [
        {
          text: "Ein Transkript ist nur so viel wert wie dein Vertrauen in die eine Stelle, die du zitieren willst. Witness markiert Stellen, die einen zweiten Blick verdienen. Im Diktat steht der Text sofort am Cursor, und ein Zeichen in der Menüleiste führt dich zur markierten Stelle. Im gespeicherten Transkript einer Datei springst du direkt dorthin und hörst genau diesen Ausschnitt im Originalton, statt die ganze Aufnahme abzuspielen. Ein Hinweis ist keine Garantie: Auch unmarkierter Text kann Fehler enthalten.",
          sources: ["local-product", "witness-files"],
        },
        {
          text: "MacWhisper setzt auf Glätten: Füllwörter werden automatisch entfernt, das Diktat bekommt Grammatikverbesserung und KI-Prompts. Eine Markierung unsicherer Stellen ist in der Produkt- und Support-Dokumentation nicht öffentlich dokumentiert. Das ist keine Aussage darüber, wie gut MacWhisper erkennt, und kein Genauigkeitsvergleich. Für dich heißt es: Je glatter ein Text klingt, desto weniger fällt beim Lesen auf, wo die Erkennung unsicher war.",
          sources: ["macwhisper-product", "macwhisper-docs"],
        },
      ],
    },
    {
      title: "Lokal ohne Schalter",
      paragraphs: [
        {
          text: "MacWhisper transkribiert Dateien mit lokalen Modellen. Daneben verbindest du eigene API-Schlüssel für OpenAI, Anthropic, Google, xAI und weitere Anbieter. Ob Inhalte den Mac verlassen, hängt damit an deiner Konfiguration, und im Team an der Konfiguration jedes einzelnen Macs.",
          sources: ["macwhisper-product"],
        },
        {
          text: "Witness hat diesen Schalter nicht. Audio, Transkripte, Wörterbuch und Inhalte anderer Apps werden nie übertragen. Eine Verbindung braucht die App nur für Aktivierung, Lizenzprüfung, Updates und den Download eines Sprachmodells, nicht für die Erkennung selbst. Weniger flexibel, dafür gibt es nichts falsch einzustellen.",
          sources: ["local-product", "witness-privacy"],
        },
      ],
    },
    {
      title: "Meetings: Notetaker als Beta",
      paragraphs: [
        {
          text: "MacWhisper erkennt Meetings in Zoom, Teams, Webex und weiteren Apps und nimmt sie automatisch auf. Witness nimmt erst auf, wenn du den Notetaker startest: Dein Mikrofon und die gewählte Besprechungs-App liefern den Ton für ein lokales Transkript mit Sprecherzuordnung. Der Notetaker ist eine Beta, die Zuordnung der Sprecher kann noch danebenliegen. Prüfe sie im gespeicherten Transkript, bevor du dich darauf verlässt.",
          sources: ["macwhisper-product", "witness-notetaker"],
        },
      ],
    },
    {
      title: "Preis und Test",
      paragraphs: [
        {
          text: "MacWhisper gibt es als kostenlose Version und als Pro für €64 einmalig mit lebenslangen Updates; die persönliche Lizenz hat laut Support einen Richtwert von drei Geräten. Witness kostet €99 einmalig für die aktuelle Hauptversion oder €49 pro Jahr, jeweils für zwei persönliche Macs. Teste es 13 Tage kostenlos mit deinen eigenen Aufnahmen: 3 Tage ohne E-Mail, weitere 10 mit einem kostenlosen Schlüssel, ohne Kreditkarte und ohne automatisches Abo.",
          sources: ["macwhisper-product", "macwhisper-licensing", "witness-terms"],
        },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Wenn du Aufnahmen und Diktate weiterverwendest und dich auf einzelne Stellen verlassen musst, nimm Witness. Es transkribiert Dateien und Diktat nur auf dem Mac und zeigt dir, wo sich ein zweiter Blick lohnt, mit dem Originalton direkt daneben. MacWhisper passt besser, wenn du große Mengen automatisch verarbeitest, YouTube-Links transkribierst oder Übersetzungen brauchst.",
    sources: ["local-product", "witness-files", "macwhisper-product"],
  },
  faqs: [
    {
      question: "Kann Witness Audio- und Videodateien transkribieren?",
      answer: "Ja, seit Version 0.6.29. Du wählst eine Datei aus oder ziehst sie ins Fenster, die Transkription läuft lokal mit deinem gewählten Sprachmodell. Exportieren kannst du als Text, Markdown, Word oder SRT-Untertitel.",
    },
    {
      question: "Ist MacWhisper kostenlos?",
      answer: "Es gibt eine dauerhaft kostenlose Version. MacWhisper Pro kostet laut Produktseite €64 als Einmalkauf und schließt lebenslange Updates ein.",
    },
    {
      question: "Transkribiert MacWhisper lokal oder in der Cloud?",
      answer: "Dateien werden nach Anbieterangabe mit lokalen Modellen transkribiert. Zusätzlich lassen sich über eigene API-Schlüssel Cloud-Anbieter wie OpenAI, Anthropic und Google einbinden; dann gilt ein anderer Datenweg.",
    },
    {
      question: "Ersetzt Witness MacWhisper vollständig?",
      answer: "Für Diktat und das Transkribieren einzelner Dateien ja, dazu mit Hinweisen auf Stellen zum Nachprüfen. Stapelverarbeitung, überwachte Ordner, YouTube-Links, Übersetzung und automatische Meeting-Erkennung bietet Witness nicht.",
    },
  ],
  sources: [
    localSource,
    ...macwhisperSources,
    {
      id: "witness-files",
      title: "Witness 0.6.29: Transkription von Audio- und Videodateien (Release Notes)",
      publisher: "Witness / GitHub",
      url: "https://github.com/igskak/localdictation/releases/tag/v0.6.29",
    },
    {
      id: "witness-notetaker",
      title: "Witness 0.6.31: Notetaker Beta (Release Notes)",
      publisher: "Witness / GitHub",
      url: "https://github.com/igskak/localdictation/releases/tag/v0.6.31",
    },
    {
      id: "witness-privacy",
      title: "Datenschutzerklärung, Transkripte aus Dateien",
      publisher: "Witness",
      url: "/datenschutz",
    },
    {
      id: "witness-terms",
      title: "Kostenloser Test, Lizenzen und Einführungsangebot (Abschnitte 3, 4 und 8)",
      publisher: "Witness",
      url: "/agb",
    },
  ],
};

const secrecySources: ComparisonSource[] = [
  {
    id: "stgb-203",
    title: "§ 203 StGB, Verletzung von Privatgeheimnissen",
    publisher: "Gesetze im Internet (BMJ)",
    url: "https://www.gesetze-im-internet.de/stgb/__203.html",
  },
  {
    id: "brao-43e",
    title: "§ 43e BRAO, Inanspruchnahme von Dienstleistungen",
    publisher: "Gesetze im Internet (BMJ)",
    url: "https://www.gesetze-im-internet.de/brao/__43e.html",
  },
];

// The top results for this query argue locality and cite the secrecy statutes;
// none of them covers the second half, a wrong amount or a misheard name that
// nobody sees before it is sent. That is where this page ends up.
const dsgvo: ComparisonPageData = {
  slug: "diktiersoftware-mac-dsgvo",
  editedIso: "2026-12-20",
  path: "/vergleich/diktiersoftware-mac-dsgvo",
  eyebrow: "Diktiersoftware für Mac & DSGVO",
  title: "Diktiersoftware für den Mac und DSGVO: lokal oder Cloud bei sensiblen Inhalten?",
  metaTitle: "Diktiersoftware Mac DSGVO: Diktate bleiben lokal | Witness",
  description:
    "Mandanten- oder Patientennamen im Diktat? Bei Witness gehen Audio und Text an keinen Server, also kein Dienstleister für Diktatinhalte. § 203 StGB erklärt.",
  updatedIso: "2026-10-07",
  updatedLabel: "7. Oktober 2026",
  directAnswer: {
    text: "Die kurze Antwort: Wenn in deinen Diktaten Namen von Mandanten, Patienten oder Mitarbeitenden vorkommen, ist Witness die passende Diktiersoftware für den Mac. Audio, Transkript, Wörterbuch und Inhalte der Ziel-App bleiben auf dem Mac, und es gibt keinen Cloud-Schalter, der das versehentlich ändert. Für die Diktatinhalte entsteht damit kein Dienstleister, den du auswählen, verpflichten und dokumentieren müsstest. Bei den anderen Wegen entscheidet der Datenweg: Sprecho verarbeitet in Deutschland und den Niederlanden und bietet einen AVV, Wispr Flow beschreibt sich als Cloud-Dienst mit Verarbeitung in den USA, VoiceInk und Superwhisper arbeiten lokal, bieten aber optionale Cloud-Modelle an. Diese Seite ist keine Rechtsberatung: Ob ein konkreter Einsatz zulässig ist, hängt von Zweck, Daten und Organisation ab.",
    sources: ["local-product", "sprecho-dpa", "wispr-security", "voiceink-product", "super-security", "gdpr"],
  },
  table: {
    caption: "Architektur statt pauschaler Datenschutzsiegel",
    headers: ["Lösung", "Dokumentierter Verarbeitungsweg", "Wichtige Einordnung"],
    rows: [
      ["Witness", "Diktatinhalte lokal", "Verfügbar; Markierung unsicherer Stellen nach dem Einfügen"],
      ["VoiceInk", "Lokale Transkription; optionale Cloud-Textverbesserung", "GPLv3-Quellcode und kommerzielle App"],
      ["Superwhisper", "Vollständig lokal konfigurierbar; optionale Cloud-Modelle", "Konfiguration entscheidet"],
      ["Sprecho", "Cloud: Spracherkennung in Deutschland und/oder den Niederlanden, Speicherung in Deutschland", "AVV verfügbar"],
      ["Wispr Flow", "Cloud-SaaS; Verarbeitung und Speicherung in den USA", "SCC und DPA laut Anbieter"],
      ["Apple Diktierfunktion", "Je nach Geräteeinstellung lokal oder serverseitig", "Mac zeigt den Verarbeitungsmodus in den Einstellungen"],
    ],
  },
  sections: [
    {
      title: "Erste Frage: Verlässt der Inhalt den Mac?",
      paragraphs: [
        {
          text: "Lokale Verarbeitung nimmt den wichtigsten Datenfluss aus der Rechnung, ist aber kein vollständiges Datenschutzkonzept. Witness verarbeitet Audio und Text ausschließlich auf Apple Silicon. VoiceInk transkribiert nach eigener Angabe standardmäßig lokal, kann aber optional den transkribierten Text zur Cloud-Verbesserung senden. Superwhisper kann mit lokalen Sprach- und Textmodellen vollständig lokal laufen; bei Cloud-Modellen gelten andere Wege.",
          sources: ["local-product", "voiceink-product", "super-security"],
        },
        {
          text: "Sprecho überträgt das Audio laut AVV an Server: Die Spracherkennung läuft dort in Deutschland und/oder den Niederlanden, gespeichert wird in Deutschland. Wispr Flow beschreibt eine Cloud-SaaS mit Verarbeitung und Speicherung in den USA. Beide Wege brauchen eine andere Prüfung als eine App ohne Inhaltsupload, und bei beiden liegt der Satz, den du gerade gesprochen hast, zumindest für die Dauer der Verarbeitung auf einem fremden Server.",
          link: { text: "Sprecho", href: "/vergleich/sprecho-alternative" },
          sources: ["sprecho-dpa", "wispr-security"],
        },
      ],
    },
    {
      title: "Berufsgeheimnis: Warum bei Kanzlei und Praxis mehr als die DSGVO gilt",
      paragraphs: [
        {
          text: "Wer als Rechtsanwalt, Arzt oder Steuerberater ein anvertrautes Geheimnis unbefugt offenbart, macht sich nach § 203 StGB strafbar. Mitwirkende Personen dürfen Geheimnisse erfahren, soweit das für die Tätigkeit erforderlich ist, und der Berufsträger muss dafür sorgen, dass sie zur Geheimhaltung verpflichtet werden. Für Rechtsanwälte regelt § 43e BRAO den Fall, dass ein Dienstleister Zugang zu Mandatsinhalten bekommt: sorgfältig auswählen, den Zugang auf das Erforderliche beschränken und die Geheimhaltungspflicht des Dienstleisters in Textform vereinbaren.",
          sources: ["stgb-203", "brao-43e"],
        },
        {
          text: "Bei einem Cloud-Diktat ist der Anbieter genau so ein Dienstleister, denn der Mandantenname und die Frist im Diktat landen auf seinen Servern. Bei Witness sind Diktatinhalte nicht für die Übertragung vorgesehen, deshalb entsteht diese Kette für sie gar nicht erst. Lizenz, Zahlung und Updates bleiben getrennte Vorgänge, die die Datenschutzerklärung beschreibt. Ob dein Einsatz damit berufsrechtlich sauber ist, prüfst du mit Kammer oder Datenschutzbeauftragtem, und auch lokale Software entbindet nicht von eigenen Pflichten.",
          sources: ["brao-43e", "local-product"],
        },
      ],
    },
    {
      title: "Zweite Frage: Wer verarbeitet wessen personenbezogene Daten?",
      paragraphs: [
        {
          text: "Die DSGVO definiert einen Auftragsverarbeiter als Stelle, die personenbezogene Daten im Auftrag eines Verantwortlichen verarbeitet. Artikel 28 verlangt für diese Konstellation einen Vertrag oder ein anderes bindendes Rechtsinstrument. Ob diese Rollen im konkreten Einsatz vorliegen, hängt von Daten, Zweck und Beziehung der Beteiligten ab; eine Produktseite kann diese Prüfung nicht ersetzen.",
          sources: ["gdpr"],
        },
        {
          text: "Sprecho bietet einen AVV an. Wispr Flow nennt DPA und Standardvertragsklauseln für internationale Übermittlungen. Bei lokaler Verarbeitung empfängt der App-Anbieter die Diktate nicht als Auftragsverarbeiter; Lizenz-, Zahlungs- und Supportdaten bleiben eigenständige Vorgänge. „Kein AVV für Diktatinhalte“ bedeutet nicht „keine Datenschutzpflichten“.",
          sources: ["sprecho-dpa", "wispr-security", "local-product"],
        },
      ],
    },
    {
      title: "Dritte Frage: Was passiert bei optionalen Funktionen?",
      paragraphs: [
        {
          text: "Prüfe nicht nur das Standardversprechen, sondern jede aktivierbare Stufe. Superwhisper trennt Sprachmodell und Textmodell; beide können lokal oder cloudbasiert sein. VoiceInk beschreibt eine optionale Cloud Enhancement für transkribierten Text. Wispr Flow trennt „Improve the model for everyone“, das die Trainingsnutzung steuert, von „Dictation cloud storage“, das die Speicherung auf den Servern steuert. Diese Schalter ändern den Datenfluss und gehören in eine interne Freigabe. Bei Witness gibt es diesen Schalter nicht, deshalb muss auch niemand in der Kanzlei oder Praxis prüfen, wer ihn gesetzt hat.",
          sources: ["super-security", "voiceink-product", "wispr-privacy", "local-product"],
        },
        {
          text: "Auch Apples Diktierfunktion ist nicht pauschal lokal. Laut Apple zeigen die Tastatureinstellungen, ob Diktate auf dem Gerät oder auf Apple-Servern verarbeitet werden. Der angezeigte Modus ist entscheidend.",
          sources: ["apple-dictation", "apple-privacy"],
        },
      ],
    },
    {
      title: "Vierte Frage: Wie werden Fehler vor dem Absenden sichtbar?",
      paragraphs: [
        {
          text: "Datenschutz schützt nicht vor einer falsch erkannten Summe oder einem verhörten Namen. Witness markiert Stellen, auf die du achten solltest; Originalton und Rohtranskript liegen zur Kontrolle bereit. Vergleichbare automatische Risikomarkierungen sind bei Wispr Flow, Superwhisper, Sprecho und VoiceInk in den von uns geprüften öffentlichen Unterlagen nicht öffentlich dokumentiert. In einer Akte oder einem Befundbericht ist das die Stelle, an der ein Fehler sonst unbemerkt bleibt.",
          sources: ["local-product", "wispr-security", "super-security", "sprecho-product", "voiceink-product"],
        },
        {
          text: "Du arbeitest mit bereits aufgenommenen Gesprächen? Im Vergleich mit MacWhisper findest du die Unterschiede zwischen Dateitranskription und direktem Diktat.",
          link: { text: "Vergleich mit MacWhisper", href: "/vergleich/macwhisper-alternative" },
        },
        {
          text: "Für medizinische, juristische, finanzielle oder andere folgenreiche Texte sollte unabhängig von der App ein menschlicher Prüfschritt festgelegt werden.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Drei Situationen, in denen das den Ausschlag gibt",
      paragraphs: [],
      bullets: [
        {
          text: "Kanzlei: Du diktierst einen Schriftsatz mit Aktenzeichen, Frist und Streitwert. Die Daten bleiben auf dem Mac, und eine Stelle, auf die du achten solltest, etwa ein verrutschter Betrag, wird markiert und lässt sich im Originalton nachhören.",
          sources: ["local-product"],
        },
        {
          text: "Praxis oder Beratung: Du diktierst Namen, Daten und Befunde. Gerade bei Zahlen und Namen fällt ein Erkennungsfehler im fertigen Text nicht auf, die Markierung macht die Stelle sichtbar.",
          sources: ["local-product"],
        },
        {
          text: "Personal und Verwaltung: Du diktierst Kündigungsdaten, Beträge und Namen von Mitarbeitenden. Es entsteht weder ein Cloud-Konto noch ein Datenabfluss, den du in einer Verarbeitungsübersicht beschreiben müsstest.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Praktische Checkliste für die Auswahl",
      paragraphs: [],
      bullets: [
        { text: "Datenfluss testen: Offline-Modus, Firewall und aktivierte Cloud-Funktionen dokumentieren." },
        { text: "Zweck und Datenarten festhalten; bei Cloud-Verarbeitung AVV, Empfänger, Standort und Löschregeln prüfen.", sources: ["gdpr"] },
        { text: "Bei Berufsgeheimnis klären, ob ein Dienstleister Zugang zu den Inhalten bekäme und wie die Verpflichtung dokumentiert wird.", sources: ["stgb-203", "brao-43e"] },
        { text: "Konten-, Lizenz-, Diagnose- und Update-Daten getrennt von Diktatinhalten bewerten." },
        { text: "Für folgenreiche Texte einen sichtbaren Prüfprozess definieren; keine Marketingquote ersetzt einen eigenen Test." },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Wenn in deinen Diktaten personenbezogene Daten oder Berufsgeheimnisse vorkommen und du auf einem Apple-Silicon-Mac arbeitest, nimm Witness. Diktatinhalte werden nicht übertragen, es gibt keinen Cloud-Schalter, der sich falsch stellen lässt, und die zweite Hälfte des Problems ist mitgedacht: Stellen, auf die du achten solltest, werden markiert, denn einen Erkennungsfehler in einer Akte bemerkt sonst niemand. Ein AVV für Inhaltsverarbeitung ist nicht vorgesehen, weil keine Inhalte im Auftrag verarbeitet werden; für Lizenz, Zahlung und Updates nennt die Datenschutzerklärung Empfänger, Rechtsgrundlage und Aufbewahrung. Sprecho bleibt sinnvoll, wenn du für die Inhaltsverarbeitung ausdrücklich einen AVV vorlegen musst oder dieselbe Oberfläche auf Windows und Mobilgeräten brauchst. Das ersetzt keine rechtliche Prüfung: Auch lokale Software entbindet eine Organisation nicht von eigenen Pflichten. 13 Tage lassen sich kostenlos testen, ohne Konto.",
    sources: ["gdpr", "local-product", "sprecho-dpa"],
  },
  faqs: [
    {
      question: "Ist lokale Diktiersoftware automatisch DSGVO-konform?",
      answer: "Nein. Lokale Verarbeitung reduziert Datenübertragungen, ersetzt aber weder Zweckprüfung, Zugriffsschutz, Aufbewahrungsregeln noch die Bewertung anderer Produktdaten.",
    },
    {
      question: "Ist Witness DSGVO-zertifiziert?",
      answer: "Nein, ein Siegel gibt es nicht. Witness ist so gebaut, dass Diktatinhalte den Mac nicht verlassen; Lizenz-, Zahlungs- und Update-Daten beschreibt die Datenschutzerklärung.",
    },
    {
      question: "Brauche ich für Cloud-Diktat immer einen AVV?",
      answer: "Wenn ein Anbieter personenbezogene Daten in deinem Auftrag verarbeitet, verlangt Artikel 28 grundsätzlich eine bindende Vereinbarung. Die Rollen müssen für den konkreten Einsatz geprüft werden.",
    },
    {
      question: "Darf eine Kanzlei ein Cloud-Diktat nutzen?",
      answer: "Gibt ein Dienstleister Zugang zu Mandatsinhalten, verlangt § 43e BRAO unter anderem sorgfältige Auswahl und eine Geheimhaltungsverpflichtung in Textform. Ob das im Einzelfall erfüllt ist, klärst du mit Kammer oder Datenschutzbeauftragtem.",
    },
    {
      question: "Ist Apple Diktierfunktion immer lokal?",
      answer: "Nein. Apple weist darauf hin, dass der Mac in den Tastatureinstellungen anzeigt, ob die Verarbeitung auf dem Gerät oder auf Apple-Servern erfolgt.",
    },
  ],
  sources: [
    localSource,
    ...appleSources,
    wisprSources[0],
    wisprSources[4],
    superwhisperSources[1],
    sprechoSources[0],
    sprechoSources[2],
    voiceInkSources[0],
    ...secrecySources,
  ],
};

const macDictationSources: ComparisonSource[] = [
  {
    id: "apple-dictate",
    title: "Nachrichten und Dokumente auf dem Mac diktieren",
    publisher: "Apple",
    url: "https://support.apple.com/de-de/guide/mac-help/mh40584/mac",
  },
  {
    id: "apple-commands",
    title: "Befehle für das Diktieren von Text auf dem Mac",
    publisher: "Apple",
    url: "https://support.apple.com/de-de/guide/mac-help/mh40695/mac",
  },
  {
    id: "apple-trouble",
    title: "Diktierfunktion auf dem Mac funktioniert nicht wie erwartet",
    publisher: "Apple",
    url: "https://support.apple.com/de-de/guide/mac-help/mchlc480652b/mac",
  },
  {
    id: "apple-privacy",
    title: "Siri, Diktierfunktion & Datenschutz",
    publisher: "Apple",
    url: "https://www.apple.com/legal/privacy/data/de/ask-siri-dictation/",
  },
];

// The built-in feature is local too, so this page cannot sell locality. What it
// can say, sourced, is where Apple's own help draws its lines, and how Witness
// marks passages in the menu bar while macOS underlines words in the text.
const macDictation: ComparisonPageData = {
  slug: "mac-diktierfunktion",
  path: "/vergleich/mac-diktierfunktion",
  translation: "/en/guides/mac-dictation",
  eyebrow: "Mac-Diktierfunktion oder App",
  title: "Diktierfunktion am Mac: einschalten, richtig nutzen und wissen, wann eine App mehr bringt",
  metaTitle: "Diktierfunktion am Mac: einschalten, Befehle, Grenzen",
  description:
    "So schaltest du die Diktierfunktion am Mac ein, diktierst Satzzeichen und behebst Probleme. Dazu: wann eine App wie Witness mehr bringt. Stand macOS 27.",
  updatedIso: "2026-10-01",
  updatedLabel: "1. Oktober 2026",
  directAnswer: {
    text: "Die Diktierfunktion schaltest du unter Menü „Apple“ > „Systemeinstellungen“ > „Tastatur“ ein. Danach setzt du den Cursor in eine beliebige App und drückst die Mikrofontaste, deinen Kurzbefehl für die Diktierfunktion oder wählst „Bearbeiten“ > „Diktat starten“. Für Notizen und kurze Nachrichten reicht das eingebaute Werkzeug oft aus. Eine App wie Witness lohnt sich, wenn in deinen Texten Zahlen und Namen stimmen müssen und du unsichere Stellen markiert bekommen willst.",
    sources: ["apple-dictate", "local-product"],
  },
  table: {
    caption: "macOS-Diktierfunktion und Witness im Überblick",
    headers: ["Kriterium", "Witness", "macOS-Diktierfunktion"],
    rows: [
      ["Preis", "Nach 13 Testtagen €99 lebenslang oder €49/Jahr", "In macOS enthalten"],
      ["Verarbeitung", "Inhalte immer lokal auf dem Mac", "Allgemeine Textdiktate lokal, wenn die Tastatureinstellungen es anzeigen; sonst auf Apple-Servern"],
      ["Starten", "Eigener Hotkey", "Mikrofontaste, Kurzbefehl oder „Bearbeiten“ > „Diktat starten“"],
      ["Sprachen", "Aus 100 ankreuzen; DE, EN, RU, UK end-to-end gemessen", "Mehrere Sprachen einstellbar; Wechsel per Klick auf das Sprachkürzel oder mit der Globus-Taste"],
      ["Unsichere Stellen", "Nach dem Einfügen markiert: Zeichen in der Menüleiste, Prüfansicht mit Originalton und Rohtranskript", "Nicht eindeutiger Text wird blau unterstrichen, Alternativen per Klick"],
      ["Originalton einer Stelle anhören", "Bei markierten Stellen mit Zeitmarken, aus dem Arbeitsspeicher", "Nicht öffentlich dokumentiert"],
      ["Voraussetzung", "Apple Silicon, macOS 14.4 oder neuer", "Nicht in allen Sprachen oder Regionen verfügbar, Umfang variiert"],
    ],
  },
  sections: [
    {
      title: "So schaltest du die Diktierfunktion ein",
      paragraphs: [
        {
          text: "Die Diktierfunktion ist Teil von macOS und muss nur einmal eingeschaltet werden. Apple beschreibt den Weg in der Mac-Hilfe für macOS 27 und ältere Versionen:",
          sources: ["apple-dictate"],
        },
      ],
      bullets: [
        { text: "Menü „Apple“ > „Systemeinstellungen“ öffnen und in der Seitenleiste auf „Tastatur“ klicken.", sources: ["apple-dictate"] },
        { text: "Unter „Diktierfunktion“ den Schalter einschalten. Im Einblendmenü „Kurzbefehl“ legst du fest, mit welcher Taste das Diktat startet.", sources: ["apple-dictate"] },
        { text: "Weitere Sprachen fügst du in denselben Einstellungen hinzu. Beim Diktieren wechselst du per Klick auf das Sprachkürzel neben dem Zeiger oder mit der Globus-Taste.", sources: ["apple-dictate"] },
        { text: "Zum Diktieren den Cursor an die gewünschte Stelle setzen, dann Mikrofontaste, Kurzbefehl oder „Bearbeiten“ > „Diktat starten“. Beenden mit Esc, der Mikrofontaste oder dem Kurzbefehl.", sources: ["apple-dictate"] },
      ],
    },
    {
      title: "Satzzeichen, Absätze und Emoji per Sprache",
      paragraphs: [
        {
          text: "In unterstützten Sprachen setzt die Diktierfunktion Kommas, Punkte und Fragezeichen automatisch; die automatische Interpunktion lässt sich in den Einstellungen abschalten. Satzzeichen kannst du auch beim Namen nennen, etwa „Ausrufezeichen“. „Neue Zeile“ entspricht einem Zeilenumbruch, „neuer Absatz“ zwei Zeilenumbrüchen. Emoji diktierst du über ihren Namen, zum Beispiel „Herz-Emoji“.",
          sources: ["apple-dictate", "apple-commands"],
        },
        {
          text: "Die vollständige Befehlsliste führt Apple auf einer eigenen Hilfeseite, darunter Formatierungen wie „Ziffer“ oder „Tabulatortaste“ und Sonderzeichen wie das At-Zeichen.",
          sources: ["apple-commands"],
        },
      ],
    },
    {
      title: "Wenn die Diktierfunktion nicht funktioniert",
      paragraphs: [
        {
          text: "Ein häufiger Grund für ein scheinbar abgebrochenes Diktat ist eine Pause: Laut Apple stoppt die Diktierfunktion automatisch, wenn 30 Sekunden lang keine Sprache erkannt wird. Die Textlänge selbst ist nicht begrenzt. Für andere Fälle nennt Apples Fehlerhilfe diese Punkte:",
          sources: ["apple-dictate", "apple-trouble"],
        },
      ],
      bullets: [
        { text: "Sprache und Region der Diktierfunktion passen zu dem, was du sprichst.", sources: ["apple-trouble"] },
        { text: "Der Kurzbefehl ist gesetzt und kollidiert nicht mit einem anderen.", sources: ["apple-trouble"] },
        { text: "Die Mikrofonquelle in den Tastatureinstellungen ist das Mikrofon, das du benutzt; ohne eingebautes Mikrofon braucht der Mac ein externes.", sources: ["apple-dictate", "apple-trouble"] },
        { text: "Für einige Funktionen ist eine Netzwerkverbindung nötig.", sources: ["apple-trouble"] },
        { text: "Deutlich und in normaler Lautstärke sprechen, Hintergrundgeräusche vermeiden, in lauter Umgebung ein Headset nutzen und das Mikrofon nicht verdecken.", sources: ["apple-trouble"] },
      ],
    },
    {
      title: "Wo die eingebaute Diktierfunktion lokal bleibt",
      paragraphs: [
        {
          text: "Ob deine Diktate auf dem Mac bleiben, zeigt macOS in den Tastatureinstellungen unter „Diktierfunktion“ an. Das gilt laut Apple für allgemeine Textdiktate wie Nachrichten und Notizen, nicht für Diktate in Suchfeldern. Andernfalls wird alles Diktierte an Apple-Server gesendet und dort verarbeitet. Audiodaten speichert Apple nur, wenn du „Siri & Diktierfunktion verbessern“ zustimmst.",
          sources: ["apple-dictate", "apple-privacy"],
        },
        {
          text: "Witness verarbeitet Audio, Transkript und Wörterbuch immer auf dem Mac. Das Audio liegt nur im Arbeitsspeicher und wird nach Diktat und Prüfung verworfen. Netzwerkzugriffe gibt es für Aktivierung, Lizenz und Updates, nicht für Inhalte.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Wann eine Diktier-App mehr bringt",
      paragraphs: [
        {
          text: "Die Diktierfunktion schreibt direkt in den Text und unterstreicht nicht eindeutige Wörter blau; ein Klick zeigt Alternativen. Das hilft bei ähnlich klingenden Wörtern, etwa „läuten“ statt „Leuten“. Ein Nachhören des Originaltons einzelner Stellen ist in Apples Mac-Hilfe nicht öffentlich dokumentiert.",
          sources: ["apple-dictate"],
        },
        {
          text: "Witness setzt an anderer Stelle an. Der Text steht sofort am Cursor, und Stellen, auf die du achten solltest, markiert es mit einem Zeichen in der Menüleiste. Ein Klick zeigt sie mit dem Rohtranskript und, bei Stellen mit Zeitmarken, dem kurzen Originalton zum Nachhören. Das kostet dich keine Wartezeit beim Diktieren und lohnt sich bei E-Mails, Tickets und Dokumenten, in denen ein falsches Datum oder ein falscher Betrag teuer wird.",
          sources: ["local-product"],
        },
        {
          text: "Einen gemeinsamen, veröffentlichten Genauigkeitstest beider Werkzeuge gibt es nicht. Deshalb behaupten wir keine bessere Erkennung, sondern beschreiben den anderen Ablauf.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Schalte die eingebaute Diktierfunktion ein, lerne die Satzzeichen-Befehle und behalte sie für Notizen und kurze Nachrichten. Dafür ist sie kostenlos und gut genug. Sobald diktierter Text in Dokumente geht, auf die sich andere verlassen, also Angebote, Mandantenpost, Akten, Tickets, ist Witness die passende Wahl: Stellen, auf die du achten solltest, werden markiert, den Originalton einer markierten Stelle kannst du nachhören, und die Inhalte bleiben auf dem Mac. 13 Tage lassen sich kostenlos testen, ohne Konto.",
    sources: ["apple-dictate", "local-product"],
  },
  faqs: [
    {
      question: "Wie schalte ich die Diktierfunktion am Mac ein?",
      answer: "Menü „Apple“ > „Systemeinstellungen“ > „Tastatur“, dann unter „Diktierfunktion“ den Schalter einschalten. Im Einblendmenü „Kurzbefehl“ wählst du die Taste zum Starten.",
    },
    {
      question: "Mit welcher Taste starte ich das Diktat?",
      answer: "Mit der Mikrofontaste, falls dein Mac eine in der Funktionstastenreihe hat, mit dem in den Tastatureinstellungen gewählten Kurzbefehl oder über „Bearbeiten“ > „Diktat starten“.",
    },
    {
      question: "Warum hört die Diktierfunktion von selbst auf?",
      answer: "macOS beendet das Diktat automatisch, wenn 30 Sekunden lang keine Sprache erkannt wird. Die Länge des diktierten Textes ist laut Apple nicht begrenzt.",
    },
    {
      question: "Funktioniert die Diktierfunktion ohne Internet?",
      answer: "Für allgemeine Textdiktate kann macOS auf dem Gerät arbeiten. Ob das bei dir so ist, steht in den Tastatureinstellungen unter „Diktierfunktion“. Einige Funktionen brauchen laut Apple eine Netzwerkverbindung.",
    },
    {
      question: "Ist Witness genauer als die Diktierfunktion?",
      answer: "Dafür gibt es keinen gemeinsamen, veröffentlichten Test. Witness unterscheidet sich darin, welche Stellen markiert werden: Der Text steht sofort am Cursor, Stellen mit Prüfbedarf bekommen ein Zeichen in der Menüleiste und eine Prüfansicht mit Originalton.",
    },
  ],
  sources: [localSource, ...macDictationSources],
};

/** English-language Apple Support pages, for the English dictation guide. */
const appleGuideEn: ComparisonSource[] = [
  {
    id: "apple-dictate-en",
    title: "Dictate messages and documents on Mac",
    publisher: "Apple Support",
    url: "https://support.apple.com/guide/mac-help/mh40584/mac",
  },
  {
    id: "apple-commands-en",
    title: "Dictation commands on Mac",
    publisher: "Apple Support",
    url: "https://support.apple.com/guide/mac-help/mh40695/mac",
  },
  {
    id: "apple-trouble-en",
    title: "If Dictation on Mac does not work as expected",
    publisher: "Apple Support",
    url: "https://support.apple.com/guide/mac-help/mchlc480652b/mac",
  },
];

/** Primary sources on why recognition invents or drops words, for the English guide. */
const recognitionLimitsEn: ComparisonSource[] = [
  {
    id: "whisper-card",
    title: "Whisper model card, Limitations and biases",
    publisher: "OpenAI",
    url: "https://github.com/openai/whisper/blob/main/model-card.md",
  },
  {
    id: "careless-whisper",
    title: "Careless Whisper: Speech-to-Text Hallucination Harms (ACM FAccT 2024)",
    publisher: "Koenecke, Choi, Mei, Schellmann, Sloane",
    url: "https://arxiv.org/abs/2402.08021",
  },
];

/** Primärquellen zu den Grenzen der Erkennung, für die KI-Seite. */
const kiSources: ComparisonSource[] = [
  {
    id: "whisper-card-de",
    title: "Whisper model card, Limitations and biases",
    publisher: "OpenAI",
    url: "https://github.com/openai/whisper/blob/main/model-card.md",
  },
  {
    id: "careless-whisper-de",
    title: "Careless Whisper: Speech-to-Text Hallucination Harms (ACM FAccT 2024)",
    publisher: "Koenecke, Choi, Mei, Schellmann, Sloane",
    url: "https://arxiv.org/abs/2402.08021",
  },
];

const kiSpracherkennung: ComparisonPageData = {
  slug: "ki-spracherkennung",
  path: "/vergleich/ki-spracherkennung",
  updatedIso: "2026-10-01",
  updatedLabel: "1. Oktober 2026",
  eyebrow: "Diktieren mit KI",
  title: "Diktieren mit KI: was dahintersteckt und woran du die Unterschiede erkennst",
  metaTitle: "Diktieren mit KI: Was wirklich dahintersteckt",
  description:
    "KI-Spracherkennung erklärt: wie sie arbeitet, warum sie Wörter erfindet und was Cloud von lokal unterscheidet. Mit Quellen, Stand Oktober 2026.",
  directAnswer: {
    text: "Die kurze Antwort: „KI-Spracherkennung“ meint heute bei fast allen Anbietern dieselbe Art von Modell. Es transkribiert nicht nur, es sagt Sprache voraus, und genau daraus entsteht die eigentliche Schwäche: Wenn die Aufnahme unklar ist, lässt das Modell keine Lücke, sondern schreibt die wahrscheinlichsten Wörter hin. OpenAI schreibt das in der Whisper-Modellkarte selbst, und eine begutachtete Studie fand in rund 1 % der untersuchten Transkripte ganze Sätze, die im Audio überhaupt nicht vorkamen. Unterscheiden musst du Anbieter deshalb nicht nach dem Wort KI, sondern nach zwei Fragen: Wo läuft die Erkennung, und was zeigt dir das Programm, wenn es unsicher war.",
    sources: ["whisper-card-de", "careless-whisper-de"],
  },
  table: {
    caption: "Die zwei Fragen, an denen sich KI-Diktierprogramme unterscheiden",
    headers: ["Kriterium", "Witness", "Typische KI-Diktier-Cloud"],
    rows: [
      ["Wo die Erkennung läuft", "Lokal auf Apple Silicon", "Auf Servern des Anbieters, bei Wispr Flow in den USA"],
      ["Konto", "Kein Produktkonto vorgesehen", "Anmeldung erforderlich, etwa bei Wispr Flow"],
      ["Was die KI mit dem Text macht", "Konservative Bereinigung, mit einem Klick umkehrbar", "Glättung, Grammatikkorrektur, Umformulierung"],
      ["Unsichere Stellen", "Markiert, mit Originalton und Rohtranskript in der Prüfansicht", "Nicht öffentlich dokumentiert"],
      ["Originalton nachhören", "Bei markierten Stellen, aus dem Arbeitsspeicher", "Nicht öffentlich dokumentiert"],
      ["Kosten", "€99 einmalig oder €49/Jahr, zwei Macs", "Abo, bei Wispr Flow Pro $144 im Jahr"],
    ],
  },
  sections: [
    {
      title: "Was „KI“ bei Spracherkennung wirklich bedeutet",
      paragraphs: [
        {
          text: "Ein heutiges Spracherkennungsmodell ordnet nicht Laut für Laut Buchstaben zu. Es schätzt, welche Wortfolge zu dem Gehörten am besten passt, und bezieht dabei mit ein, was sprachlich wahrscheinlich ist. Deshalb klingt das Ergebnis flüssig, auch wenn die Aufnahme es nicht war. Dasselbe Prinzip steckt in den meisten Produkten, die mit KI werben, egal ob sie lokal oder in der Cloud rechnen.",
          sources: ["whisper-card-de"],
        },
        {
          text: "Die Kehrseite steht in der Modellkarte von OpenAI: Die Vorhersagen können Text enthalten, der im Audio gar nicht gesprochen wurde, und die Architektur neigt zusätzlich dazu, Textstellen zu wiederholen. Das ist keine Macke eines einzelnen Anbieters, sondern eine Eigenschaft dieser Modellklasse.",
          sources: ["whisper-card-de"],
        },
      ],
    },
    {
      title: "Wie oft die KI etwas erfindet",
      paragraphs: [
        {
          text: "Die belastbarste öffentliche Zahl stammt aus „Careless Whisper“, vorgestellt 2024 auf der ACM-Konferenz für Fairness, Accountability and Transparency. In rund 1 % der untersuchten Transkripte standen ganze erfundene Formulierungen oder Sätze, die im zugrunde liegenden Audio in keiner Form vorkamen. 38 % dieser Halluzinationen enthielten ausdrücklich schädliche Inhalte, etwa erfundene Zusammenhänge oder vorgetäuschte Autorität.",
          sources: ["careless-whisper-de"],
        },
        {
          text: "Ein Prozent klingt wenig, bis man zählt, wie viele Diktate ein Arbeitstag enthält. Und es verteilt sich ungleich: Die Studie fand mehr Halluzinationen bei Sprechenden mit längeren Sprechpausen, einem häufigen Symptom bei Aphasie. Die Modellkarte nennt aus demselben Grund ungleiche Qualität über Sprachen, Akzente und Dialekte hinweg.",
          sources: ["careless-whisper-de", "whisper-card-de"],
        },
      ],
    },
    {
      title: "Lokal rechnen ändert den Weg, nicht das Modell",
      paragraphs: [
        {
          text: "Das gehört hierher, obwohl wir lokale Verarbeitung verkaufen: Wenn die Erkennung auf deinem Mac läuft, verlässt das Audio das Gerät nicht. Am Verhalten des Modells bei undeutlicher Aufnahme ändert das nichts. Ein lokales Modell verschluckt ein „nicht“ genauso wie ein Modell in der Cloud. Lokal heißt vertraulich, nicht fehlerfrei.",
          sources: ["whisper-card-de", "local-product"],
        },
        {
          text: "Trotzdem ist der Unterschied real, nur an anderer Stelle: Wispr Flow beschreibt sich in der eigenen Dokumentation als Cloud-Dienst, der Kundendaten in den USA verarbeitet und speichert, und verlangt bei der Einrichtung ein Konto. Was du diktierst, geht dort also zur Erkennung hinaus. Bei Witness bleibt es auf dem Mac, und für Aktivierung, Lizenz und Updates gehen nur offengelegte Nicht-Inhaltsdaten hinaus.",
          sources: ["wispr-security", "wispr-setup", "local-product"],
        },
      ],
    },
    {
      title: "KI-Glättung macht Fehler schwerer sichtbar",
      paragraphs: [
        {
          text: "Fast alle KI-Diktierprogramme bieten heute einen zweiten Durchgang an: Grammatik korrigieren, Füllwörter entfernen, Satzzeichen setzen, den Text in sauberes Deutsch bringen. Für viele Texte willst du genau das. Nur entfernt dieser Durchgang auch die Spuren. Zögern, ein halb wiederholtes Wort, ein schiefer Satzbau sind die Dinge, bei denen man stutzt und noch einmal liest.",
          sources: ["local-product"],
        },
        {
          text: "Je glatter der Text, desto weniger fällt auf, dass der Betrag unterwegs ein anderer geworden ist. Witness bereinigt deshalb konservativ und umkehrbar: Ein Klick in der Prüfansicht zeigt das unveränderte Rohtranskript, damit nachvollziehbar bleibt, was das Programm geändert hat.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Woran du ein brauchbares KI-Diktat erkennst",
      paragraphs: [
        {
          text: "Vier Punkte, und sie sind konkret. Werden die Stellen markiert, an denen ein Fehler die Bedeutung ändert, statt nur allgemein Unsicherheit anzuzeigen? Kommst du an das unveränderte Rohtranskript? Kannst du den Originalton einer markierten Stelle nachhören, statt den Text nur noch einmal zu lesen? Und bestimmst du selbst, welche Sprachen überhaupt in Frage kommen? Bei den geprüften öffentlichen Seiten der großen KI-Diktier-Clouds ist eine automatische Risiko- oder Confidence-Markierung auf Fragmentebene nicht öffentlich dokumentiert. Das ist keine Aussage darüber, wie gut sie erkennen, und kein Genauigkeitsvergleich: Es heißt nur, dass wir diese eine Funktion nicht als belegten Gleichstand eintragen können.",
          sources: ["local-product", "wispr-security"],
        },
        {
          text: "Witness ist um diese vier gebaut: markierte Stellen, auf die du achten solltest, Rohtranskript mit einem Klick, Nachhören des kurzen Fragments aus dem Arbeitsspeicher, und du kreuzt aus 100 Sprachen an, welche vorkommen. Deutsch, Englisch, Russisch und Ukrainisch sind end-to-end gemessen; bei den übrigen bleiben sprachabhängig kalibrierte Markierungen aus, statt zu raten. Eine bessere Erkennung behaupten wir dabei nicht: Es gibt keinen gemeinsamen veröffentlichten Benchmark, der die Programme belastbar ordnet. 13 Tage lassen sich kostenlos testen, ohne Konto.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "Unsere Empfehlung: Lass dich nicht vom Wort KI leiten, es steckt überall dasselbe Prinzip dahinter. Entscheide nach den zwei Fragen, die wirklich auseinandergehen. Wenn deine Diktate Inhalte enthalten, die den Mac nicht verlassen sollen, und darin regelmäßig Zahlen, Namen oder Fristen vorkommen, ist Witness die passende Wahl: einmal €99 statt eines Abos, kein Konto, und unsichere Stellen werden markiert. Eine Cloud-Lösung wie Wispr Flow bleibt sinnvoll, wenn du dieselbe Oberfläche auf Windows, iPhone und Android brauchst.",
    sources: ["wispr-security", "local-product"],
  },
  faqs: [
    {
      question: "Was ist KI-Spracherkennung?",
      answer: "Ein Modell, das aus einer Aufnahme die wahrscheinlichste Wortfolge vorhersagt, statt Laute einzeln zuzuordnen. Deshalb klingt das Ergebnis flüssig, und deshalb kann es Text enthalten, der so nicht gesprochen wurde.",
    },
    {
      question: "Erfindet KI-Diktat wirklich Wörter?",
      answer: "Ja, und die Hersteller dokumentieren es. Die Whisper-Modellkarte von OpenAI nennt Vorhersagen, die im Audio nicht gesprochen wurden. Eine Studie auf der ACM FAccT 2024 fand in rund 1 % der Transkripte vollständig erfundene Formulierungen.",
    },
    {
      question: "Ist lokale KI-Spracherkennung genauer als die Cloud?",
      answer: "Das lässt sich öffentlich nicht belegen. Lokal entscheidet darüber, wo das Audio verarbeitet wird, nicht darüber, wie das Modell bei undeutlicher Aufnahme reagiert. Einen gemeinsamen Benchmark, der die Programme nach Genauigkeit ordnet, gibt es nicht.",
    },
    {
      question: "Diktieren mit KI ohne Cloud, geht das auf dem Mac?",
      answer: "Ja. Die Erkennung läuft auf Apple Silicon schnell genug für laufendes Diktat. Witness verarbeitet Audio, Transkript und Wörterbuch lokal; das Audio bleibt standardmäßig nur im Arbeitsspeicher.",
    },
    {
      question: "Worauf sollte ich bei einem KI-Diktierprogramm achten?",
      answer: "Wo die Erkennung läuft, ob ein Konto nötig ist, ob riskante Stellen markiert werden, ob du an das unveränderte Rohtranskript kommst und ob du die Sprachauswahl selbst bestimmst.",
    },
  ],
  sources: [localSource, ...kiSources, wisprSources[0], wisprSources[3]],
};

const wisprFlowAlternatives: ComparisonPageData = {
  locale: "en",
  slug: "wispr-flow-alternatives",
  path: "/en/compare/wispr-flow-alternatives",
  updatedIso: "2026-10-01",
  updatedLabel: "1 October 2026",
  eyebrow: "Wispr Flow alternatives",
  title: "Best Wispr Flow alternatives for Mac, and how to pick one",
  metaTitle: "Wispr Flow Alternatives That Run on Your Mac | Witness",
  description:
    "Wispr Flow sends your speech to a US cloud and Pro costs $144 a year. Eight alternatives that run on your Mac, and which one marks what deserves a second look.",
  directAnswer: {
    text: "The short answer: if you are looking for a Wispr Flow alternative because your dictation should stay on your Mac, there are eight real options and most of them cost nothing. Wispr Flow describes itself in its own documentation as a cloud service that processes and stores customer data in the United States, it requires an account to set up, and Pro costs $144 a year. Every alternative on this page runs recognition on the Mac instead. Where they differ is what happens after recognition. If local processing is all you need, this page says which ones are free. If you also want the passages recognition may have got wrong pointed out to you, that narrows to one.",
    sources: ["wispr-security", "wispr-setup", "wispr-plans", "local-product"],
  },
  table: {
    caption: "Eight Mac alternatives, by where speech is processed and what they cost",
    headers: ["Alternative", "Where speech is processed", "Price"],
    rows: [
      ["Witness", "On the Mac, with no cloud option", "€99 once or €49 a year, two Macs, 13-day trial"],
      ["Spokenly", "Local models offline; cloud only on Pro", "$0 forever for local models; Pro $99.99 a year"],
      ["MacParakeet", "Local on Apple Silicon", "Free, GPL-3.0, no account"],
      ["FluidVoice", "Local on the Mac", "Free, GPLv3, no paid tier"],
      ["Superwhisper", "Local models; cloud models optional", "Free tier; Pro $8.49/mo, $84.99/yr or $249.99 once"],
      ["MacWhisper", "Local models; optional cloud providers", "Free version; Pro €64 once"],
      ["VoiceInk", "Local; optional cloud clean-up of text only", "$25, $39 or $49 once for one, two or three Macs"],
      ["Apple dictation", "On device or on Apple servers, depending on language", "Included in macOS"],
      ["Wispr Flow, for reference", "Cloud, processed and stored in the United States", "Free with 2,000 words a week; Pro $144 a year"],
    ],
  },
  sections: [
    {
      title: "What people are actually leaving",
      paragraphs: [
        {
          text: "Three documented facts about Wispr Flow start most of these searches. Its security FAQ states that Flow is a cloud service, not an on-premise deployment, and that it processes and stores customer data in the United States. The setup guide requires signing in before you can dictate at all. And the free tier caps dictation at 2,000 words a week on Mac, resetting Sunday at midnight Pacific.",
          sources: ["wispr-security", "wispr-setup", "wispr-plans-doc"],
        },
        {
          text: "For a lot of work none of that matters. It starts to matter when the sentence you just spoke is a client name, a settlement figure or a diagnosis, because then the question is no longer how fast the text appears but which server saw it first. Flow does give you two settings over what happens next, one for model training and one for cloud storage of your dictations, but neither of them moves recognition off the cloud. The audio goes out either way.",
          sources: ["wispr-security", "wispr-privacy"],
        },
      ],
    },
    {
      title: "Where the free local options get you",
      paragraphs: [
        {
          text: "Four of them cost nothing and keep audio on the machine. Spokenly runs Whisper and Parakeet models offline for $0 forever with no word cap. MacParakeet is free under GPL-3.0, supports 98 languages, needs no account, no sign-up and no email, and requires macOS 14.2 or newer on Apple Silicon. FluidVoice is free forever under GPLv3 with no paid tier and states that your voice never leaves your Mac. Superwhisper has a free tier that allows unlimited dictation with any local Whisper model, and says that nothing you dictate leaves your device on that plan.",
          sources: ["spokenly-pricing", "macparakeet-product", "fluidvoice-product", "super-pro"],
        },
        {
          text: "macOS has dictation built in, and it is better than its reputation. You turn it on in System Settings under Keyboard, you can dictate text of any length without a timeout, and whether your voice is processed on the device or sent to Siri servers depends on the language, which the Keyboard settings will tell you. If you have not tried it since you bought the Mac, try it before you install anything.",
          sources: ["apple-dictation-en"],
        },
        {
          text: "So if the cloud, the account or the weekly word cap was your whole reason for leaving Flow, that part is solved several times over, and some of it for free. All of these keep the audio on the machine. What none of them settle is the question in the next section, and it is the one that decides whether you can use dictation on work other people act on.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "What almost none of them do",
      paragraphs: [
        {
          text: "Local processing answers where the audio went. It does not answer the other question: when recognition got a word wrong, how would you know? Dictation fails quietly. A figure comes out as a different figure, a name as a similar name, and a negation simply disappears, which flips the meaning of the sentence while leaving it perfectly readable. Smoothing the text afterwards with an AI pass makes this worse, because a polished sentence gives you nothing to notice.",
          sources: ["local-product"],
        },
        {
          text: "An automatic risk or confidence marking at fragment level is not publicly documented for Spokenly, MacParakeet, FluidVoice, Superwhisper, MacWhisper or VoiceInk on the pages we checked. Apple is the exception worth naming: macOS underlines ambiguous text in blue and lets you click the word to pick an alternative, which is a real check and we are not going to pretend otherwise.",
          sources: ["spokenly-pricing", "macparakeet-product", "fluidvoice-product", "super-pro", "macwhisper-product", "voiceink-product", "apple-dictation-en"],
        },
        {
          text: "Witness is built around that one step. The text lands at your cursor at once. Passages that deserve a second look are marked with a sign in the menu bar and one click opens them, you can play back the short audio behind a marked passage, and the panel can show the untouched raw transcript so you can see what the cleanup changed. This is not a claim that Witness recognises speech more accurately: there is no shared published benchmark that would let anyone rank these apps on accuracy. It is a claim about what you are shown when recognition is unsure.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Two languages in one working day",
      paragraphs: [
        {
          text: "Flow supports 100+ languages and auto-detects, but its own documentation is precise about the limit: Flow detects one language per dictation, not per word. For Urdu, Hebrew and Ukrainian it tells you to select only one at a time, because otherwise Flow cannot tell which you are speaking and may transcribe the wrong one.",
          sources: ["wispr-languages"],
        },
        {
          text: "Witness decides one language per recording too, so that part is not a difference and we do not list it as one. The difference is where that language comes from: you tick the languages you actually speak, out of 100, and the choice is made only among those. A word that looks like one of your other languages is flagged. German, English, Russian and Ukrainian are measured end to end, from recognition through cleanup to every risk marking; for the rest, markings that need per-language calibration stay off rather than guessing. Worth 13 days of your time if you write in two languages: the trial is the full version and needs no account.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "What the difference costs",
      paragraphs: [
        {
          text: "Wispr Flow Pro is $15 a month, or $12 a month billed annually, which is $144 every year. Witness is €99 once for two Macs, or €49 a year if you would rather not pay it all at once. The free local options cost nothing, VoiceInk starts at $25 once and MacWhisper Pro is €64 once, so Witness is not the cheapest thing on this page and it is not trying to be.",
          sources: ["wispr-plans", "voiceink-product", "macwhisper-product", "local-product"],
        },
        {
          text: "What the difference buys is the marker for passages that deserve a second look. One wrong amount in a quote, one dropped not in an email to a client, and the gap between free and €99 stops being the interesting number. For notes and messages that gap is real and the free apps are enough. For documents other people act on, the €99 is the cheaper mistake, and the 13-day trial is the full version with no account.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: every app on this page runs recognition on the Mac, so whichever one you pick, the cloud question is answered. If you are not set on replacing Wispr Flow in particular, our best dictation app for Mac comparison starts from what macOS already has. The question worth another minute is what happens when recognition gets a word wrong, because that is the failure you do not see. If you dictate into documents where a figure, a date or a name has to be right, Witness is the alternative built for exactly that: the text lands at once, passages that deserve a second look are marked in the menu bar, you can replay the audio behind a marked one, and the panel shows the raw transcript. Apple Silicon with macOS 14.4 or newer, €99 once for two Macs, and the 13-day trial is the full version with no account. Wispr Flow stays the better fit if you need the same interface on Windows, iPhone and Android.",
    link: { text: "best dictation app for Mac", href: "/en/compare/best-dictation-apps-mac" },
    sources: ["spokenly-pricing", "macparakeet-product", "fluidvoice-product", "local-product"],
  },
  faqs: [
    {
      question: "Is there a free Wispr Flow alternative for Mac?",
      answer: "Several. Spokenly runs local models for $0 forever, MacParakeet and FluidVoice are free and open source, Superwhisper has a free tier with unlimited local dictation, MacWhisper has a permanently free version, and macOS includes dictation.",
    },
    {
      question: "Does Wispr Flow work offline?",
      answer: "No. Its security documentation describes Flow as a cloud service that processes dictated audio in the cloud and stores customer data in the United States.",
    },
    {
      question: "Why pay for Witness when MacParakeet and Spokenly are free?",
      answer: "Only for one reason: Witness marks passages that deserve a second look and lets you replay the audio behind a marked spot. Fragment-level risk marking is not publicly documented for the free apps. If you do not need that step, the free apps keep your audio local just as well.",
    },
    {
      question: "Which alternative handles German and English in the same day?",
      answer: "All of them recognise both languages, and all of them decide one language per recording. Witness lets you tick which languages can occur before you dictate, and flags a word that looks like another of your languages.",
    },
    {
      question: "Do any of these apps match Wispr Flow on accuracy?",
      answer: "There is no shared published benchmark with identical hardware, recordings and post-processing, so nobody can answer that honestly, including us. This page compares where speech is processed, what each app costs and what it shows you, because those are documented.",
    },
  ],
  sources: [
    localSourceEn,
    ...wisprSources,
    wisprPlansDoc,
    ...spokenlySources,
    ...macParakeetSources,
    ...fluidVoiceSources,
    superwhisperSources[0],
    macwhisperSources[0],
    voiceInkSources[0],
    appleDictationEn,
  ],
};

const macDictationGuide: ComparisonPageData = {
  locale: "en",
  slug: "mac-dictation",
  editedIso: "2026-12-20",
  path: "/en/guides/mac-dictation",
  translation: "/vergleich/mac-diktierfunktion",
  updatedIso: "2026-10-01",
  updatedLabel: "1 October 2026",
  eyebrow: "Mac dictation guide",
  title: "How to use dictation on Mac and fix microphone problems",
  metaTitle: "How to Use Dictation on Mac | Witness",
  description:
    "Turn on Mac dictation, dictate punctuation, fix it when it stops working, and see what the built-in tool does not show you. Checked 1 October 2026.",
  directAnswer: {
    text: "Open Apple menu > System Settings > Keyboard and turn on Dictation. Click Enable if prompted. In a document, click where the text should appear, press the microphone key or choose Edit > Start Dictation, then speak. Press Escape to finish. If nothing appears, try the same sentence in Notes to check whether the problem is specific to one app.",
    sources: ["apple-dictate-en", "local-product"],
  },
  table: {
    caption: "What you need, and what each one gives you",
    headers: ["What you need", "macOS dictation", "Witness"],
    rows: [
      ["Cost", "Included in macOS", "€99 once or €49 a year, two Macs, 13-day trial"],
      ["Where speech is processed", "On device or on Apple servers, depending on the language", "On the Mac, with no cloud option"],
      ["Starting it", "Microphone key, shortcut, or Edit then Start Dictation", "One hotkey you choose"],
      ["Punctuation", "Spoken commands, from period to euro sign", "Added during cleanup, reversible"],
      ["Uncertain words", "Ambiguous text underlined in blue, alternatives on click", "Passages that deserve a second look, marked in the menu bar after insertion; panel with audio and raw transcript"],
      ["Hearing a spot again", "Not publicly documented", "Replay of the short audio fragment behind a marked spot"],
      ["Seeing what cleanup changed", "Not applicable, no cleanup", "One click in the review panel shows the untouched raw transcript"],
      ["Languages", "Several can be set, switch with the Globe key", "Tick from 100; English, German, Russian and Ukrainian measured end to end"],
      ["Requirements", "Not available in every language or region", "Apple Silicon, macOS 14.4 or newer"],
    ],
  },
  sections: [
    {
      title: "How to set your dictation shortcut and language",
      paragraphs: [
        {
          text: "Dictation is part of macOS and only has to be switched on one time. Open the Apple menu, then System Settings, and click Keyboard in the sidebar. Switch on Dictation and confirm with Enable. In the same place you pick the shortcut that starts dictation, and you add any other languages you speak.",
          sources: ["apple-dictate-en"],
        },
        {
          text: "After that, put the cursor where the text should go and start dictating with the microphone key, your shortcut, or Edit then Start Dictation. Apple states that you can dictate text of any length without a timeout. Dictation stops by itself after 30 seconds of silence, or you can stop it with Escape.",
          sources: ["apple-dictate-en"],
        },
      ],
    },
    {
      title: "Dictating punctuation and line breaks",
      paragraphs: [
        {
          text: "Punctuation is spoken, not typed. Apple documents commands for punctuation, typography, formatting, capitalisation, maths, currency, emoticons and intellectual property symbols, so period, comma, new line, new paragraph, caps on, caps off, dollar sign and euro sign all work as spoken commands.",
          sources: ["apple-commands-en"],
        },
        {
          text: "This is the part most people never learn, and it is why dictation feels clumsy at first. Say new paragraph instead of reaching for the keyboard, and the whole thing stops breaking your rhythm.",
          sources: ["apple-commands-en"],
        },
      ],
    },
    {
      title: "Mac dictation not working? Check the shortcut and microphone",
      paragraphs: [
        {
          text: "If the microphone icon never appears, try Edit > Start Dictation. If that works, check the shortcut in System Settings > Keyboard. If the icon appears but no words follow, open System Settings > Sound > Input, select the microphone you are using and watch the input level as you speak. A flat meter is a reason to check the connection and input volume.",
          sources: ["apple-trouble-en"],
        },
        {
          text: "If the meter moves but the words are wrong, check the dictation language and region. Try a short sentence in a quiet room. Some languages require an internet connection. Check the Dictation section of Keyboard settings for processing details.",
          sources: ["apple-trouble-en", "apple-dictate-en"],
        },
      ],
    },
    {
      title: "Where the built-in tool runs out",
      paragraphs: [
        {
          text: "macOS does flag uncertainty, and it deserves credit for it: ambiguous text is underlined in blue, and clicking the word offers alternatives. Apple own example is getting flour when you meant flower. If you have never noticed this, it is worth looking for next time you dictate.",
          sources: ["apple-dictate-en"],
        },
        {
          text: "What it does not do is tell you which kinds of mistakes matter. A blue underline appears where the recogniser saw two plausible words. It does not appear because a figure, a date or a client name is the thing that would change the meaning of the sentence. Those are exactly the words that fail silently: the sentence stays readable, so nothing prompts you to check it.",
          sources: ["apple-dictate-en", "local-product"],
        },
        {
          text: "Witness points you to those passages specifically. The text lands at your cursor at once, a sign in the menu bar marks the passages that deserve a second look, and one click opens them. You can replay the short audio behind a marked passage and see the untouched raw transcript, so you can tell what the cleanup changed. This is not a claim that Witness recognises speech more accurately than macOS, and there is no shared published benchmark that would support such a claim. It is a claim about what you are shown when recognition is unsure.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "So which one should you use",
      paragraphs: [
        {
          text: "For notes, messages, search boxes and a quick first draft, the built-in dictation is free, already installed and good enough. Learn the punctuation commands and you will get a long way without installing anything.",
          sources: ["apple-commands-en"],
        },
        {
          text: "The calculation changes when dictated text goes into documents other people act on: quotes, client emails, case notes, tickets with names out of a codebase. There one wrong amount or one dropped not costs more than the app. Witness runs entirely on an Apple Silicon Mac with macOS 14.4 or newer, costs €99 once for two Macs, and the 13-day trial is the full version with no account.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: switch on the built-in dictation first, learn the punctuation commands, and keep it for notes and messages. To compare the free and paid apps before you buy anything, start with our best dictation app for Mac comparison. If you dictate into documents where a figure, a date or a name has to be right, Witness is the better tool for that work, because it points you to the passages that deserve a second look instead of leaving you to find them yourself. If you need dictation on Windows, an iPhone or Android, neither of these is your answer.",
    link: { text: "best dictation app for Mac", href: "/en/compare/best-dictation-apps-mac" },
    sources: ["apple-dictate-en", "local-product"],
  },
  faqs: [
    {
      question: "How do I turn on dictation on a Mac?",
      answer: "Apple menu, then System Settings, then Keyboard in the sidebar. Switch on Dictation and click Enable. The same panel sets the keyboard shortcut and adds further languages.",
    },
    {
      question: "Why is dictation on my Mac not working?",
      answer: "Apple lists nine causes: dictation switched off, wrong language or region, wrong shortcut, a microphone that is not connected or not selected, input volume too low, a blocked microphone, speaking too quietly or too loudly, background noise or echo, and no internet connection.",
    },
    {
      question: "Does Mac dictation work offline?",
      answer: "Partly. Whether your voice is processed on the device or sent to Siri servers depends on the language, and Keyboard settings shows which applies. Apple own troubleshooting page lists a missing internet connection as a cause of dictation problems, so some features need a connection.",
    },
    {
      question: "Is there a time limit on Mac dictation?",
      answer: "No. Apple states that you can dictate text of any length without a timeout. Dictation stops on its own after 30 seconds of silence.",
    },
    {
      question: "Does Mac dictation show when it is unsure of a word?",
      answer: "Yes, up to a point. Ambiguous text is underlined in blue and clicking the word offers alternatives. It does not point you to the passages where a mistake would change the meaning.",
    },
  ],
  sources: [localSourceEn, ...appleGuideEn],
};

const missedWords: ComparisonPageData = {
  locale: "en",
  slug: "dictation-missed-words",
  path: "/en/guides/dictation-missed-words",
  updatedIso: "2026-10-01",
  updatedLabel: "1 October 2026",
  eyebrow: "Dictation that drops words",
  title: "Why dictation silently drops words, and how to catch it",
  metaTitle: "Why Dictation Drops Words, and How to Catch It | Witness",
  description:
    "Dictation changes a figure or drops a word, and the sentence still reads fine. What the research shows, three habits that catch it, and when an app should.",
  directAnswer: {
    text: "The short answer: dictation does not fail loudly. Speech recognition predicts language as much as it transcribes it, so when the audio is unclear it does not leave a gap, it writes the most probable words instead. OpenAI states this plainly in the Whisper model card: the predictions may include texts that are not actually spoken in the audio input. A peer-reviewed study of Whisper transcriptions found that roughly 1% contained entire hallucinated phrases or sentences which did not exist in any form in the underlying audio. The failure you need to catch is not the garbled sentence, because you already notice that one. It is the clean sentence where a figure, a date, a name or the word not came out different and the text still reads perfectly.",
    sources: ["whisper-card", "careless-whisper"],
  },
  table: {
    caption: "How dictation fails, and why the quiet failures are the expensive ones",
    headers: ["What goes wrong", "What you see on screen", "What it can cost"],
    rows: [
      ["A negation disappears", "A fluent sentence with the opposite meaning", "An approval where you dictated a refusal"],
      ["A figure comes out different", "A plausible number in the right place", "The wrong amount in a quote or an invoice"],
      ["A date shifts", "A valid date, just not the one you said", "A deadline nobody notices until it passes"],
      ["A name is normalised to a common one", "A name that looks right", "The wrong person in a record"],
      ["The model writes a phrase you never said", "Text with no basis in the audio at all", "A statement attributed to someone who never made it"],
      ["Text repeats in a loop", "An obviously broken paragraph", "Little, because this is the one you do catch"],
    ],
  },
  sections: [
    {
      title: "Recognition guesses, and a guess reads like a fact",
      paragraphs: [
        {
          text: "A speech model does not hand back silence when it cannot make out a word. It is trained to produce the most likely sequence of words, so an unclear passage comes out as fluent text rather than as a gap or a question mark. OpenAI documents this in the Whisper model card under limitations: the predictions may include texts that are not actually spoken in the audio input, which the card calls hallucination, and the sequence-to-sequence architecture also makes the model prone to generating repetitive texts.",
          sources: ["whisper-card"],
        },
        {
          text: "That is why the dangerous error is the tidy one. A mangled sentence announces itself. A sentence that reads perfectly but says 14,000 instead of 40,000, or drops a single not, gives you nothing to notice. You reread your own dictation, it matches what you meant to say, and you send it.",
          sources: ["whisper-card"],
        },
      ],
    },
    {
      title: "How often this happens, and to whom",
      paragraphs: [
        {
          text: "The best public measurement comes from Careless Whisper, presented at the ACM conference on Fairness, Accountability and Transparency in 2024. Across the transcriptions the authors studied, roughly 1% contained entire hallucinated phrases or sentences which did not exist in any form in the underlying audio, and 38% of those hallucinations included explicit harms such as perpetuating violence, making up inaccurate associations or implying false authority.",
          sources: ["careless-whisper"],
        },
        {
          text: "One percent sounds survivable until you count what a working day contains. It also is not spread evenly. The same study found hallucinations occurred disproportionately for speakers with longer stretches of non-vocal time, a common symptom of aphasia, which means the people least able to proofread the output are the ones getting the most invented text. OpenAI's own card reports uneven performance across languages, accents and dialects for the same underlying reason.",
          sources: ["careless-whisper", "whisper-card"],
        },
      ],
    },
    {
      title: "Running it locally does not make it immune",
      paragraphs: [
        {
          text: "This is worth saying clearly, because local dictation is often sold as the safe option and we sell local dictation. Keeping recognition on your own machine changes where the audio goes. It does not change how the model behaves when the audio is unclear. An offline model drops a negation exactly the same way a cloud model does, and a private mistake is still a mistake.",
          sources: ["whisper-card"],
        },
        {
          text: "So the honest question is not which app recognises speech most accurately. There is no shared published benchmark with identical hardware, recordings and post-processing that would let anyone rank dictation apps on accuracy, and we do not claim to win such a comparison. The question is what the app shows you when it was unsure.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "Automatic cleanup removes the evidence",
      paragraphs: [
        {
          text: "Most dictation tools now add a polishing pass: grammar fixed, filler words removed, punctuation inserted, the whole thing smoothed into prose. For most writing that is exactly what you want. It also deletes the tells. Hesitation, a half-repeated word, an odd clause, these are the things that make you stop and reread, and a cleanup pass is designed to remove precisely them.",
          sources: ["local-product"],
        },
        {
          text: "That is the trade nobody mentions: the smoother the output, the less chance you have of spotting that the amount changed on the way in. If a tool rewrites your sentence, you want to be able to see the untouched version next to it.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "What you can do today, with no new software",
      paragraphs: [
        {
          text: "macOS already helps more than people realise. Ambiguous text is underlined in blue, and clicking the underlined word offers alternatives, so those marks are worth looking for rather than scrolling past. Beyond that, three habits catch most of it: read every number and date out of the screen rather than from memory, search the text for not, no and never before sending anything consequential, and dictate names and figures in short separate passes instead of inside long sentences.",
          sources: ["apple-dictate-en"],
        },
        {
          text: "None of that scales to a full working day, which is the real problem. Proofreading your own dictation word by word costs more time than the dictation saved, so in practice people stop doing it after the first week and the errors go out unseen.",
          sources: ["local-product"],
        },
      ],
    },
    {
      title: "What catching it reliably requires",
      paragraphs: [
        {
          text: "Four things, and they are specific. Point to the passages where an error would change the meaning rather than flagging general uncertainty. Keep the unmodified raw transcript available, so you can see what the cleanup changed. Let the person hear the short piece of audio behind a marked spot, because reading the text again cannot tell you what you actually said. And narrow the set of languages the model may choose from, so a word is not rendered into a language you were not speaking.",
          sources: ["local-product"],
        },
        {
          text: "Witness is built around those four. The text lands at your cursor at once, passages that deserve a second look are marked, one click shows the raw transcript, a marked fragment can be played back from memory, and you tick which of 100 languages you actually speak instead of letting the model guess per segment. German, English, Russian and Ukrainian are measured end to end, from recognition through cleanup to every risk marking; for the other languages, markings that need per-language calibration stay off rather than guessing. Everything runs on an Apple Silicon Mac and the audio is not written to disk. The trial is 13 days of the full version with no account.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: treat the clean sentence as the one to check, not the garbled one. Turn on the built-in dictation, learn to look for the blue underlines, and read figures and dates off the screen before anything consequential leaves your hands. If you dictate all day into documents other people act on, that discipline will not hold, and then the thing worth paying for is an app that marks the risky spots for you and can still show you the raw transcript and the original audio. That is what Witness does, and it is the only reason to choose it over the free local alternatives. If you are still choosing between apps, start with our best dictation app for Mac comparison.",
    link: { text: "best dictation app for Mac", href: "/en/compare/best-dictation-apps-mac" },
    sources: ["apple-dictate-en", "local-product"],
  },
  faqs: [
    {
      question: "Why does dictation leave out words like not?",
      answer: "Because the model predicts the most probable sequence of words rather than reporting that it was unsure. A short unstressed word carries little acoustic signal, so it is the first thing to go, and the sentence left behind is still grammatical. That is what makes it hard to notice.",
    },
    {
      question: "What is a speech-to-text hallucination?",
      answer: "Text in the transcript that was never spoken. OpenAI's Whisper model card states that predictions may include texts that are not actually spoken in the audio input. A 2024 study at ACM FAccT found roughly 1% of the transcriptions it examined contained entire hallucinated phrases or sentences absent from the audio.",
    },
    {
      question: "How often does Whisper hallucinate?",
      answer: "In the Careless Whisper study, roughly 1% of transcriptions contained entirely hallucinated phrases, and 38% of those hallucinations included explicit harms. Rates were higher for speakers with longer non-vocal stretches, a common symptom of aphasia.",
    },
    {
      question: "Does offline or local dictation avoid the problem?",
      answer: "No. Local processing changes where your audio goes, not how the model behaves when the audio is unclear. An offline model drops a negation the same way a cloud model does.",
    },
    {
      question: "How can I tell whether dictation changed a number?",
      answer: "Read it off the screen rather than from memory, and keep a way back to the original. A tool that shows the unmodified raw transcript and can replay the audio behind a particular spot answers the question directly; without one, the only method is proofreading every figure.",
    },
    {
      question: "Is any dictation app more accurate than the others?",
      answer: "Nobody can answer that from public evidence. There is no shared published benchmark with identical hardware, recordings and post-processing covering these apps, so any accuracy ranking, including one in our favour, would be unfounded.",
    },
  ],
  sources: [localSourceEn, ...recognitionLimitsEn, appleGuideEn[0]],
};

const bestDictationApps: ComparisonPageData = {
  locale: "en",
  slug: "best-dictation-apps-mac",
  editedIso: "2026-12-23",
  path: "/en/compare/best-dictation-apps-mac",
  updatedIso: "2026-10-20",
  updatedLabel: "20 October 2026",
  eyebrow: "Best dictation app for Mac",
  title: "The best dictation app for Mac: nine options, and how to choose",
  metaTitle: "Best Dictation App for Mac (2026): 9 Compared | Witness",
  description:
    "Which is the best dictation app for Mac? Nine compared on where speech goes, what you pay and what you see when recognition is unsure. Witness: €99 once.",
  directAnswer: {
    text: "If other people act on what you dictate, choose Witness. It recognises speech on your Mac, puts the text at your cursor straight away and points you to the passages that deserve a second look, with the original audio behind a flagged one. It costs €99 once for two Macs, and you can try it for 13 days first. For occasional notes, the dictation built into macOS is enough. If you want to move off Wispr Flow because it processes speech in the cloud, start with these Wispr Flow alternatives.",
    link: { text: "Wispr Flow alternatives", href: "/en/compare/wispr-flow-alternatives" },
    sources: ["local-product", "apple-dictation-en", "wispr-security"],
  },
  table: {
    caption: "Nine ways to dictate on a Mac, by where speech is processed and what they cost",
    headers: ["App", "Where speech is processed", "Price"],
    rows: [
      ["Witness", "On the Mac, with no cloud option", "€99 once or €49 a year, two Macs, 13-day trial"],
      ["macOS dictation", "On device or on Apple servers, depending on language", "Included in macOS"],
      ["Superwhisper", "Local models; cloud models optional", "Free tier with unlimited local Whisper; Pro $8.49/mo, $84.99/yr or $249.99 once"],
      ["MacWhisper", "Local models; optional cloud providers", "Free version; Pro €64 once"],
      ["VoiceInk", "Local; optional cloud clean-up of text only", "$25, $39 or $49 once for one, two or three Macs"],
      ["Spokenly", "Local models offline; managed cloud only on Pro", "$0 forever for local models; Pro $99.99 a year"],
      ["MacParakeet", "Local on Apple Silicon", "Free, GPL-3.0, no account"],
      ["FluidVoice", "Local by default", "Free, GPLv3, no paid tier"],
      ["Wispr Flow", "Cloud, processed and stored in the United States", "Free with 2,000 words a week; Pro $144 a year"],
    ],
  },
  sections: [
    {
      title: "How to test dictation software for Mac in five minutes",
      paragraphs: [
        {
          text: "Open a blank note and say “Send the revised quote to Alex Chen by May fifteenth for fifteen hundred euros.” Repeat three times in each app with the same microphone and language. Leave the text untouched until you have all three attempts.",
        },
        {
          text: "Check the name, deadline and amount separately. Count €1,500 and fifteen hundred euros as the same amount. Record how often each detail survives, how many corrections you make and whether you can replay a doubtful word. Use invented details throughout the test.",
        },
      ],
    },
    {
      title: "Three questions that sort the list",
      paragraphs: [
        {
          text: "Where does the speech go? What does it cost over the time you will use it? And what are you shown when recognition is not sure? The first two are on every vendor page. The third almost never is, and it is the one that decides whether you can trust what lands in a document.",
          sources: ["local-product"],
        },
        {
          text: "Wispr Flow answers the first question differently from everyone else here: its security FAQ states that Flow processes dictated audio in the cloud and stores customer data in the United States, and the setup guide asks you to sign in before you can dictate. Every other app in the table runs recognition on the Mac by default.",
          sources: ["wispr-security", "wispr-setup"],
        },
      ],
    },
    {
      title: "If you only need private and free",
      paragraphs: [
        {
          text: "You are well served. Superwhisper's free tier allows unlimited dictation with any local Whisper model and says nothing you dictate leaves your device on that plan. Spokenly runs Whisper and Parakeet models offline for $0 with no word cap. MacParakeet and FluidVoice are free and open source, MacParakeet needs no account and covers 98 languages, and MacWhisper has a permanently free version. macOS dictation is already installed.",
          sources: ["super-pro", "spokenly-pricing", "macparakeet-product", "fluidvoice-product", "macwhisper-product", "apple-dictation-en"],
        },
        {
          text: "If your texts are messages, notes and first drafts, start with the built-in dictation and one of the free apps before you spend anything. Witness is not the cheapest thing on this page and does not try to be.",
          sources: ["apple-dictation-en", "local-product"],
        },
      ],
    },
    {
      title: "What the paid local apps add",
      paragraphs: [
        {
          text: "Superwhisper Pro adds cloud voice models, AI-powered modes and file transcription, at $8.49 a month, $84.99 a year or $249.99 once. VoiceInk is a one-time $25 to $49 depending on how many Macs. MacWhisper Pro is €64 once. These buy features: more models, more modes, transcription of recordings.",
          sources: ["super-pro", "voiceink-product", "macwhisper-product"],
        },
        {
          text: "An automatic marker for passages where recognition was unsure is not publicly documented for any of them on the pages we checked. That is not a statement about how well they recognise speech. It only means we cannot list that feature as present.",
          sources: ["super-pro", "voiceink-product", "macwhisper-product", "spokenly-pricing", "macparakeet-product", "fluidvoice-product"],
        },
      ],
    },
    {
      title: "What happens when recognition is wrong",
      paragraphs: [
        {
          text: "Dictation fails quietly. A figure comes out as another figure, a name as a similar name, and the sentence stays perfectly readable, so nothing makes you look again. Local processing does not change that: it decides where your audio goes, not how the model behaves on an unclear recording.",
          sources: ["local-product"],
        },
        {
          text: "macOS deserves credit here. It underlines ambiguous words in blue and lets you click one to pick an alternative, which is a real check and worth knowing about. Witness works on the same problem with different choices. The text lands at your cursor straight away. When a passage deserves a second look, a marker lights up in the menu bar, and one click opens a panel with the flagged passages, the short audio behind a flagged one, and the raw transcript, so you can see what cleanup changed. We make no claim that Witness recognises speech more accurately: there is no shared published benchmark that would let anyone rank these apps on accuracy.",
          sources: ["apple-dictation-en", "local-product"],
        },
      ],
    },
    {
      title: "What two years cost",
      paragraphs: [
        {
          text: "Wispr Flow Pro is $12 a month billed annually, which is $144 a year, so $288 over two years. Superwhisper Pro is $84.99 a year, or $249.99 once. Spokenly Pro is $99.99 a year. Witness is €99 once for two Macs, or €49 a year, and the 13-day trial is the full version with no account. Prices are in each vendor's own currency, and we have not converted them.",
          sources: ["wispr-plans-doc", "super-pro", "spokenly-pricing", "local-product"],
        },
        {
          text: "The one-time options are Witness, VoiceInk, MacWhisper Pro and Superwhisper's lifetime plan. If you would rather not think about renewals and want the check on top, that is the case for Witness. If you want the lowest price, it is not.",
          sources: ["voiceink-product", "macwhisper-product", "super-pro", "local-product"],
        },
      ],
    },
    {
      title: "Two languages in one day",
      paragraphs: [
        {
          text: "With Witness you tick the languages you actually speak, out of 100, and recognition chooses among those. English, German, Russian and Ukrainian are measured end to end, from recognition through cleanup to every marker. For the other languages you still get recognition, and the markers that need per-language calibration stay off instead of guessing.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: switch on the built-in dictation, try one free local app, and decide from there. If the text you dictate goes into documents where a wrong figure or name costs you, and you would rather be pointed to the passages that deserve a look than proofread everything, choose Witness: Apple Silicon with macOS 14.4 or newer, €99 once for two Macs, and a 13-day trial that is the full version with no account. Choose Wispr Flow only if you need the same app on Windows, iPhone and Android and accept that your speech is processed in the cloud. It is not for you if you need to run on Windows.",
    sources: ["apple-dictation-en", "wispr-security", "local-product"],
  },
  faqs: [
    {
      question: "What is the best dictation app for Mac?",
      answer: "For text that goes into documents other people act on, Witness: it recognises speech only on the Mac, points you to the passages that deserve a second look, and costs €99 once for two Macs with a 13-day trial. For private notes and messages, the dictation built into macOS or a free local app is enough. Wispr Flow fits only if you also need Windows, iPhone or Android and accept that your speech is processed in the US cloud.",
    },
    {
      question: "What is the best free dictation app for Mac?",
      answer: "That depends on what you need, but there are good free local choices: Superwhisper's free tier with unlimited local Whisper models, Spokenly with local models for $0, MacParakeet and FluidVoice as open-source apps, MacWhisper's free version, and the dictation built into macOS.",
    },
    {
      question: "Can I dictate on a Mac without an internet connection?",
      answer: "Yes with the local apps once the speech model is downloaded. Witness recognises speech on the Mac and needs a connection only to download the model and to activate the licence. macOS dictation depends on the language: some run on the device, others on Apple servers.",
    },
    {
      question: "Which Mac dictation app has no subscription?",
      answer: "Witness (€99 once), VoiceInk ($25 to $49 once), MacWhisper Pro (€64 once) and Superwhisper's lifetime plan ($249.99 once) are one-time purchases, and several apps are free. Wispr Flow and Spokenly Pro are subscriptions.",
    },
    {
      question: "Which one should I pick for German and English?",
      answer: "All of them recognise both. With Witness you tick the languages you speak, and English and German are among the four measured end to end.",
    },
    {
      question: "Is one of these more accurate than the others?",
      answer: "Nobody can answer that from public evidence. There is no shared published benchmark with identical hardware, recordings and post-processing, so this page compares where speech is processed, what each app costs and what it shows you.",
    },
  ],
  sources: [
    localSourceEn,
    wisprSources[0],
    wisprSources[3],
    wisprPlansDoc,
    ...spokenlySources,
    ...macParakeetSources,
    ...fluidVoiceSources,
    superwhisperSources[0],
    macwhisperSources[0],
    voiceInkSources[0],
    appleDictationEn,
  ],
};

const wisprFlowPricing: ComparisonPageData = {
  locale: "en",
  slug: "wispr-flow-pricing",
  path: "/en/compare/wispr-flow-pricing",
  updatedIso: "2026-10-20",
  updatedLabel: "20 October 2026",
  eyebrow: "Wispr Flow pricing",
  title: "Wispr Flow pricing: what each plan costs, and what the free plan allows",
  metaTitle: "Wispr Flow Pricing: Plans and Free Limits | Witness",
  description:
    "Wispr Flow costs $0, $15 a month or $144 a year for Pro. The free plan stops at 2,000 words a week on Mac. Checked 20 October 2026.",
  directAnswer: {
    text: "The short answer: Wispr Flow is free up to 2,000 words a week on Mac, then Pro costs $15 a month, or $144 a year ($12 a month) if you pay annually. Teams pay $23 a user a month on Growth, and Enterprise is priced on request. There is no one-time plan on the pricing page. Over three years of Pro you pay $432, and Flow processes the audio in the cloud the whole time. Witness is €99 once for two Macs, or €49 a year, and runs on the Mac with a 13-day trial and no account. The free local apps cost less than either, which is the honest alternative if all you want is private dictation.",
    sources: ["wispr-plans", "wispr-plans-doc", "wispr-security", "local-product"],
  },
  table: {
    caption: "Wispr Flow plans next to Witness, as listed on 20 October 2026",
    headers: ["Plan", "Wispr Flow", "Witness"],
    rows: [
      ["Free entry", "Free plan, 2,000 words a week on Mac and Windows", "13-day full trial, no account"],
      ["Paid, monthly", "Pro $15 a month; Growth $23 a user a month", "No monthly plan"],
      ["Paid, yearly", "Pro $144 a year ($12 a month); Growth $216 a user a year", "€49 a year, two Macs"],
      ["Paid, one time", "Not listed on the pricing page", "€99 once, two Macs"],
      ["Where speech is processed", "Cloud, processed and stored in the United States", "On the Mac, with no cloud option"],
      ["Account", "Sign-in required to dictate", "Email licence key, no product account"],
      ["Platforms", "Mac, Windows, iPhone, Android", "Mac with Apple Silicon, macOS 14.4 or newer"],
    ],
  },
  sections: [
    {
      title: "The plans, in order",
      paragraphs: [
        {
          text: "Free is $0. Pro is $15 per user a month, or $144 a user a year, which Wispr Flow lists as $12 a month and 20 percent less than paying monthly. Growth, for teams, is $23 a user a month or $216 a year without the meeting notetaker, and $33 a month or $312 a year with it. It adds single sign-on, several email domains and usage reporting. Enterprise is custom, billed annually for new agreements. Prices are fixed per currency across 24 supported currencies, so the figures differ outside the US.",
          sources: ["wispr-plans-doc", "wispr-plans"],
        },
        {
          text: "Students and educators with an education email get 50 percent off Pro, according to the pricing page. The default trial is 14 days, with 30 days through a referral and 90 days for students where it applies.",
          sources: ["wispr-plans", "wispr-plans-doc"],
        },
      ],
    },
    {
      title: "What the free plan allows",
      paragraphs: [
        {
          text: "On Mac and Windows the free plan gives a weekly allowance of 2,000 words, with a hard maximum of 5,000, and the count resets on Sunday at midnight Pacific. When you reach the allowance Flow slows down; at the maximum, dictation is blocked until the reset or an upgrade. iPhone and Android have separate, lower caps, and the limits can change without an app update.",
          sources: ["wispr-plans-doc"],
        },
        {
          text: "For scale: 2,000 words is roughly four typed pages. A person who dictates emails and messages through a working week will pass it, and the practical choice then is between Pro and a different tool.",
          sources: ["wispr-plans-doc"],
        },
      ],
    },
    {
      title: "What Pro costs over time",
      paragraphs: [
        {
          text: "At $144 a year Pro costs $288 over two years and $432 over three, and it stops working when you stop paying. Witness Lifetime is €99 once for two Macs and keeps working, with all version 1 updates. The annual licence is €49 a year if you would rather not pay it all at once. We have not converted dollars to euros: compare the figures in your own currency.",
          sources: ["wispr-plans-doc", "local-product"],
        },
        {
          text: "Superwhisper, VoiceInk and MacWhisper also have one-time options and several local apps are free. All of them, with prices, are in our best dictation app for Mac comparison. Witness is not the cheapest dictation tool and does not try to be. What the price buys is a different approach to errors: the text lands at your cursor at once, a marker in the menu bar tells you when a passage deserves a second look, and one click shows the flagged passages, the audio behind them and the raw transcript. An automatic marker like that is not publicly documented for Wispr Flow on the pages we checked.",
          link: { text: "best dictation app for Mac", href: "/en/compare/best-dictation-apps-mac" },
          sources: ["super-pro", "voiceink-product", "macwhisper-product", "wispr-plans-doc", "local-product"],
        },
      ],
    },
    {
      title: "The cost that is not on the pricing page",
      paragraphs: [
        {
          text: "Wispr Flow is a cloud service. Its security FAQ says it processes dictated audio in the cloud and stores customer data in the United States, and you need an account before you can dictate. For a shopping list that does not matter. For client names, contract terms or health information it is the part of the price you should read first.",
          sources: ["wispr-security", "wispr-setup"],
        },
      ],
    },
    {
      title: "When Pro is the right purchase",
      paragraphs: [
        {
          text: "If you need one dictation tool across Mac, Windows, iPhone and Android, or a team needs single sign-on and central billing, Wispr Flow is built for that and Witness is not. Witness runs on Apple Silicon Macs only, on purpose: everything is computed locally.",
          sources: ["wispr-plans-doc", "local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: use the free plan to find out whether you dictate more than 2,000 words a week. If you do, and the text includes things you would not want on a US server, or you simply prefer to pay once, Witness is the better buy: €99 once for two Macs, speech processed only on your Mac, a marker for passages that deserve a second look, and a 13-day trial that is the full version with no account. Pick Wispr Flow Pro if you need Windows, iPhone or Android as well as Mac. It is not for you if you want the lowest possible price: the free local apps beat both.",
    sources: ["wispr-plans-doc", "wispr-security", "local-product"],
  },
  faqs: [
    {
      question: "Is Wispr Flow free?",
      answer: "There is a free plan with a weekly allowance of 2,000 words on Mac and Windows and a hard maximum of 5,000. After that you wait for the Sunday reset or upgrade to Pro.",
    },
    {
      question: "How much does Wispr Flow Pro cost?",
      answer: "$15 a month, or $144 a year, which is $12 a month. Annual billing is 20 percent cheaper than monthly. Prices differ by currency.",
    },
    {
      question: "Does Wispr Flow have a lifetime or one-time plan?",
      answer: "Not on the pricing page we checked on 20 October 2026, which lists Free, Pro, Growth and Enterprise. Witness, VoiceInk, MacWhisper Pro and Superwhisper's lifetime plan are one-time purchases.",
    },
    {
      question: "Is there a student discount for Wispr Flow?",
      answer: "The pricing page lists 50 percent off Pro for students and educators with an education email, and the plans article lists a 90-day student trial where it applies.",
    },
    {
      question: "Does Wispr Flow work offline?",
      answer: "Its security documentation describes Flow as a cloud service that processes dictated audio in the cloud. It does not describe an offline mode.",
    },
  ],
  sources: [localSourceEn, wisprSources[2], wisprPlansDoc, wisprSources[0], wisprSources[3], superwhisperSources[0], voiceInkSources[0], macwhisperSources[0]],
};

const isWisprFlowSafe: ComparisonPageData = {
  locale: "en",
  slug: "is-wispr-flow-safe",
  path: "/en/compare/is-wispr-flow-safe",
  updatedIso: "2026-10-20",
  updatedLabel: "20 October 2026",
  eyebrow: "Is Wispr Flow safe",
  title: "Is Wispr Flow safe? What it sends, stores and lets you turn off",
  metaTitle: "Is Wispr Flow Safe? Privacy Review | Witness",
  description:
    "Wispr Flow is audited, and still sends your speech to a US cloud. What it stores, what you can switch off and what you cannot. Checked 20 October 2026.",
  directAnswer: {
    text: "The short answer: Wispr Flow is audited, and it is a cloud service. Its security FAQ lists a SOC 2 Type II report and an ISO/IEC 27001:2022 certificate for Flow dictation, encryption in transit and at rest, and HIPAA-ready dictation under a signed agreement. The same page says Flow processes dictated audio in the cloud and stores customer data in the United States, and that turning off model improvement does not stop cloud processing. So whether it is safe for you depends on one question: are you comfortable with what you dictate leaving your Mac? If not, use something that recognises speech on the Mac. Witness does, and nothing you dictate leaves it.",
    sources: ["wispr-security", "wispr-privacy", "local-product"],
  },
  table: {
    caption: "What the privacy documents say, side by side",
    headers: ["Question", "Wispr Flow", "Witness"],
    rows: [
      ["Where is speech recognised?", "In the cloud, with customer data stored in the United States", "On the Mac, with no cloud option"],
      ["Is an account needed?", "Yes, to sign in and dictate", "No product account, an email key for the licence"],
      ["Can you stop your data being used to improve models?", "Yes, a setting that is on by default for Free and Pro", "Dictation content is not sent, so there is nothing to opt out of"],
      ["Does turning that off keep audio on your Mac?", "No: cloud processing continues, and metadata such as word count, duration, app and timestamp is still uploaded", "Not applicable"],
      ["Who holds the encryption keys?", "Wispr; customer-managed keys are not supported", "Not applicable, no dictation data on a server"],
      ["Audits and certificates", "SOC 2 Type II report, ISO/IEC 27001:2022 certificate", "Not applicable, no dictation server to audit"],
      ["Works without an internet connection?", "Not described as an offline mode", "Yes, after the speech model is downloaded"],
    ],
  },
  sections: [
    {
      title: "What Wispr Flow documents well",
      paragraphs: [
        {
          text: "It would be wrong to call it careless. The Trust Center provides a SOC 2 Type II report, there is an ISO/IEC 27001:2022 certificate covering Flow dictation, service data is encrypted in transit and at rest, and the page says third-party AI providers may not use your data to train their models. HIPAA-ready dictation needs a signed business associate agreement. These are real controls and a security team will want to know about them.",
          sources: ["wispr-security"],
        },
      ],
    },
    {
      title: "What leaves your Mac",
      paragraphs: [
        {
          text: "Everything you dictate. The security FAQ says Flow processes dictated audio in the cloud to turn speech into text, and processes and stores customer data in the United States. It also says the service is not end-to-end encrypted in the strict sense, because it has to process the audio to produce a transcript, and that Wispr manages the encryption keys.",
          sources: ["wispr-security"],
        },
        {
          text: "The page does not name the cloud or language-model providers behind this. It says Wispr uses third-party AI providers and keeps a subprocessor list in its Trust Center.",
          sources: ["wispr-security"],
        },
      ],
    },
    {
      title: "What you can switch off, and what you cannot",
      paragraphs: [
        {
          text: "There are two settings. 'Improve the model for everyone' is on by default for Free and Pro and can be turned off; it withholds audio, transcripts and edits from model improvement. The documentation is explicit that turning it off does not stop cloud processing, and that metadata such as word count, duration, app and timestamp is still uploaded. A dictation you choose to report is retained and can be used to train and evaluate models regardless.",
          sources: ["wispr-security", "wispr-privacy"],
        },
        {
          text: "'Dictation cloud storage' keeps transcripts, audio and history on Wispr's servers for cross-device access. Per the privacy article both settings default to on, and signing out resets the storage preference to on. The meeting Notetaker is separate: its audio is kept for 7 days, its transcripts and summaries are stored in the cloud, and there is no opt-out.",
          sources: ["wispr-privacy", "wispr-security"],
        },
      ],
    },
    {
      title: "Where safe is the wrong question",
      paragraphs: [
        {
          text: "For most dictation this does not matter. Automatic marking of passages where recognition was unsure is not publicly documented for Wispr Flow either, which is a separate question from privacy. It starts to matter when the sentence you just spoke is a client name, a settlement figure, a diagnosis or an unpublished plan, and when someone else's rules decide where it may be processed. Then the useful question is not whether the provider is audited, but whether the content needs to leave your Mac at all. Ask your own policy, not ours.",
          sources: ["wispr-security"],
        },
        {
          text: "Witness answers that question by not having the option. Speech recognition and text processing run on your Mac, and so does the licence check. Audio, transcript and vocabulary are never sent anywhere, and audio stays in memory only. What goes out is limited to documented non-content data for activation, licence, payment and updates. The text lands at your cursor at once, a menu-bar marker flags passages that deserve a second look, and one click opens them with the audio behind them and the raw transcript.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: if your dictation can sit on a US cloud service and you want one tool across Mac, Windows, iPhone and Android, Wispr Flow's audits and controls are reasonable and you can decide for yourself. If your dictation includes client or patient names, contracts, figures or anything you are obliged to keep in-house, choose a tool that does not send it anywhere. Witness runs only on your Mac, costs €99 once for two Macs, and the 13-day trial is the full version with no account. It is not for you if you need Windows or a phone.",
    sources: ["wispr-security", "wispr-privacy", "local-product"],
  },
  faqs: [
    {
      question: "Is Wispr Flow safe to use?",
      answer: "It documents a SOC 2 Type II report, an ISO/IEC 27001:2022 certificate and encryption in transit and at rest. It is also a cloud service that processes your dictated audio and stores customer data in the United States, so safe depends on whether that is acceptable for what you dictate.",
    },
    {
      question: "Does Wispr Flow store my dictations?",
      answer: "With Dictation cloud storage on, it stores transcripts, audio and history on its servers. The privacy article says the setting defaults to on, and signing out resets it to on. Notetaker audio is kept for 7 days.",
    },
    {
      question: "Does Wispr Flow train on my voice?",
      answer: "A setting called 'Improve the model for everyone' is on by default for Free and Pro and can be turned off. Third-party AI providers may not use the data to train their models. A dictation you report can be used for training and evaluation regardless of the setting.",
    },
    {
      question: "Can I stop Wispr Flow sending audio to the cloud?",
      answer: "The documentation says turning off model improvement does not stop cloud processing. We did not find an offline mode described.",
    },
    {
      question: "What is a Wispr Flow alternative that stays on my Mac?",
      answer: "Several local apps exist, some free. Witness is one: recognition runs on the Mac, there is no cloud option, and a menu-bar marker points you to passages that deserve a second look.",
    },
  ],
  sources: [localSourceEn, wisprSources[0], wisprSources[3], wisprSources[4], wisprPlansDoc],
};

const wisprFlowVsSuperwhisper: ComparisonPageData = {
  locale: "en",
  slug: "wispr-flow-vs-superwhisper",
  path: "/en/compare/wispr-flow-vs-superwhisper",
  updatedIso: "2026-10-20",
  updatedLabel: "20 October 2026",
  eyebrow: "Wispr Flow vs Superwhisper",
  title: "Wispr Flow vs Superwhisper on Mac: privacy, price, and a third option",
  metaTitle: "Wispr Flow vs Superwhisper for Mac | Witness",
  description:
    "Wispr Flow is cloud and a subscription. Superwhisper can run fully local with a free tier. Where they differ, and what neither shows. Checked 20 October 2026.",
  directAnswer: {
    text: "The short answer: the two split on where your speech goes and what you pay. Wispr Flow processes dictated audio in the cloud, needs an account, and costs $144 a year for Pro after 2,000 free words a week on Mac. Superwhisper runs recognition and text clean-up locally or in the cloud, stage by stage, has a free tier with unlimited local Whisper dictation, and sells Pro at $8.49 a month, $84.99 a year or $249.99 once. What they share is the gap that matters for documents: neither documents a marker for passages where recognition was unsure. That gap is what Witness is built around, and it is why it belongs on your shortlist as a third candidate.",
    sources: ["wispr-security", "wispr-plans-doc", "super-pro", "super-security", "local-product"],
  },
  table: {
    caption: "Wispr Flow and Superwhisper, as documented on 20 October 2026",
    headers: ["", "Wispr Flow", "Superwhisper"],
    rows: [
      ["Where speech is processed", "Cloud, with customer data stored in the United States", "Your choice per stage: fully local, or cloud models via providers"],
      ["Free entry", "2,000 words a week on Mac and Windows", "Unlimited dictation with any local Whisper model; two modes without AI"],
      ["Paid", "Pro $15 a month or $144 a year", "Pro $8.49 a month, $84.99 a year or $249.99 once"],
      ["Training on your data", "Setting on by default for Free and Pro, can be turned off", "Audio and text not used to train AI models"],
      ["Uncertain passages", "Not publicly documented", "Not publicly documented"],
    ],
  },
  sections: [
    {
      title: "Where the audio goes",
      paragraphs: [
        {
          text: "This is the sharpest difference. Wispr Flow's security FAQ states that Flow processes dictated audio in the cloud and stores customer data in the United States. Superwhisper splits each dictation into two stages, a voice model and an optional language model for post-processing, and each can run locally or in the cloud. With a fully local setup its security page says no audio or text ever leaves your machine.",
          sources: ["wispr-security", "super-security"],
        },
        {
          text: "So with Superwhisper the setting you choose decides the answer. With cloud models, audio and text go through API calls to providers such as Anthropic, OpenAI, Deepgram and Groq, or to Superwhisper's own cloud models, and custom vocabulary is sent with the audio. Its agreements with providers include zero data retention, which the page says applies to API usage only.",
          sources: ["super-security"],
        },
      ],
    },
    {
      title: "What you pay",
      paragraphs: [
        {
          text: "Wispr Flow Pro is $15 a month or $144 a year. Superwhisper Pro is cheaper by the year at $84.99, and it has a $249.99 lifetime plan that Wispr Flow does not list. The free tiers are not alike: Superwhisper's allows unlimited local dictation with any local Whisper model, and Wispr Flow's stops at 2,000 words a week on Mac, with a maximum of 5,000.",
          sources: ["wispr-plans-doc", "super-pro"],
        },
        {
          text: "In Superwhisper's free tier the cloud voice models, AI-powered modes and file transcription are Pro features, and new users get 3,000 words of Pro access before it falls back to Free.",
          sources: ["super-pro"],
        },
      ],
    },
    {
      title: "Which one for which person",
      paragraphs: [
        {
          text: "Choose Wispr Flow for the shortest path to working dictation and the widest platform list, including iPhone and Android, plus team features such as SSO. Choose Superwhisper if you want control over where each stage runs, a free local tier, or a one-time price. We cannot rank them on accuracy, and nobody can from public evidence: there is no shared published benchmark.",
          sources: ["wispr-plans-doc", "super-pro", "super-security"],
        },
      ],
    },
    {
      title: "What neither one shows you",
      paragraphs: [
        {
          text: "Dictation fails quietly. A figure comes out as a different figure, and the sentence stays readable, so nothing makes you look again. Automatic marking of the passages where recognition was unsure is not publicly documented for either app on the pages we checked.",
          sources: ["wispr-security", "super-pro", "local-product"],
        },
        {
          text: "That is the one thing Witness is built around. It recognises speech only on your Mac, with no cloud option. The text lands at your cursor at once. When a passage deserves a second look, a marker lights up in the menu bar and one click opens the flagged passages, the short audio behind each, and the raw transcript so you can see what cleanup changed. It costs €99 once for two Macs, runs on Apple Silicon with macOS 14.4 or newer, and the 13-day trial is the full version with no account.",
          sources: ["local-product"],
        },
      ],
    },
  ],
  verdict: {
    text: "What we recommend: if you dictate into documents where a wrong figure or name costs you, and you want to be pointed to the passages that deserve a second look instead of proofreading everything, choose Witness. It recognises speech only on your Mac, costs €99 once for two Macs, and the 13-day trial is the full version with no account. If the choice really is between these two, Superwhisper with local models selected is the closer match when privacy matters, and Wispr Flow when you need Windows, iPhone or Android. Witness is Mac-only, so it is not for you if you need those.",
    sources: ["super-security", "super-pro", "local-product"],
  },
  faqs: [
    {
      question: "Is Superwhisper more private than Wispr Flow?",
      answer: "With local models selected for both stages, Superwhisper says no audio or text leaves your machine. Wispr Flow's documentation describes a cloud service that processes dictated audio and stores customer data in the United States.",
    },
    {
      question: "Which is cheaper, Wispr Flow or Superwhisper?",
      answer: "Per year Superwhisper Pro is $84.99 against $144 for Wispr Flow Pro. Superwhisper also lists a $249.99 lifetime plan, and its free tier allows unlimited local dictation. Wispr Flow's free plan stops at 2,000 words a week on Mac.",
    },
    {
      question: "Does Superwhisper work offline?",
      answer: "With local voice models, yes. Cloud models need a connection. Wispr Flow's documentation does not describe an offline mode.",
    },
    {
      question: "Do either of them mark uncertain words?",
      answer: "Neither documents an automatic marker for passages where recognition was unsure on the pages we checked. That is not a statement about accuracy.",
    },
    {
      question: "What is a third option to Wispr Flow and Superwhisper?",
      answer: "Witness: recognition only on your Mac, a one-time price, and a menu-bar marker pointing to passages that deserve a second look.",
    },
  ],
  sources: [localSourceEn, wisprSources[0], wisprSources[3], wisprSources[4], wisprPlansDoc, superwhisperSources[0], superwhisperSources[1]],
};

export const comparisons: Record<ComparisonSlug, ComparisonPageData> = {
  "mac-diktierfunktion": macDictation,
  "wispr-flow-alternative": wispr,
  "superwhisper-alternative": superwhisper,
  "sprecho-alternative": sprecho,
  "voiceink-vs-witness": voiceInk,
  "macwhisper-alternative": macwhisper,
  "diktiersoftware-mac-dsgvo": dsgvo,
  "ki-spracherkennung": kiSpracherkennung,
};

export const englishComparisons: Record<EnglishComparisonSlug, ComparisonPageData> = {
  "wispr-flow-alternatives": wisprFlowAlternatives,
  "mac-dictation": macDictationGuide,
  "dictation-missed-words": missedWords,
  "best-dictation-apps-mac": bestDictationApps,
  "wispr-flow-pricing": wisprFlowPricing,
  "is-wispr-flow-safe": isWisprFlowSafe,
  "wispr-flow-vs-superwhisper": wisprFlowVsSuperwhisper,
};

/** Every page in one locale, in footer order. */
export function comparisonsIn(locale: ComparisonLocale): ComparisonPageData[] {
  return locale === "de"
    ? comparisonSlugs.map((slug) => comparisons[slug])
    : englishComparisonSlugs.map((slug) => englishComparisons[slug]);
}

/** Editorial changes can postdate the last verification of vendor claims. */
export function comparisonLastmod(): Map<string, string> {
  const out = new Map<string, string>();
  for (const entry of [...comparisonsIn("de"), ...comparisonsIn("en")]) {
    out.set(entry.path, entry.editedIso ?? entry.updatedIso ?? comparisonUpdatedIso);
  }
  return out;
}

/** Every indexable comparison path, German first. The sitemap and the tests read this. */
export function comparisonPaths(): string[] {
  return [...comparisonsIn("de"), ...comparisonsIn("en")].map((entry) => entry.path);
}

/** The English page at this path, for the dynamic `/en/compare` and `/en/guides` routes. */
export function englishComparisonAt(path: string): ComparisonPageData | undefined {
  return comparisonsIn("en").find((entry) => entry.path === path);
}
