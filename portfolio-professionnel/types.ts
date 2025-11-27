export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  type: 'Personal' | 'Professional' | 'LinkedIn';
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Soft Skills';
  level: number; // 0 to 100
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  experience: string[];
  education: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  type: 'work' | 'education' | 'volunteer';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
}

export interface Interest {
  label: string;
  description: string;
  icon: string;
}

export interface PersonalStat {
  label: string;
  value: string;
}

export interface AboutMeData {
  description: string;
  interests: Interest[];
  stats: PersonalStat[];
}