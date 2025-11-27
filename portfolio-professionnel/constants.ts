import { Project, Skill, SocialLink, UserProfile, ExperienceItem, Testimonial, AboutMeData } from './types';

export const USER_PROFILE: UserProfile = {
  name: "Louis Barreteau",
  title: "Ingénieur Big Data & Full Stack | De la Donnée brute à l'Interface Utilisateur",
  bio: "Étudiant en 5ème année d'Informatique à Epitech Nantes, passionné de Finance, d'Embarqué et de Cybersécurité. Depuis petit, j'ai développé une passion pour l'informatique, débutant par la robotique et les systèmes embarqués. Mon ambition est de contribuer à des projets innovants au croisement de la tech et de la finance.",
  experience: [
    "Ingénieur Logiciel chez Sopra Steria (Sept. 2025 - Présent)",
    "Assistant Région chez Epitech Nantes (2023 - 2025)",
    "Stagiaire Ingénieur Logiciel chez RcosPi (2024)"
  ],
  education: [
    "Bachelor of Science en Technologies de l'Information - Epitech Nantes (2021 - 2026)",
    "Erasmus - Laurea University of Applied Sciences, Finlande (2024-2025)",
    "Baccalauréat STI2D - La Joliverie (2018 - 2021)"
  ]
};

export const ABOUT_ME_DATA: AboutMeData = {
  description: "Passionné d'informatique depuis toujours, j'ai débuté par la robotique et les systèmes embarqués avant de m'orienter vers la finance et la cybersécurité. Après une année enrichissante en Erasmus en Finlande, je continue mon parcours chez Sopra Steria. Je suis également bénévole chez AIR2, où j'anime des ateliers de robotique et de programmation pour les jeunes.",
  interests: [
    { label: "Finance", description: "Tech & Trading", icon: "TrendingUp" },
    { label: "Cybersécurité", description: "Club Cyber Epitech", icon: "Shield" },
    { label: "Systèmes Embarqués", description: "Robotique & IoT", icon: "Cpu" },
    { label: "Voyage", description: "Finlande, Europe...", icon: "Plane" }
  ],
  stats: [
    { value: "4", label: "Langues parlées" },
    { value: "5+", label: "Années de code" },
    { value: "∞", label: "Curiosité" }
  ]
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: '1',
    role: "Ingénieur Logiciel",
    company: "Sopra Steria",
    period: "Sept. 2025 - Présent",
    description: "Stage de fin d'études en développement logiciel. Mise en pratique des compétences acquises en Finlande et contribution à des projets d'envergure.",
    technologies: ["Java", "Python", "Docker", "CI/CD"],
    type: "work"
  },
  {
    id: '2',
    role: "Étudiant Erasmus - 4ème année",
    company: "Laurea University of Applied Sciences, Finlande",
    period: "Sept. 2024 - Juin 2025",
    description: "Année d'échange en Finlande. Travail sur des projets tech et financiers en équipe internationale, immersion totale en anglais et découverte d'une culture académique axée sur l'autonomie et la collaboration.",
    technologies: ["Finance", "Tech", "Anglais", "International"],
    type: "education"
  },
  {
    id: '3',
    role: "Stagiaire Ingénieur Logiciel",
    company: "RcosPi",
    period: "Fév. 2024 - Juin 2024",
    description: "Développement de solutions logicielles, gestion de projet et collaboration avec l'équipe technique sur des algorithmes avancés.",
    technologies: ["Python", "Algorithms", "Git", "Linux"],
    type: "work"
  },
  {
    id: '4',
    role: "Assistant Epitech Région",
    company: "Epitech Nantes",
    period: "Fév. 2023 - Oct. 2025",
    description: "Accompagnement des étudiants dans leur parcours académique, aide technique sur les projets de programmation et motivation des équipes.",
    technologies: ["C", "C++", "Python", "Pédagogie"],
    type: "work"
  },
  {
    id: '5',
    role: "Stagiaire Développeur",
    company: "MAPAL Group",
    period: "Sept. 2022 - Déc. 2022",
    description: "Première expérience en entreprise. Développement d'une solution pour améliorer la vitesse et l'efficacité des tests produits.",
    technologies: ["JavaScript", "Ansible", "Backend"],
    type: "work"
  },
  {
    id: '6',
    role: "Bachelor of Science - Technologies de l'Information",
    company: "Epitech Nantes",
    period: "Sept. 2021 - Sept. 2026",
    description: "Formation en 5 ans basée sur la pédagogie par projets. Programmation avancée en C, C++, Python et JavaScript. Membre actif du club de cybersécurité.",
    technologies: ["C", "C++", "Python", "JavaScript", "Linux"],
    type: "education"
  },
  {
    id: '7',
    role: "Baccalauréat STI2D - Ingénierie",
    company: "La Joliverie, Nantes",
    period: "Sept. 2018 - Juil. 2021",
    description: "Spécialité Systèmes d'Information et Numérique. Exploration des domaines de l'Architecture, Construction, Énergies, Innovation Technologique et Éco-Conception.",
    technologies: ["Électronique", "Systèmes Numériques", "Innovation"],
    type: "education"
  },
  {
    id: '8',
    role: "Animateur Bénévole",
    company: "AIR2 - Association Informatique et Robotique",
    period: "Sept. 2015 - Présent",
    description: "Bénévole depuis plus de 10 ans. Animation d'ateliers ludiques et pédagogiques sur l'informatique, la programmation et la robotique pour les jeunes à partir de 12 ans. Création de jeux vidéo avec Scratch, montage de robots avec soudure, programmation Lego Mindstorms et participation à la First Lego League.",
    technologies: ["Scratch", "Robotique", "Lego Mindstorms", "Soudure", "Pédagogie"],
    type: "volunteer"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: "Équipe RcosPi",
    role: "Mentor",
    company: "RcosPi",
    content: "Louis a fait preuve d'une grande capacité d'adaptation et d'apprentissage rapide. Sa rigueur et sa curiosité technique ont été des atouts majeurs pour notre équipe.",
    avatarUrl: "https://picsum.photos/100/100?random=10"
  },
  {
    id: '2',
    name: "Étudiants Epitech",
    role: "Collègues",
    company: "Epitech Nantes",
    content: "Louis est toujours disponible pour aider. Son expérience et sa pédagogie nous ont beaucoup aidés à progresser sur nos projets.",
    avatarUrl: "https://picsum.photos/100/100?random=11"
  },
  {
    id: '3',
    name: "Équipe AIR2",
    role: "Association",
    company: "AIR2",
    content: "Bénévole engagé depuis des années, Louis transmet sa passion de la robotique et de la programmation aux jeunes avec enthousiasme et patience.",
    avatarUrl: "https://picsum.photos/100/100?random=12"
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: "Talie",
    description: "Application gamifiée pour initier les collégiens et lycéens à la programmation. Mini-jeux, défis motivants et badges à collectionner, avec une IA adaptant les exercices à chaque utilisateur.",
    tags: ["EdTech", "Gamification", "IA", "React"],
    imageUrl: "https://picsum.photos/800/600?random=1",
    link: "https://github.com/lbarreteau",
    type: "Personal"
  },
  {
    id: '2',
    title: "BreizhSauna",
    description: "Projet entrepreneurial alliant esprit nordique et authenticité bretonne. Création d'expériences de sauna inédites au cœur de la nature.",
    tags: ["Entrepreneuriat", "Innovation", "Bretagne"],
    imageUrl: "https://picsum.photos/800/600?random=2",
    link: "https://github.com/lbarreteau",
    type: "Personal"
  },
  {
    id: '3',
    title: "Projets Epitech",
    description: "Multiples projets de programmation avancée en C, C++, Python et JavaScript. Participation active au club de cybersécurité.",
    tags: ["C", "C++", "Python", "Cybersécurité"],
    imageUrl: "https://picsum.photos/800/600?random=3",
    link: "https://github.com/lbarreteau",
    type: "Professional"
  },
  {
    id: '4',
    title: "Ateliers AIR2",
    description: "Animation d'ateliers de robotique et programmation pour les jeunes. Création de jeux vidéo avec Scratch, programmation de robots Lego Mindstorms, participation à la First Lego League.",
    tags: ["Robotique", "Pédagogie", "Scratch", "Lego"],
    imageUrl: "https://picsum.photos/800/600?random=4",
    link: "https://github.com/lbarreteau",
    type: "Personal"
  }
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "Backend", level: 90 },
  { name: "C / C++", category: "Backend", level: 85 },
  { name: "JavaScript / TypeScript", category: "Frontend", level: 80 },
  { name: "Linux", category: "Tools", level: 85 },
  { name: "Docker", category: "Tools", level: 75 },
  { name: "Réseaux & Sécurité", category: "Tools", level: 80 },
  { name: "Systèmes Embarqués", category: "Backend", level: 75 },
  { name: "Communication & Pédagogie", category: "Soft Skills", level: 90 },
];

export const SOCIALS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/louis-barreteau/", iconName: "Linkedin" },
  { platform: "GitHub", url: "https://github.com/lbarreteau", iconName: "Github" },
];