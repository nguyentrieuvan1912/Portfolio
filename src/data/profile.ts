import { LocalizedText, SkillGroup, isValidUrl } from '../types/portfolio';

export interface CvVariant {
  id: string;
  label: LocalizedText;
  url: string;
}

export const PROFILE = {
  name: 'Nguyễn Triệu Văn',
  shortName: 'Van Nguyen',
  monogram: 'NV',
  headline: {
    vi: 'Software Engineer (Fresher / Junior) — Mobile, Fullstack & Applied AI',
    en: 'Software Engineer (Fresher / Junior) — Mobile, Fullstack & Applied AI',
  },
  subHeadline: {
    vi: 'Sinh viên năm cuối Kỹ thuật phần mềm (IUH) • Xây dựng ứng dụng Web/Mobile trọn vẹn từ UI/UX (Figma) đến Backend Microservices & AI/LLM Integration.',
    en: 'Final-year Software Engineering student (IUH) • Building end-to-end Web & Mobile products from Figma UI/UX to Spring Boot Microservices & Applied AI/LLM.',
  },
  availability: {
    vi: 'Sẵn sàng nhận việc Fresher / Junior tại TP.HCM',
    en: 'Open to Fresher / Junior roles in Ho Chi Minh City',
  },
  location: {
    vi: 'Hiệp Bình, TP. Hồ Chí Minh',
    en: 'Hiep Binh, Ho Chi Minh City, Vietnam',
  },
  contact: {
    phone: '0777505730',
    zaloUrl: 'https://zalo.me/0777505730',
    email: 'nguyentrieuvan1912@gmail.com',
    github: 'https://github.com/nguyentrieuvan1912',
    linkedin: '[TODO_LINK_LINKEDIN]',
  },
  cvDownloads: [
    {
      id: 'mobile',
      label: { vi: 'CV Mobile Developer', en: 'Mobile Developer CV' },
      url: '[TODO_CV_MOBILE_PDF]',
    },
    {
      id: 'fullstack',
      label: { vi: 'CV Fullstack Developer', en: 'Fullstack Developer CV' },
      url: '[TODO_CV_FULLSTACK_PDF]',
    },
    {
      id: 'ai',
      label: { vi: 'CV Applied AI / LLM', en: 'Applied AI / LLM CV' },
      url: '[TODO_CV_AI_PDF]',
    },
  ] as CvVariant[],
  education: {
    school: {
      vi: 'Đại học Công nghiệp TP. Hồ Chí Minh (IUH)',
      en: 'Industrial University of Ho Chi Minh City (IUH)',
    },
    major: {
      vi: 'Kỹ thuật phần mềm (Software Engineering)',
      en: 'Software Engineering',
    },
    period: '2022 – 2026',
    milestone: {
      vi: 'Hoàn thành đồ án tốt nghiệp 12/2026',
      en: 'Graduation thesis completed 12/2026',
    },
    foundations: {
      vi: 'Cấu trúc dữ liệu & Giải thuật, OOP, Cơ sở dữ liệu, Kiến trúc phần mềm (MVC, Microservices), Thiết kế UI/UX.',
      en: 'Data Structures & Algorithms, OOP, Databases, Software Architecture (MVC, Microservices), UI/UX Design.',
    },
  },
  languages: [
    {
      name: { vi: 'Tiếng Việt', en: 'Vietnamese' },
      level: { vi: 'Bản ngữ', en: 'Native' },
    },
    {
      name: { vi: 'Tiếng Anh', en: 'English' },
      level: {
        vi: 'Đọc hiểu tốt tài liệu kỹ thuật; giao tiếp sơ cấp – trung cấp (đang luyện tập hàng ngày)',
        en: 'Strong technical reading comprehension; elementary–intermediate speaking (practicing daily)',
      },
    },
  ],
  heroPillars: [
    {
      id: 'mobile',
      badge: 'Mobile Native Bridge',
      title: {
        vi: 'Flutter, React Native & Kotlin',
        en: 'Flutter, React Native & Kotlin',
      },
      detail: {
        vi: 'Xử lý tác vụ nặng qua MethodChannel & WallpaperManager trên background thread để tránh OOM/kill app.',
        en: 'Offloading memory-heavy Android tasks via Kotlin MethodChannel & WallpaperManager on background threads.',
      },
      targetProjectId: 'alphalogy',
    },
    {
      id: 'fullstack',
      badge: 'Fullstack Microservices',
      title: {
        vi: 'Spring Boot 4, React & TypeScript',
        en: 'Spring Boot 4, React & TypeScript',
      },
      detail: {
        vi: 'Gateway, OAuth2, WebSocket real-time, Docker Compose và vận hành thực tế 24/7 trên Railway.',
        en: 'Spring Cloud Gateway, Google OAuth2, real-time WebSocket, Docker Compose & 24/7 Railway production.',
      },
      targetProjectId: 'watch-store',
    },
    {
      id: 'ai',
      badge: 'Applied AI / RAG & Voice',
      title: {
        vi: 'Gemini, Ollama Qwen3 & Vector DB',
        en: 'Gemini, Ollama Qwen3 & Vector DB',
      },
      detail: {
        vi: '768-dim Cosine Similarity trên MariaDB 11.7 và Voice AI pipeline tiếng Việt (VAD → ASR → LLM).',
        en: '768-dim Cosine Similarity in MariaDB 11.7 and Vietnamese Voice AI pipeline (VAD → ASR → LLM).',
      },
      targetProjectId: 'cleanmaster',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile',
    title: { vi: 'Mobile Engineering', en: 'Mobile Engineering' },
    iconName: 'smartphone',
    accent: 'indigo',
    skills: [
      { name: 'Flutter', filterKeyword: 'Flutter' },
      { name: 'Dart', filterKeyword: 'Dart' },
      {
        name: 'GetX',
        filterKeyword: 'GetX',
        note: { vi: 'State Management, Navigation, DI', en: 'State Management, Navigation, DI' },
      },
      { name: 'Freezed', filterKeyword: 'Freezed' },
      { name: 'Drift DB (SQLite)', filterKeyword: 'Drift' },
      { name: 'Mobile Ads SDK', filterKeyword: 'Mobile Ads' },
      { name: 'React Native (Expo)', filterKeyword: 'React Native' },
      {
        name: 'Kotlin Native Bridge',
        filterKeyword: 'Kotlin',
        note: {
          vi: 'MethodChannel, WallpaperManager, Android Studio cơ bản',
          en: 'MethodChannel, WallpaperManager, Android Studio basics',
        },
      },
    ],
  },
  {
    id: 'frontend',
    title: { vi: 'Frontend & UI/UX', en: 'Frontend & UI/UX' },
    iconName: 'layout',
    accent: 'cyan',
    skills: [
      { name: 'ReactJS', filterKeyword: 'ReactJS' },
      { name: 'TypeScript', filterKeyword: 'TypeScript' },
      { name: 'JavaScript (ES6+)', filterKeyword: 'JavaScript' },
      { name: 'HTML5 / CSS3' },
      {
        name: 'Figma',
        filterKeyword: 'Figma',
        note: { vi: 'Design System, Auto Layout, Prototyping', en: 'Design System, Auto Layout, Prototyping' },
      },
      { name: 'Responsive UI' },
      { name: '3D Showcase & Snap-scroll', filterKeyword: '3D' },
    ],
  },
  {
    id: 'backend',
    title: { vi: 'Backend & API', en: 'Backend & API' },
    iconName: 'server',
    accent: 'emerald',
    skills: [
      { name: 'Java 21', filterKeyword: 'Java 21' },
      { name: 'Spring Boot 4 (4.1.1)', filterKeyword: 'Spring Boot' },
      { name: 'Spring Cloud Gateway', filterKeyword: 'Gateway' },
      { name: 'Spring AI', filterKeyword: 'Spring AI' },
      { name: 'Node.js' },
      { name: 'RESTful API' },
      { name: 'WebSocket', filterKeyword: 'WebSocket' },
      { name: 'Google OAuth2', filterKeyword: 'OAuth2' },
      {
        name: 'Firebase',
        filterKeyword: 'Firebase',
        note: { vi: 'Auth, Firestore, Storage', en: 'Auth, Firestore, Storage' },
      },
      {
        name: 'Python (Cơ bản)',
        note: { vi: 'Đọc hiểu & chỉnh sửa script', en: 'Reading & modifying scripts' },
      },
    ],
  },
  {
    id: 'ai',
    title: { vi: 'AI / LLM & Voice Pipeline', en: 'AI / LLM & Voice Pipeline' },
    iconName: 'cpu',
    accent: 'violet',
    skills: [
      { name: 'Google Gemini API', filterKeyword: 'Gemini' },
      { name: 'Ollama (Qwen3)', filterKeyword: 'Ollama' },
      { name: 'RAG / Semantic Search', filterKeyword: 'Vector' },
      {
        name: 'MariaDB 11.7 Vector Store',
        filterKeyword: 'MariaDB',
        note: { vi: '768-dim Cosine Similarity', en: '768-dim Cosine Similarity' },
      },
      { name: 'User Behavior Tracking', filterKeyword: 'Tracking' },
      {
        name: 'Voice AI (FFmpeg, Silero VAD, Gipformer 68M, Whisper.cpp)',
        filterKeyword: 'Voice AI',
      },
      { name: 'Claude Code', filterKeyword: 'Claude Code' },
    ],
  },
  {
    id: 'devops',
    title: { vi: 'Database, DevOps & Workflow', en: 'Database, DevOps & Workflow' },
    iconName: 'database',
    accent: 'amber',
    skills: [
      { name: 'PostgreSQL 17.11', filterKeyword: 'PostgreSQL' },
      { name: 'MariaDB 11.7', filterKeyword: 'MariaDB' },
      { name: 'MySQL' },
      { name: 'SQLite / Drift', filterKeyword: 'SQLite' },
      { name: 'Docker / Docker Compose', filterKeyword: 'Docker' },
      { name: 'Railway', filterKeyword: 'Railway' },
      { name: 'Vercel' },
      {
        name: 'Git / GitHub / GitLab',
        filterKeyword: 'GitLab',
        note: { vi: 'Branching, Merge Request, Code Review', en: 'Branching, Merge Request, Code Review' },
      },
      { name: 'Agile / Scrum', filterKeyword: 'Agile' },
    ],
  },
];

export function getActiveCvDownloads() {
  return PROFILE.cvDownloads.filter((cv) => isValidUrl(cv.url));
}
