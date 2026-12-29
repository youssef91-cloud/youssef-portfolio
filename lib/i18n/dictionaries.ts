export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export type Experience = {
  company: string
  client?: string
  role: string
  period: string
  location: string
  context?: string
  responsibilities: string[]
  stack: string[]
}

export type Project = {
  title: string
  sector: string
  summary: string
  outcomes: string[]
  stack: string[]
}

export type SkillGroup = {
  id: string
  title: string
  items: string[]
}

const en = {
  meta: {
    title: 'Youssef EL KHATTAB — QA Engineer & Test Automation Engineer | Paris',
    description:
      'QA and test automation engineer with 5+ years of experience in insurance and automotive. Test strategy, functional validation, API testing, Playwright, Cypress and Robot Framework.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Work',
    contact: 'Contact',
    menu: 'Open menu',
    close: 'Close menu',
    language: 'Language',
    theme: 'Toggle light / dark mode',
    skip: 'Skip to content',
  },
  hero: {
    status: 'Available for new QA missions',
    title: 'QA Engineer | Test Automation Engineer',
    headline: 'Building Quality Into Every Digital Experience.',
    intro:
      'I help product teams ship reliable software — from test strategy and functional validation to API testing and automated regression suites built with Playwright, Cypress and Robot Framework.',
    years: '5+ years of experience',
    location: 'Paris, France',
    ctaWork: 'Explore My Work',
    ctaCv: 'Download My CV',
    ctaContact: 'Contact Me',
    runner: {
      label: 'Live quality pipeline',
      suite: 'regression suite',
      passed: 'passed',
      running: 'running',
      done: 'All checks passed',
    },
  },
  about: {
    eyebrow: 'About me',
    title: 'Quality is a strategy, not a final step.',
    paragraphs: [
      'I am a QA and test automation engineer with more than 5 years of experience in the insurance and automotive sectors. I work on high business-value projects where reliability directly impacts customers, advisors and revenue.',
      'My scope covers the full quality lifecycle: defining test strategies and plans, designing test cases, running functional, end-to-end and exploratory campaigns, testing APIs, and building automated regression suites that teams can trust.',
      'Used to Agile and Scrum environments and international teams, I work closely with Product Owners, developers and business stakeholders to catch risks early and support confident Go/No-Go decisions.',
    ],
    highlights: [
      { title: 'Test strategy & planning', text: 'Risk-based strategies and test plans aligned with business priorities.' },
      { title: 'Functional & E2E testing', text: 'End-to-end, exploratory and regression campaigns across complex journeys.' },
      { title: 'Test automation', text: 'Maintainable suites with Playwright, Cypress and Robot Framework.' },
      { title: 'API testing', text: 'Contract and behaviour validation with Postman, Insomnia and Bruno.' },
      { title: 'Agile & Scrum', text: 'Embedded in squads, from refinement to release ceremonies.' },
      { title: 'International teams', text: 'Daily collaboration in English with teams across Europe.' },
    ],
    sectors: 'Sectors',
    sectorList: ['Insurance', 'Automotive', 'Supply chain'],
  },
  experience: {
    eyebrow: 'Professional experience',
    title: 'A track record across critical products.',
    context: 'Project context',
    responsibilities: 'Key responsibilities',
    stack: 'Technical environment',
    client: 'Client',
    items: [
      {
        company: 'Renault Group',
        role: 'QA Engineer',
        period: 'Feb 2025 — Present',
        location: 'Île-de-France, France',
        context:
          'Business web application used by service advisors to manage automotive appointments for Italy and Germany. The application interacts with several other web applications and systems throughout the appointment booking journey.',
        responsibilities: [
          'Define test strategies and test plans for new features and enhancements.',
          'Analyze user stories and design test cases in Jira Xray, in English.',
          'Execute end-to-end, exploratory and regression testing campaigns.',
          'Create, qualify and track defects with Product and Development teams.',
          'Participate in business test sessions and Go/No-Go release meetings.',
          'Validate an AI chatbot integrated into the application.',
          'Analyze production incidents and reproduce them in test environments.',
          'Design and execute API tests using Insomnia and Bruno.',
          'Identify automation opportunities based on criticality and execution frequency.',
          'Develop and maintain automated tests to strengthen regression coverage.',
        ],
        stack: ['Jira', 'Jira Xray', 'Confluence', 'Bruno', 'Insomnia', 'GitLab', 'Playwright', 'TypeScript', 'Cypress', 'AI'],
      },
      {
        company: 'Sogeti (Capgemini Group)',
        client: 'Matmut Assurance',
        role: 'Test Automation Engineer',
        period: 'Apr 2024 — Jan 2025',
        location: 'France',
        context:
          'A 10-person test team working in an Agile environment, covering the Matmut website and a business application used by advisors.',
        responsibilities: [
          'Develop and maintain automated test scripts using Robot Framework.',
          'Improve functional coverage and regression reliability.',
          'Analyze and monitor automated test results.',
          'Create test documentation in Confluence.',
          'Manage defects in SpiraTest.',
          'Build Azure DevOps and OpenShift pipelines to execute automated tests.',
        ],
        stack: ['Robot Framework', 'Python', 'Azure DevOps', 'OpenShift', 'SpiraTest', 'Allure', 'Confluence'],
      },
      {
        company: 'Sogeti (Capgemini Group)',
        client: 'MAIF Assurance',
        role: 'Functional Tester & Test Automation Engineer',
        period: 'Jun 2022 — Mar 2024',
        location: 'France',
        responsibilities: [
          'Define test strategy and test plans.',
          'Write test cases in Jira Xray.',
          'Report and track defects and incidents.',
          'Develop and maintain Robot Framework automated tests.',
          'Execute functional and automated tests.',
          'Build Jenkins pipelines.',
          'Research and create test datasets.',
          'Test APIs using Postman.',
          'Analyze errors using Kibana and Dynatrace.',
          'Collaborate with developers to cover functional scenarios.',
        ],
        stack: ['Robot Framework', 'Python', 'Jenkins', 'GitHub', 'Jira Xray', 'Postman', 'Kibana', 'Dynatrace', 'DBeaver', 'ReportPortal', 'Selenoid', 'Datasetto'],
      },
      {
        company: 'Kurage',
        role: 'QA Test Engineer',
        period: 'Apr 2021 — May 2022',
        location: 'France',
        context: 'Development of a stock and supply management application.',
        responsibilities: [
          'Analyze user needs through functional studies.',
          'Draft technical specifications based on functional specifications.',
          'Write test cases to validate application requirements.',
          'Execute tests to ensure application quality and reliability.',
          'Produce technical documentation and user guides.',
        ],
        stack: ['Functional specifications', 'Test cases', 'Documentation'],
      },
    ] as Experience[],
  },
  skills: {
    eyebrow: 'Technical skills',
    title: 'A toolbox built for reliable delivery.',
    all: 'All',
    groups: [
      {
        id: 'testing',
        title: 'Testing',
        items: ['Test strategy & planning', 'Test case design', 'Functional testing', 'End-to-end testing', 'Exploratory testing', 'Regression testing', 'API testing', 'Agile / Scrum'],
      },
      {
        id: 'automation',
        title: 'Test automation',
        items: ['Playwright', 'Cypress', 'Robot Framework', 'TypeScript', 'JavaScript', 'Python', 'Page Object Model'],
      },
      { id: 'api', title: 'API tools', items: ['Postman', 'Insomnia', 'Bruno'] },
      { id: 'cicd', title: 'CI/CD', items: ['Jenkins', 'GitLab', 'GitHub Actions', 'Azure DevOps', 'OpenShift'] },
      { id: 'management', title: 'Test management', items: ['Jira', 'Jira Xray', 'SpiraTest', 'Confluence'] },
      { id: 'reporting', title: 'Reporting & observability', items: ['Allure Report', 'ReportPortal', 'Kibana', 'Dynatrace'] },
      { id: 'other', title: 'Other', items: ['SQL', 'DBeaver'] },
    ] as SkillGroup[],
  },
  projects: {
    eyebrow: 'Selected work',
    title: 'Quality missions with measurable impact.',
    outcomes: 'What I delivered',
    items: [
      {
        title: 'Automotive appointment platform',
        sector: 'Renault Group · Automotive',
        summary:
          'End-to-end quality ownership of a multi-country booking application for service advisors, connected to several upstream and downstream systems.',
        outcomes: [
          'Test strategy and Xray test repository for Italy and Germany journeys',
          'Playwright & TypeScript regression suite on critical paths',
          'Validation of an integrated AI chatbot',
        ],
        stack: ['Playwright', 'TypeScript', 'Jira Xray', 'Bruno'],
      },
      {
        title: 'Insurance CI test pipelines',
        sector: 'Matmut · Insurance',
        summary:
          'Industrialised automated test execution for a public website and an advisor application within a 10-person test team.',
        outcomes: [
          'Robot Framework suites with improved regression reliability',
          'Azure DevOps and OpenShift pipelines for automated runs',
          'Allure reporting for fast result analysis',
        ],
        stack: ['Robot Framework', 'Python', 'Azure DevOps', 'OpenShift'],
      },
      {
        title: 'Functional & API validation',
        sector: 'MAIF · Insurance',
        summary:
          'Combined functional testing and automation for insurance products, from test datasets to production-grade diagnostics.',
        outcomes: [
          'Jenkins pipelines running Robot Framework campaigns',
          'API test collections with Postman',
          'Root-cause analysis with Kibana and Dynatrace',
        ],
        stack: ['Robot Framework', 'Jenkins', 'Postman', 'Kibana'],
      },
    ] as Project[],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build quality into your next release.",
    text: 'Open to QA Engineer and Test Automation opportunities in Paris, remotely or with international teams. Send a message and I will get back to you quickly.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    location: 'Location',
    form: {
      name: 'Name',
      email: 'Email',
      company: 'Company (optional)',
      subject: 'Subject',
      message: 'Message',
      placeholderMessage: 'Tell me about your project or role…',
      submit: 'Send message',
      sending: 'Sending…',
      note: 'Your message is sent directly from this site. I will reply to the email address you provide.',
      success: 'Thank you! Your message has been sent. I will get back to you soon.',
      errors: {
        validation: 'Please check the fields: name, a valid email, a subject and a message of at least 10 characters.',
        rateLimit: 'Too many messages sent. Please try again in a few minutes.',
        tooFast: 'That was quick! Please take a moment and try again.',
        notConfigured: 'The contact form is temporarily unavailable. Please email me directly.',
        generic: 'Your message could not be sent. Please try again or email me directly.',
      },
    },
  },
  footer: {
    rights: 'All rights reserved.',
    built: 'Designed and tested with care.',
    top: 'Back to top',
  },
}

export type Dictionary = typeof en

const fr: Dictionary = {
  meta: {
    title: 'Youssef EL KHATTAB — Ingénieur QA & Automatisation des tests | Paris',
    description:
      "Ingénieur QA et automatisation des tests avec plus de 5 ans d'expérience dans l'assurance et l'automobile. Stratégie de test, recette fonctionnelle, tests API, Playwright, Cypress et Robot Framework.",
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    experience: 'Expériences',
    skills: 'Compétences',
    projects: 'Réalisations',
    contact: 'Contact',
    menu: 'Ouvrir le menu',
    close: 'Fermer le menu',
    language: 'Langue',
    theme: 'Basculer mode clair / sombre',
    skip: 'Aller au contenu',
  },
  hero: {
    status: 'Disponible pour de nouvelles missions QA',
    title: 'Ingénieur QA | Ingénieur Automatisation des tests',
    headline: 'La qualité au cœur de chaque expérience digitale.',
    intro:
      "J'aide les équipes produit à livrer des logiciels fiables — de la stratégie de test et la recette fonctionnelle jusqu'aux tests API et aux campagnes de non-régression automatisées avec Playwright, Cypress et Robot Framework.",
    years: "Plus de 5 ans d'expérience",
    location: 'Paris, France',
    ctaWork: 'Découvrir mon travail',
    ctaCv: 'Télécharger mon CV',
    ctaContact: 'Me contacter',
    runner: {
      label: 'Pipeline qualité en direct',
      suite: 'suite de non-régression',
      passed: 'réussis',
      running: 'en cours',
      done: 'Tous les contrôles sont validés',
    },
  },
  about: {
    eyebrow: 'À propos',
    title: "La qualité est une stratégie, pas une étape finale.",
    paragraphs: [
      "Ingénieur QA et automatisation des tests, j'ai plus de 5 ans d'expérience dans les secteurs de l'assurance et de l'automobile. J'interviens sur des projets à forte valeur métier, où la fiabilité impacte directement les clients, les conseillers et le chiffre d'affaires.",
      "Mon périmètre couvre l'ensemble du cycle qualité : définition des stratégies et plans de test, conception des cas de test, campagnes fonctionnelles, de bout en bout et exploratoires, tests d'API, et mise en place de suites de non-régression automatisées sur lesquelles les équipes peuvent compter.",
      "Habitué aux environnements Agile et Scrum ainsi qu'aux équipes internationales, je travaille au plus près des Product Owners, des développeurs et des équipes métier pour détecter les risques au plus tôt et sécuriser les décisions de Go/No-Go.",
    ],
    highlights: [
      { title: 'Stratégie & plan de test', text: 'Des stratégies basées sur les risques, alignées sur les priorités métier.' },
      { title: 'Tests fonctionnels & E2E', text: 'Campagnes de bout en bout, exploratoires et de non-régression sur des parcours complexes.' },
      { title: 'Automatisation des tests', text: 'Des suites maintenables avec Playwright, Cypress et Robot Framework.' },
      { title: 'Tests API', text: 'Validation des contrats et des comportements avec Postman, Insomnia et Bruno.' },
      { title: 'Agile & Scrum', text: "Intégré aux squads, de l'affinage aux cérémonies de mise en production." },
      { title: 'Équipes internationales', text: 'Collaboration quotidienne en anglais avec des équipes en Europe.' },
    ],
    sectors: "Secteurs",
    sectorList: ['Assurance', 'Automobile', 'Gestion des stocks'],
  },
  experience: {
    eyebrow: 'Expériences professionnelles',
    title: 'Un parcours au service de produits critiques.',
    context: 'Contexte du projet',
    responsibilities: 'Missions principales',
    stack: 'Environnement technique',
    client: 'Client',
    items: [
      {
        company: 'Renault Group',
        role: 'Ingénieur QA',
        period: 'Févr. 2025 — Aujourd’hui',
        location: 'Île-de-France, France',
        context:
          "Application web métier utilisée par les conseillers service pour gérer les rendez-vous après-vente en Italie et en Allemagne. L'application interagit avec plusieurs autres applications et systèmes tout au long du parcours de prise de rendez-vous.",
        responsibilities: [
          'Définir les stratégies et plans de test pour les nouvelles fonctionnalités et évolutions.',
          'Analyser les user stories et concevoir les cas de test dans Jira Xray, en anglais.',
          'Exécuter les campagnes de tests de bout en bout, exploratoires et de non-régression.',
          'Créer, qualifier et suivre les anomalies avec les équipes Produit et Développement.',
          'Participer aux sessions de recette métier et aux comités Go/No-Go.',
          "Valider un chatbot IA intégré à l'application.",
          'Analyser les incidents de production et les reproduire en environnement de test.',
          'Concevoir et exécuter les tests API avec Insomnia et Bruno.',
          "Identifier les opportunités d'automatisation selon la criticité et la fréquence d'exécution.",
          'Développer et maintenir les tests automatisés pour renforcer la couverture de non-régression.',
        ],
        stack: ['Jira', 'Jira Xray', 'Confluence', 'Bruno', 'Insomnia', 'GitLab', 'Playwright', 'TypeScript', 'Cypress', 'IA'],
      },
      {
        company: 'Sogeti (Groupe Capgemini)',
        client: 'Matmut Assurance',
        role: 'Ingénieur Automatisation des tests',
        period: 'Avr. 2024 — Janv. 2025',
        location: 'France',
        context:
          "Équipe de test de 10 personnes en environnement Agile, couvrant le site web Matmut et une application métier utilisée par les conseillers.",
        responsibilities: [
          'Développer et maintenir les scripts de tests automatisés avec Robot Framework.',
          'Améliorer la couverture fonctionnelle et la fiabilité de la non-régression.',
          'Analyser et suivre les résultats des tests automatisés.',
          'Rédiger la documentation de test dans Confluence.',
          'Gérer les anomalies dans SpiraTest.',
          "Mettre en place des pipelines Azure DevOps et OpenShift pour l'exécution des tests automatisés.",
        ],
        stack: ['Robot Framework', 'Python', 'Azure DevOps', 'OpenShift', 'SpiraTest', 'Allure', 'Confluence'],
      },
      {
        company: 'Sogeti (Groupe Capgemini)',
        client: 'MAIF Assurance',
        role: 'Testeur fonctionnel & Ingénieur Automatisation',
        period: 'Juin 2022 — Mars 2024',
        location: 'France',
        responsibilities: [
          'Définir la stratégie et les plans de test.',
          'Rédiger les cas de test dans Jira Xray.',
          'Remonter et suivre les anomalies et incidents.',
          'Développer et maintenir les tests automatisés Robot Framework.',
          'Exécuter les tests fonctionnels et automatisés.',
          'Mettre en place des pipelines Jenkins.',
          'Rechercher et constituer les jeux de données de test.',
          'Tester les API avec Postman.',
          'Analyser les erreurs avec Kibana et Dynatrace.',
          'Collaborer avec les développeurs pour couvrir les scénarios fonctionnels.',
        ],
        stack: ['Robot Framework', 'Python', 'Jenkins', 'GitHub', 'Jira Xray', 'Postman', 'Kibana', 'Dynatrace', 'DBeaver', 'ReportPortal', 'Selenoid', 'Datasetto'],
      },
      {
        company: 'Kurage',
        role: 'Ingénieur Test QA',
        period: 'Avr. 2021 — Mai 2022',
        location: 'France',
        context: "Développement d'une application de gestion des stocks et des approvisionnements.",
        responsibilities: [
          'Analyser les besoins utilisateurs au travers d’études fonctionnelles.',
          'Rédiger les spécifications techniques à partir des spécifications fonctionnelles.',
          "Rédiger les cas de test pour valider les exigences de l'application.",
          "Exécuter les tests pour garantir la qualité et la fiabilité de l'application.",
          'Produire la documentation technique et les guides utilisateurs.',
        ],
        stack: ['Spécifications fonctionnelles', 'Cas de test', 'Documentation'],
      },
    ],
  },
  skills: {
    eyebrow: 'Compétences techniques',
    title: 'Une boîte à outils pensée pour des livraisons fiables.',
    all: 'Toutes',
    groups: [
      {
        id: 'testing',
        title: 'Tests',
        items: ['Stratégie & plan de test', 'Conception des cas de test', 'Tests fonctionnels', 'Tests de bout en bout', 'Tests exploratoires', 'Tests de non-régression', 'Tests API', 'Agile / Scrum'],
      },
      {
        id: 'automation',
        title: 'Automatisation',
        items: ['Playwright', 'Cypress', 'Robot Framework', 'TypeScript', 'JavaScript', 'Python', 'Page Object Model'],
      },
      { id: 'api', title: 'Outils API', items: ['Postman', 'Insomnia', 'Bruno'] },
      { id: 'cicd', title: 'CI/CD', items: ['Jenkins', 'GitLab', 'GitHub Actions', 'Azure DevOps', 'OpenShift'] },
      { id: 'management', title: 'Gestion des tests', items: ['Jira', 'Jira Xray', 'SpiraTest', 'Confluence'] },
      { id: 'reporting', title: 'Reporting & observabilité', items: ['Allure Report', 'ReportPortal', 'Kibana', 'Dynatrace'] },
      { id: 'other', title: 'Autres', items: ['SQL', 'DBeaver'] },
    ],
  },
  projects: {
    eyebrow: 'Réalisations',
    title: 'Des missions qualité à impact mesurable.',
    outcomes: 'Ce que j’ai livré',
    items: [
      {
        title: 'Plateforme de rendez-vous après-vente',
        sector: 'Renault Group · Automobile',
        summary:
          "Prise en charge de bout en bout de la qualité d'une application de réservation multi-pays pour les conseillers service, connectée à plusieurs systèmes amont et aval.",
        outcomes: [
          'Stratégie de test et référentiel Xray pour les parcours Italie et Allemagne',
          'Suite de non-régression Playwright & TypeScript sur les parcours critiques',
          "Validation d'un chatbot IA intégré",
        ],
        stack: ['Playwright', 'TypeScript', 'Jira Xray', 'Bruno'],
      },
      {
        title: 'Pipelines de tests CI pour l’assurance',
        sector: 'Matmut · Assurance',
        summary:
          "Industrialisation de l'exécution des tests automatisés pour un site public et une application conseillers, au sein d'une équipe de 10 testeurs.",
        outcomes: [
          'Suites Robot Framework avec une non-régression plus fiable',
          'Pipelines Azure DevOps et OpenShift pour les exécutions automatisées',
          'Reporting Allure pour une analyse rapide des résultats',
        ],
        stack: ['Robot Framework', 'Python', 'Azure DevOps', 'OpenShift'],
      },
      {
        title: 'Validation fonctionnelle & API',
        sector: 'MAIF · Assurance',
        summary:
          "Tests fonctionnels et automatisation combinés pour des produits d'assurance, des jeux de données jusqu'au diagnostic des incidents.",
        outcomes: [
          'Pipelines Jenkins exécutant les campagnes Robot Framework',
          'Collections de tests API avec Postman',
          'Analyse des causes racines avec Kibana et Dynatrace',
        ],
        stack: ['Robot Framework', 'Jenkins', 'Postman', 'Kibana'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Intégrons la qualité à votre prochaine mise en production.',
    text: "Ouvert aux opportunités d'Ingénieur QA et d'Automatisation des tests à Paris, en télétravail ou au sein d'équipes internationales. Envoyez-moi un message, je vous réponds rapidement.",
    email: 'E-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    location: 'Localisation',
    form: {
      name: 'Nom',
      email: 'E-mail',
      company: 'Entreprise (facultatif)',
      subject: 'Sujet',
      message: 'Message',
      placeholderMessage: 'Parlez-moi de votre projet ou du poste…',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
      note: 'Votre message est envoyé directement depuis ce site. Je vous répondrai à l’adresse indiquée.',
      success: 'Merci ! Votre message a bien été envoyé. Je vous réponds très vite.',
      errors: {
        validation: 'Veuillez vérifier les champs : nom, e-mail valide, sujet et message d’au moins 10 caractères.',
        rateLimit: 'Trop de messages envoyés. Veuillez réessayer dans quelques minutes.',
        tooFast: 'C’était rapide ! Prenez un instant puis réessayez.',
        notConfigured: 'Le formulaire est temporairement indisponible. Écrivez-moi directement par e-mail.',
        generic: 'Votre message n’a pas pu être envoyé. Réessayez ou écrivez-moi directement par e-mail.',
      },
    },
  },
  footer: {
    rights: 'Tous droits réservés.',
    built: 'Conçu et testé avec soin.',
    top: 'Retour en haut',
  },
}

const dictionaries: Record<Locale, Dictionary> = { fr, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
