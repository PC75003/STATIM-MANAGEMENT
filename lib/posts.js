// Articles du blog RH — bilingues (fr / en). Slugs identiques dans les deux langues.
// Ordre du tableau = ordre d'affichage (du plus récent au plus ancien).
const POSTS_FR = [
  {
    slug: "cout-drh-externalise-temps-partage",
    title: "Combien coûte un DRH externalisé à temps partagé ?",
    cat: "DRH externalisée",
    date: "2026-12-18",
    excerpt:
      "Facturation à la journée, budget maîtrisé, comparaison avec l'embauche : tout comprendre au coût d'un DRH externalisé pour une PME.",
    desc: "Comment est facturé un DRH externalisé à temps partagé, ce qui fait varier le budget, et pourquoi la formule revient bien en dessous d'un DRH salarié à temps plein.",
    body: [
      ["p", "C'est l'une des premières questions des dirigeants de PME : combien coûte un DRH externalisé à temps partagé ? La réponse courte : bien moins qu'un DRH salarié, car vous ne payez que les jours réellement nécessaires."],
      ["h2", "Un coût à la journée, pas un salaire"],
      ["p", "Un DRH externalisé n'est pas un salarié : il est facturé à la journée ou à la demi-journée. Vous ne portez ni charges sociales, ni congés, ni coût de recrutement, ni engagement à temps plein. Le budget s'ajuste au volume d'intervention — de quelques jours par mois à un accompagnement plus soutenu."],
      ["h2", "Ce qui fait varier le budget"],
      ["p", "Le coût dépend surtout du nombre de jours par mois, de la complexité de vos enjeux (mise en conformité, réorganisation, recrutements en volume) et du niveau de séniorité requis. Un accompagnement récurrent de structuration ne mobilise pas le même volume qu'une mission de transformation."],
      ["h2", "La comparaison avec l'embauche d'un DRH"],
      ["p", "Un DRH salarié expérimenté représente un coût complet élevé — salaire chargé, avantages, recrutement — pour un poste à temps plein que beaucoup de PME n'ont pas le volume d'occuper. Le temps partagé apporte la même expertise, dimensionnée à vos besoins réels, pour une fraction de ce coût."],
      ["h2", "Comment est défini le volume d'intervention"],
      ["p", "Chez STATIM MANAGEMENT, le volume est défini après un pré-diagnostic RH offert de 30 minutes. Nous identifions vos priorités, proposons un plan d'action et le nombre de jours adapté, puis ajustons dans le temps. Vous gardez la main sur le budget."],
    ],
    related: [
      ["DRH à temps partagé", "/drh-temps-partage"],
      ["DRH externalisé", "/drh-externalisee"],
      ["Demander un pré-diagnostic offert", "/contact"],
    ],
  },
  {
    slug: "drh-externalise-temps-partage-transition",
    title: "DRH externalisé, à temps partagé ou de transition : quelles différences ?",
    cat: "DRH externalisée",
    date: "2026-12-10",
    excerpt:
      "Trois modèles souvent confondus. Ce qui les distingue vraiment, et comment choisir celui qui correspond à votre PME.",
    desc: "DRH externalisé, DRH à temps partagé, DRH de transition : définitions, différences de rythme et de statut, et comment choisir le bon modèle pour votre entreprise.",
    body: [
      ["p", "DRH externalisé, DRH à temps partagé, DRH de transition : ces trois expressions sont souvent employées comme des synonymes. Elles recouvrent pourtant des réalités différentes. Voici comment les distinguer."],
      ["h2", "Le DRH à temps partagé"],
      ["p", "Un DRH à temps partagé intervient régulièrement, quelques jours par mois, pour plusieurs entreprises. C'est un accompagnement dans la durée : il pilote la fonction RH au fil de l'eau, installe des process et suit leur mise en œuvre."],
      ["h2", "Le DRH externalisé"],
      ["p", "« DRH externalisé » désigne la même approche, vue sous l'angle du statut : un prestataire extérieur plutôt qu'un salarié. En pratique, DRH externalisé et DRH à temps partagé sont deux noms pour la même solution — c'est celle que propose STATIM MANAGEMENT."],
      ["h2", "Le DRH de transition"],
      ["p", "Le DRH de transition, lui, est mobilisé pour une mission ponctuelle et limitée dans le temps : remplacement d'un DRH, réorganisation, fusion-acquisition, gestion de crise. Il part une fois la mission accomplie, là où le temps partagé s'inscrit dans la durée."],
      ["h2", "Lequel choisir pour votre PME ?"],
      ["p", "Pour installer durablement une fonction RH structurée sans recruter à temps plein, le DRH à temps partagé (ou externalisé) est le bon choix. Pour franchir un cap exceptionnel sur une période courte, le management de transition est plus adapté. Un pré-diagnostic permet de trancher selon vos enjeux."],
    ],
    related: [
      ["DRH à temps partagé", "/drh-temps-partage"],
      ["DRH externalisé", "/drh-externalisee"],
      ["Nous contacter", "/contact"],
    ],
  },
  {
    slug: "externaliser-fonction-rh-pme",
    title: "Pourquoi externaliser sa fonction RH quand on est une PME ?",
    cat: "DRH externalisée",
    date: "2026-02-10",
    excerpt:
      "Coût maîtrisé, expertise immédiate, souplesse : les bénéfices concrets d'un DRH à temps partagé pour une entreprise en croissance.",
    desc: "Coût maîtrisé, expertise immédiate, souplesse : les bénéfices d'un DRH à temps partagé pour une PME en croissance.",
    body: [
      ["p", "Beaucoup de PME atteignent une taille où la fonction RH devient stratégique, sans pour autant justifier le recrutement d'un DRH à temps plein. L'externalisation à temps partagé répond précisément à ce moment charnière."],
      ["h2", "Une expertise dimensionnée à vos besoins"],
      ["p", "Un DRH à temps partagé intervient quelques jours par mois. Vous bénéficiez d'une expertise de haut niveau, sans en supporter le coût complet, et le volume d'intervention évolue avec votre croissance."],
      ["h2", "Des résultats rapides et mesurables"],
      ["p", "Parce que l'accompagnement est piloté en mode projet, les actions sont concrètes et suivies d'indicateurs. La fonction RH se structure sans alourdir votre organisation."],
    ],
  },
  {
    slug: "entretiens-professionnels-reforme-2026",
    title: "Entretien de parcours professionnel : ce qui change avec la réforme",
    cat: "Conformité",
    date: "2026-01-20",
    excerpt:
      "Obligations, échéances et sanctions : le point sur le cadre légal des entretiens de parcours professionnels et comment rester conforme.",
    desc: "La loi du 24 octobre 2025 remplace l'entretien professionnel par l'entretien de parcours professionnel. Nouvelle périodicité, contenu enrichi et sanctions.",
    body: [
      ["p", "La loi n° 2025-989 du 24 octobre 2025 remplace l'entretien professionnel par l'entretien de parcours professionnel (EPP). Encadré par l'article L.6315-1 du Code du travail, il reste une obligation pour toutes les entreprises, quelle que soit leur taille."],
      ["h2", "Une nouvelle périodicité"],
      ["p", "Le premier entretien a désormais lieu dans l'année qui suit l'embauche, puis tous les 4 ans (contre 2 ans auparavant). Un état des lieux récapitulatif est réalisé tous les 8 ans (contre 6 ans). Les entreprises couvertes par un accord ont jusqu'au 1er octobre 2026 pour se mettre en conformité."],
      ["h2", "Un contenu enrichi"],
      ["p", "L'EPP aborde les compétences mobilisées, le parcours du salarié, ses besoins de formation, ses souhaits d'évolution, ainsi que le compte personnel de formation et le conseil en évolution professionnelle. C'est un rendez-vous stratégique tourné vers l'employabilité."],
      ["h2", "Le risque d'un défaut d'entretien"],
      ["p", "En cas de manquement constaté lors du bilan récapitulatif, l'employeur peut être tenu d'abonder le compte personnel de formation du salarié de 3 000 €. La conformité est donc un enjeu financier autant que juridique."],
      ["h2", "Externaliser pour sécuriser"],
      ["p", "Confier ces entretiens à un cabinet expert garantit l'application de la réforme, libère du temps RH et offre aux collaborateurs une écoute neutre et professionnelle."],
    ],
  },
  {
    slug: "reussir-recrutement-talents",
    title: "Les étapes essentielles pour recruter des talents d'exception",
    cat: "Recrutement",
    date: "2025-12-05",
    excerpt:
      "De la définition du poste à l'intégration, la méthode pour attirer et fidéliser les bons profils dans une PME.",
    desc: "De la définition du poste à l'intégration, la méthode pour attirer et fidéliser les bons profils.",
    body: [
      ["p", "Le recrutement est l'une des pierres angulaires du succès d'une entreprise. Une méthode structurée fait toute la différence pour attirer les bons profils."],
      ["h2", "Les étapes clés"],
      ["p", "Définir un profil de poste clair, sélectionner les bons canaux, valoriser votre culture, mener des entretiens structurés, vérifier les références et soigner l'intégration : chaque étape compte."],
      ["h2", "Ne négligez pas l'intégration"],
      ["p", "Un recrutement réussi ne s'arrête pas à la signature. Le suivi de l'intégration conditionne la réussite durable de l'embauche."],
    ],
  },
];

const POSTS_EN = [
  {
    slug: "cout-drh-externalise-temps-partage",
    title: "How much does an outsourced, fractional HR Director cost?",
    cat: "Fractional HR Director",
    date: "2026-12-18",
    excerpt:
      "Day-rate billing, controlled budget, comparison with hiring: everything about the cost of an outsourced HR Director for an SME.",
    desc: "How an outsourced, fractional HR Director is billed, what drives the budget, and why the model is well below the cost of a full-time HR Director.",
    body: [
      ["p", "It is one of the first questions SME leaders ask: how much does an outsourced, fractional HR Director cost? The short answer: far less than a full-time HR Director, because you only pay for the days you actually need."],
      ["h2", "A day rate, not a salary"],
      ["p", "An outsourced HR Director is not an employee: they are billed by the day or half-day. You carry no social charges, no paid leave, no recruitment cost and no full-time commitment. The budget adjusts to the volume of work — from a few days a month to more sustained support."],
      ["h2", "What drives the budget"],
      ["p", "The cost mainly depends on the number of days a month, the complexity of your challenges (compliance, reorganisation, high-volume recruitment) and the seniority required. Ongoing structuring work does not involve the same volume as a transformation mission."],
      ["h2", "Comparison with hiring an HR Director"],
      ["p", "An experienced in-house HR Director represents a high total cost — loaded salary, benefits, recruitment — for a full-time role many SMEs do not have the volume to justify. The fractional model brings the same expertise, scaled to your real needs, for a fraction of that cost."],
      ["h2", "How the volume is defined"],
      ["p", "At STATIM MANAGEMENT, the volume is defined after a free 30-minute HR assessment. We identify your priorities, propose an action plan and the right number of days, then adjust over time. You stay in control of the budget."],
    ],
    related: [
      ["Part-time HR Director", "/drh-temps-partage"],
      ["Outsourced HR Director", "/drh-externalisee"],
      ["Book a free assessment", "/contact"],
    ],
  },
  {
    slug: "drh-externalise-temps-partage-transition",
    title: "Outsourced, fractional or interim HR Director: what's the difference?",
    cat: "Fractional HR Director",
    date: "2026-12-10",
    excerpt:
      "Three models that are often confused. What really sets them apart, and how to choose the right one for your SME.",
    desc: "Outsourced HR Director, fractional HR Director, interim HR Director: definitions, differences in rhythm and status, and how to choose the right model.",
    body: [
      ["p", "Outsourced HR Director, fractional (part-time) HR Director, interim HR Director: these terms are often used interchangeably, yet they describe different realities. Here is how to tell them apart."],
      ["h2", "The fractional (part-time) HR Director"],
      ["p", "A fractional HR Director works regularly, a few days a month, for several companies. It is support over time: they steer the HR function on an ongoing basis, put processes in place and follow their implementation."],
      ["h2", "The outsourced HR Director"],
      ["p", "\"Outsourced HR Director\" describes the same approach seen from the angle of status: an external provider rather than an employee. In practice, outsourced and fractional HR Director are two names for the same solution — the one STATIM MANAGEMENT offers."],
      ["h2", "The interim HR Director"],
      ["p", "An interim HR Director, by contrast, is brought in for a one-off, time-limited assignment: covering a vacant HR role, a reorganisation, a merger or acquisition, a crisis. They leave once the mission is complete, whereas fractional support is ongoing."],
      ["h2", "Which one for your SME?"],
      ["p", "To durably build a structured HR function without hiring full-time, the fractional (outsourced) HR Director is the right choice. To get through an exceptional, short period, interim management is more suitable. A free assessment helps you decide based on your challenges."],
    ],
    related: [
      ["Part-time HR Director", "/drh-temps-partage"],
      ["Outsourced HR Director", "/drh-externalisee"],
      ["Contact us", "/contact"],
    ],
  },
  {
    slug: "externaliser-fonction-rh-pme",
    title: "Why outsource your HR function when you're an SME?",
    cat: "Fractional HR Director",
    date: "2026-02-10",
    excerpt:
      "Controlled cost, expertise on tap, flexibility: the concrete benefits of a fractional HR Director for a growing business.",
    desc: "Controlled cost, expertise on tap, flexibility: the benefits of a fractional HR Director for a growing SME.",
    body: [
      ["p", "Many SMEs reach a size where the HR function becomes strategic, yet without justifying the hire of a full-time HR Director. Fractional outsourcing is the answer to precisely this turning point."],
      ["h2", "Expertise sized to your needs"],
      ["p", "A fractional HR Director works a few days a month. You get high-level expertise without carrying its full cost, and the volume of support scales with your growth."],
      ["h2", "Fast, measurable results"],
      ["p", "Because the support is run as a project, actions are concrete and tracked with metrics. Your HR function takes shape without weighing down your organisation."],
    ],
  },
  {
    slug: "entretiens-professionnels-reforme-2026",
    title: "Career development reviews: what the reform changes",
    cat: "Compliance",
    date: "2026-01-20",
    excerpt:
      "Obligations, deadlines and penalties: a clear look at the legal framework for career development reviews and how to stay compliant.",
    desc: "The Act of 24 October 2025 replaces the professional review with the career development review. New frequency, richer content and penalties.",
    body: [
      ["p", "French Act No. 2025-989 of 24 October 2025 replaces the professional review with the career development review (EPP). Governed by Article L.6315-1 of the Labour Code, it remains mandatory for every company, whatever its size."],
      ["h2", "A new frequency"],
      ["p", "The first review now takes place within the year following hire, then every 4 years (down from 2). A summary review is carried out every 8 years (down from 6). Companies covered by an agreement have until 1 October 2026 to comply."],
      ["h2", "Richer content"],
      ["p", "The review covers the skills used, the employee's career path, their training needs, their development goals, as well as the personal training account (CPF) and career guidance. It's a strategic meeting focused on employability."],
      ["h2", "The risk of a missed review"],
      ["p", "If a shortfall is found at the summary review, the employer may have to top up the employee's personal training account by €3,000. Compliance is therefore a financial as much as a legal issue."],
      ["h2", "Outsource to stay secure"],
      ["p", "Entrusting these reviews to an expert firm guarantees the reform is applied, frees up HR time and gives employees a neutral, professional space to be heard."],
    ],
  },
  {
    slug: "reussir-recrutement-talents",
    title: "The essential steps to recruit exceptional talent",
    cat: "Recruitment",
    date: "2025-12-05",
    excerpt:
      "From role definition to onboarding, the method to attract and retain the right people in an SME.",
    desc: "From role definition to onboarding, the method to attract and retain the right people.",
    body: [
      ["p", "Recruitment is one of the cornerstones of a company's success. A structured method makes all the difference when it comes to attracting the right people."],
      ["h2", "The key steps"],
      ["p", "Define a clear role profile, choose the right channels, showcase your culture, run structured interviews, check references and care for onboarding: every step counts."],
      ["h2", "Don't overlook onboarding"],
      ["p", "A successful hire doesn't stop at the signature. Following up on onboarding is what makes the hire last."],
    ],
  },
];

export const POSTS = { fr: POSTS_FR, en: POSTS_EN };

// Article par langue + slug (undefined si introuvable).
export const getPost = (lang, slug) => (POSTS[lang] || POSTS.fr).find((p) => p.slug === slug);
