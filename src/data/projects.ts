import { ExperienceItem, ProjectItem, UiUxShowcaseItem } from '../types/portfolio';

/**
 * FILE CẤU HÌNH TRUNG TÂM — DỰ ÁN, KINH NGHIỆM & THIẾT KẾ UI/UX
 * --------------------------------------------------------------
 * - Chỉ cần sửa file này để cập nhật ảnh, link repo, link APK, link Figma, video demo.
 * - Mọi URL đang ở dạng `[TODO_...]` hoặc rỗng sẽ tự động ẩn nút trên giao diện.
 * - Chỉ gắn ảnh thực tế đang có trong `public/images/...`.
 */

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cleanmaster',
    slug: 'cleanmaster-domestic-service',
    featured: true,
    categories: ['fullstack', 'mobile', 'ai', 'uiux'],
    title: {
      vi: 'CleanMaster — Hệ thống Đặt dịch vụ Giúp việc nhà Tích hợp AI',
      en: 'CleanMaster — AI-Integrated Domestic Service Platform',
    },
    subtitle: {
      vi: 'Đồ án Tốt nghiệp • Multi-role Mobile, Web Admin, Microservices & Vietnamese Voice AI',
      en: 'Graduation Thesis • Multi-role Mobile, Web Admin, Microservices & Vietnamese Voice AI',
    },
    period: '09/2026 – 11/2026 (Bảo vệ 12/2026)',
    teamSize: {
      vi: 'Nhóm 2 thành viên (cùng Lê Nguyễn Quang Vinh)',
      en: 'Team of 2 (with Le Nguyen Quang Vinh)',
    },
    role: {
      vi: 'Fullstack Developer (Web Admin, Admin Backend, AI Pipeline & System Diagrams) & UI/UX Designer (Figma)',
      en: 'Fullstack Developer (Web Admin, Admin Backend, AI Pipeline & System Diagrams) & UI/UX Designer (Figma)',
    },
    status: {
      type: 'ondemand',
      label: { vi: 'On-demand Demo', en: 'On-demand Demo' },
      tooltip: {
        vi: 'Server bật theo phiên demo/phỏng vấn để tối ưu chi phí vận hành',
        en: 'Server spins up on demand for live demos and interviews',
      },
    },
    tags: [
      'React Native (Expo)',
      'ReactJS',
      'TypeScript',
      'Java 21',
      'Spring Boot 4',
      'Spring Cloud Gateway',
      'PostgreSQL 17.11',
      'WebSocket',
      'Docker Compose',
      'Voice AI',
      'Ollama (Qwen3)',
      'Figma',
    ],
    summary: {
      problem: {
        vi: 'Thay thế việc đặt lịch giúp việc thủ công qua tin nhắn rời rạc bằng nền tảng điều phối đa vai trò (44 use cases, 4 actor chính + 2 actor ngoài).',
        en: 'Replaces fragmented manual chat bookings with a multi-role orchestration platform (44 use cases, 4 core actors + 2 external actors).',
      },
      role: {
        vi: 'Thiết kế UI/UX trên Figma, phát triển app Mobile (React Native/Expo), Web Admin (ReactJS), Admin Backend (Spring Boot 4) và Voice AI Pipeline.',
        en: 'Designed Figma UI/UX, built React Native/Expo mobile flows, ReactJS Web Admin, Spring Boot 4 Admin Backend, and Voice AI Pipeline.',
      },
      outcome: {
        vi: 'Hoàn thiện hệ sinh thái Customer App, Staff App, Web Admin, chat/thông báo real-time qua WebSocket và đặt lịch bằng giọng nói tiếng Việt.',
        en: 'Delivered Customer App, Staff App, Web Admin, real-time WebSocket chat/notifications, and Vietnamese voice-guided booking.',
      },
    },
    description: {
      vi: 'Nền tảng đặt dịch vụ gia đình trọn vẹn gồm ứng dụng khách hàng, ứng dụng đối tác/nhân viên, trang điều phối Web Admin và kiến trúc Microservices phía sau cùng trợ lý AI giọng nói tiếng Việt.',
      en: 'An end-to-end domestic service booking ecosystem spanning customer mobile app, staff partner app, Web Admin console, Microservices backend, and Vietnamese Voice AI assistant.',
    },
    highlights: [
      {
        vi: 'Thiết kế UI/UX (Figma) và phát triển ứng dụng di động (React Native / Expo, TypeScript) cùng giao diện quản trị Web (ReactJS, TypeScript).',
        en: 'Designed UI/UX in Figma and developed React Native (Expo, TypeScript) mobile screens alongside the ReactJS + TypeScript Web Admin console.',
      },
      {
        vi: 'Tham gia xây dựng kiến trúc Microservices (Java 21, Spring Boot 4, Spring Cloud Gateway, PostgreSQL 17.11, Docker Compose) — phụ trách Web Admin, Admin Backend, phân tích & vẽ sơ đồ Use Case, Class Diagram.',
        en: 'Contributed to Microservices architecture (Java 21, Spring Boot 4, Spring Cloud Gateway, PostgreSQL 17.11, Docker Compose) — owning Web Admin, Admin Backend, and Use Case / Class Diagrams.',
      },
      {
        vi: 'Tích hợp chat & thông báo thời gian thực qua WebSocket, xử lý phân quyền đa vai trò và kiểm thử các kịch bản lỗi AI/nghiệp vụ.',
        en: 'Integrated real-time chat and notifications via WebSocket, enforced role-based authorization, and tested AI/business failure edge cases.',
      },
      {
        vi: 'Xây dựng Voice AI Pipeline: Audio đầu vào → FFmpeg (chuẩn hóa) → Silero VAD (lọc khoảng lặng) → Gipformer 68M (CPU) / Whisper.cpp (GPU fallback) → Ollama (Qwen3) trích xuất ý định đặt lịch.',
        en: 'Built the Voice AI Pipeline: Audio input → FFmpeg normalization → Silero VAD silence trimming → Gipformer 68M (CPU) / Whisper.cpp (GPU fallback) → Ollama (Qwen3) intent extraction for booking.',
      },
    ],
    technicalDecisions: [
      {
        vi: 'Kết hợp Silero VAD trước bước ASR giúp loại bỏ khoảng lặng, giảm nhiễu và tiết kiệm tài nguyên suy luận cho mô hình tiếng Việt.',
        en: 'Adding Silero VAD before ASR filters silence and noise, reducing wasted inference compute on Vietnamese voice inputs.',
      },
      {
        vi: 'Chạy Gipformer 68M trên CPU làm nhánh chính và Whisper.cpp làm nhánh GPU fallback giúp hệ thống linh hoạt giữa môi trường tài nguyên hạn chế và có GPU.',
        en: 'Using Gipformer 68M on CPU as primary ASR with Whisper.cpp GPU fallback keeps deployment flexible across CPU-only and GPU hosts.',
      },
    ],
    links: [
      {
        id: 'cleanmaster-demo',
        label: { vi: 'Live Web Demo', en: 'Live Web Demo' },
        url: 'https://cleanmaster.site/',
        kind: 'demo',
        primary: true,
      },
      {
        id: 'cleanmaster-web',
        label: { vi: 'GitHub Web', en: 'GitHub Web' },
        url: 'https://github.com/nguyentrieuvan1912/domestic-service-web',
        kind: 'github',
      },
      {
        id: 'cleanmaster-backend',
        label: { vi: 'GitHub Backend', en: 'GitHub Backend' },
        url: 'https://github.com/nguyentrieuvan1912/domestic-service-backend',
        kind: 'github',
      },
      {
        id: 'cleanmaster-mobile',
        label: { vi: 'GitHub Mobile', en: 'GitHub Mobile' },
        url: 'https://github.com/nguyentrieuvan1912/domestic-service-mobile',
        kind: 'github',
      },
      {
        id: 'cleanmaster-apk',
        label: { vi: 'Tải APK Android', en: 'Download Android APK' },
        url: '[TODO_CLEANMASTER_APK_URL]',
        kind: 'apk',
      },
      {
        id: 'cleanmaster-figma',
        label: { vi: 'Thiết kế Figma', en: 'Figma Design' },
        url: '[TODO_CLEANMASTER_FIGMA_URL]',
        kind: 'figma',
      },
      {
        id: 'cleanmaster-video',
        label: { vi: 'Video Demo / Slide', en: 'Video Demo / Deck' },
        url: '[TODO_CLEANMASTER_VIDEO_URL]',
        kind: 'video',
      },
    ],
    images: [
      {
        src: '/images/clean_master_web.png',
        alt: {
          vi: 'Giao diện Web CleanMaster tại cleanmaster.site',
          en: 'CleanMaster Web interface on cleanmaster.site',
        },
        caption: {
          vi: 'CleanMaster Web / Admin Portal (cleanmaster.site) — Điều phối dịch vụ & Trợ lý AI giọng nói tiếng Việt',
          en: 'CleanMaster Web / Admin Portal (cleanmaster.site) — Service orchestration & Vietnamese Voice AI',
        },
        frame: 'desktop',
        repoLabel: 'domestic-service-web',
      },
      {
        src: '/images/clean_master_mobile_customer.jpg',
        alt: {
          vi: 'Ứng dụng CleanMaster cho Khách hàng',
          en: 'CleanMaster Mobile Customer App',
        },
        caption: {
          vi: 'Mobile Customer App — Đặt lại dịch vụ 1 chạm, chọn thợ đích danh & Trợ lý AI',
          en: 'Mobile Customer App — 1-tap rebooking, preferred staff selection & AI Assistant',
        },
        frame: 'mobile',
        repoLabel: 'domestic-service-mobile',
      },
      {
        src: '/images/clean_master_mobile_staff.jpg',
        alt: {
          vi: 'Ứng dụng CleanMaster cho Nhân viên đối tác',
          en: 'CleanMaster Mobile Staff Partner App',
        },
        caption: {
          vi: 'Mobile Staff / Partner App — Trạng thái nhận ca, quản lý khu vực & theo dõi thu nhập',
          en: 'Mobile Staff / Partner App — Shift availability toggle, zone filters & earnings metrics',
        },
        frame: 'mobile',
        repoLabel: 'domestic-service-mobile',
      },
    ],
    diagramId: 'voice-ai',
  },
  {
    id: 'watch-store',
    slug: 'watch-store-ai-vector',
    featured: true,
    categories: ['fullstack', 'ai', 'uiux'],
    title: {
      vi: 'Watch Store — Thương mại Điện tử Đồng hồ Tích hợp AI & Vector Search',
      en: 'Watch Store — AI & Vector Search Horology E-Commerce Platform',
    },
    subtitle: {
      vi: 'Live 24/7 • 3D Showcase, MariaDB 11.7 Vector Store (768-dim) & Spring AI Gemini',
      en: 'Live 24/7 • 3D Showcase, MariaDB 11.7 Vector Store (768-dim) & Spring AI Gemini',
    },
    period: '09/2026 – 11/2026 (Triển khai thực tế 12/2026)',
    teamSize: {
      vi: 'Nhóm 2 thành viên (Nguyễn Triệu Văn 55% • Nguyễn Thị Thái Hòa 45%)',
      en: 'Team of 2 (Nguyen Trieu Van 55% • Nguyen Thi Thai Hoa 45%)',
    },
    role: {
      vi: 'Lead Fullstack Developer (Architecture, AI/Vector Recommendation, Tracking, Auth, UI & Deployment)',
      en: 'Lead Fullstack Developer (Architecture, AI/Vector Recommendation, Tracking, Auth, UI & Deployment)',
    },
    status: {
      type: 'live',
      label: { vi: 'Live 24/7', en: 'Live 24/7' },
      tooltip: {
        vi: 'Đang chạy thực tế ổn định trên Railway',
        en: 'Running live 24/7 in production on Railway',
      },
    },
    tags: [
      'Spring Boot 4.1.1',
      'Java 21',
      'Spring AI',
      'Google Gemini API',
      'MariaDB 11.7',
      'Vector Search',
      'Google OAuth2',
      '3D Showcase',
      'Docker',
      'Railway',
    ],
    summary: {
      problem: {
        vi: 'Khách hàng khó chọn lựa đồng hồ từ danh mục 104 sản phẩm tĩnh nếu chỉ lọc theo giá/thương hiệu thông thường.',
        en: 'Shoppers struggle to choose from a 104-watch catalog using only static price and brand filters.',
      },
      role: {
        vi: 'Phụ trách 55%: kiến trúc Spring Boot 4.1.1, MariaDB 11.7 Vector DB (768-dim), user tracking, Spring AI + Gemini, Google OAuth2, 3D/snap-scroll UI và deploy Railway.',
        en: 'Owned 55%: Spring Boot 4.1.1 architecture, MariaDB 11.7 768-dim Vector DB, user tracking, Spring AI + Gemini, Google OAuth2, 3D/snap-scroll UI & Railway deploy.',
      },
      outcome: {
        vi: 'Triển khai chạy ổn định 24/7 trên Railway với tư vấn AI ngữ nghĩa, gợi ý cá nhân hóa, so sánh mẫu và order timeline trực quan.',
        en: 'Deployed 24/7 on Railway featuring semantic AI watch advisory, personalized picks, side-by-side comparison, and visual order tracking.',
      },
    },
    description: {
      vi: 'Nền tảng thương mại điện tử đồng hồ cao cấp kết hợp trình diễn 3D, so sánh thông số kỹ thuật, theo dõi hành vi xem sản phẩm và gợi ý thông minh bằng tìm kiếm vector + Gemini function calling.',
      en: 'A luxury horology e-commerce platform combining 3D showcase, specification comparison, behavioral tracking, and intelligent recommendations powered by vector similarity + Gemini function calling.',
    },
    highlights: [
      {
        vi: 'Kiến trúc tổng thể & Backend lõi trên Spring Boot 4.1.1: chuẩn hóa DTO, xử lý ngoại lệ tập trung, cấu hình .env / Swagger và DataInitializer seed 104 sản phẩm an toàn.',
        en: 'Designed core Spring Boot 4.1.1 backend: standardized DTOs, centralized exception handling, .env / Swagger config, and safe DataInitializer seeding 104 products.',
      },
      {
        vi: 'Triển khai Vector Database (MariaDB 11.7, 768-dim Cosine Similarity) kết hợp theo dõi hành vi người dùng (user_tracking / recentlyViewed) để gợi ý đồng hồ cá nhân hóa.',
        en: 'Implemented MariaDB 11.7 Vector Store (768-dim Cosine Similarity) paired with user behavior tracking (user_tracking / recentlyViewed) for personalized recommendations.',
      },
      {
        vi: 'Tích hợp Spring AI + Google Gemini API (function calling / semantic search) cho trợ lý tư vấn chọn đồng hồ.',
        en: 'Integrated Spring AI + Google Gemini API (function calling & semantic search) to power the AI horology advisor.',
      },
      {
        vi: 'Tích hợp đăng nhập Google OAuth2, visual order timeline stepper, trình diễn 3D showcase, homepage snap-scroll, bảng so sánh mẫu và chat widget.',
        en: 'Built Google OAuth2 login, visual order timeline stepper, 3D hero showcase, homepage snap-scroll, watch comparison table, and live AI chat widget.',
      },
      {
        vi: 'Đóng gói Docker, xử lý cấu hình proxy và triển khai chạy ổn định 24/7 trên Railway.',
        en: 'Containerized with Docker, configured reverse proxy headers, and deployed 24/7 on Railway.',
      },
    ],
    ownership: {
      vi: 'Phân chia minh bạch: Tôi phụ trách 55% (Backend lõi, Vector DB, User Tracking, OAuth2, 3D/Snap-scroll UI, Docker & Railway). Bạn Nguyễn Thị Thái Hòa phụ trách 45% (phân tích yêu cầu chức năng, kiểm thử API Postman, debug và phối hợp phần khung chat Spring AI).',
      en: 'Transparent split: I owned 55% (core backend, Vector DB, user tracking, OAuth2, 3D/snap-scroll UI, Docker & Railway). Teammate Nguyen Thi Thai Hoa owned 45% (functional requirements analysis, Postman API testing, debugging, and Spring AI chat scaffolding).',
    },
    links: [
      {
        id: 'watchstore-demo',
        label: { vi: 'Live Demo (24/7)', en: 'Live Demo (24/7)' },
        url: 'https://watch-store-production-62fb3f2f.up.railway.app/',
        kind: 'demo',
        primary: true,
      },
      {
        id: 'watchstore-repo',
        label: { vi: 'GitHub Repo', en: 'GitHub Repo' },
        url: 'https://github.com/nguyentrieuvan1912/watch-store',
        kind: 'github',
      },
      {
        id: 'watchstore-video',
        label: { vi: 'Video Demo / Slide', en: 'Video Demo / Deck' },
        url: '[TODO_WATCHSTORE_VIDEO_URL]',
        kind: 'video',
      },
    ],
    images: [
      {
        src: '/images/watch_store.png',
        alt: {
          vi: 'Giao diện trang chủ Watch Store 3D Showcase',
          en: 'Watch Store 3D Showcase Homepage',
        },
        caption: {
          vi: 'Watch Store Production (Railway) — 3D Showcase, Tìm kiếm AI ngữ nghĩa & So sánh đồng hồ',
          en: 'Watch Store Production (Railway) — 3D Showcase, AI Semantic Search & Watch Comparison',
        },
        frame: 'desktop',
        repoLabel: 'watch-store',
      },
    ],
    diagramId: 'vector-rag',
  },
  {
    id: 'zalo-simulator',
    slug: 'zalo-simulator-realtime',
    featured: false,
    categories: ['mobile'],
    title: {
      vi: 'Zalo Simulator — Ứng dụng Nhắn tin Di động Thời gian thực',
      en: 'Zalo Simulator — Real-time Mobile Messaging Application',
    },
    subtitle: {
      vi: 'React Native & Firebase (Auth, Firestore, Storage) • Nhắn tin & Trạng thái Real-time',
      en: 'React Native & Firebase (Auth, Firestore, Storage) • Real-time Chat & Presence',
    },
    period: '2025 – 2026',
    teamSize: {
      vi: 'Nhóm 4 thành viên',
      en: 'Team of 4',
    },
    role: {
      vi: 'Mobile Developer (React Native)',
      en: 'Mobile Developer (React Native)',
    },
    status: {
      type: 'completed',
      label: { vi: 'Mobile App', en: 'Mobile App' },
    },
    tags: [
      'React Native',
      'TypeScript',
      'JavaScript',
      'Firebase Auth',
      'Cloud Firestore',
      'Firebase Storage',
      'Real-time',
    ],
    summary: {
      problem: {
        vi: 'Xây dựng ứng dụng nhắn tin thời gian thực mô phỏng các luồng tương tác cốt lõi của Zalo trên thiết bị di động.',
        en: 'Build a real-time mobile messaging experience replicating Zalo’s core user and chat interaction flows.',
      },
      role: {
        vi: 'Phát triển các màn hình React Native (đăng nhập, danh bạ, kết bạn, hội thoại, cá nhân) và tích hợp Firebase real-time.',
        en: 'Developed React Native screens (auth, contacts, friend requests, chat rooms, profile) and Firebase real-time integration.',
      },
      outcome: {
        vi: 'Hoàn thiện luồng chat thời gian thực, gửi ảnh/tệp đính kèm, cập nhật online/offline và tối ưu render danh sách tin nhắn dài.',
        en: 'Delivered instant messaging, media/file attachments, online/offline presence updates, and smooth long-list rendering.',
      },
    },
    description: {
      vi: 'Ứng dụng trò chuyện di động tập trung vào tốc độ phản hồi thời gian thực với Firebase Firestore listeners, quản lý danh bạ kết bạn và tối ưu hiệu năng danh sách hội thoại dài.',
      en: 'A mobile messaging app focused on real-time responsiveness via Firebase Firestore listeners, friend/contact management, and smooth long-list scrolling performance.',
    },
    highlights: [
      {
        vi: 'Xây dựng giao diện và luồng màn hình bằng React Native, TypeScript/JavaScript: đăng nhập, danh bạ, kết bạn, danh sách hội thoại và trang cá nhân.',
        en: 'Built core mobile screens with React Native, TypeScript/JavaScript: login, contacts, friend requests, conversation threads, and profile.',
      },
      {
        vi: 'Tích hợp Firebase (Auth, Firestore, Storage) xử lý nhắn tin thời gian thực (real-time chat), gửi hình ảnh/tệp đính kèm và trạng thái online/offline.',
        en: 'Integrated Firebase (Auth, Firestore, Storage) for real-time messaging, image/file attachments, and online/offline presence.',
      },
      {
        vi: 'Tối ưu hiệu năng hiển thị danh sách tin nhắn và hội thoại dài trên thiết bị di động.',
        en: 'Optimized list virtualization and rendering performance for long chat histories on mobile devices.',
      },
    ],
    links: [
      {
        id: 'zalo-github',
        label: { vi: 'GitHub Mobile', en: 'GitHub Mobile' },
        url: 'https://github.com/vochithanh89/chat-app-app-mobile',
        kind: 'github',
        primary: true,
      },
      {
        id: 'zalo-apk',
        label: { vi: 'Tải APK Android', en: 'Download Android APK' },
        url: '[TODO_ZALO_APK_URL]',
        kind: 'apk',
      },
      {
        id: 'zalo-video',
        label: { vi: 'Video Demo', en: 'Video Demo' },
        url: '[TODO_ZALO_VIDEO_URL]',
        kind: 'video',
      },
    ],
    images: [],
  },
];

export const ALPHALOGY_EXPERIENCE: ExperienceItem = {
  id: 'alphalogy',
  company: {
    vi: 'Công ty TNHH Alphalogy',
    en: 'Alphalogy Co., Ltd.',
  },
  role: {
    vi: 'Mobile Developer Intern (Flutter / Dart & Kotlin Native exposure)',
    en: 'Mobile Developer Intern (Flutter / Dart & Kotlin Native exposure)',
  },
  period: '08/2026 – 11/2026',
  durationNote: {
    vi: '15 tuần thực tập',
    en: '15-week internship',
  },
  badge: {
    vi: 'NDA / Confidential',
    en: 'NDA / Confidential',
  },
  ndaNotice: {
    vi: 'Dự án sản phẩm sức khỏe phụ nữ / theo dõi chu kỳ thuộc phạm vi bảo mật (NDA) — không trưng bày ảnh chụp giao diện thật.',
    en: 'Production women’s health / cycle tracking product is covered by NDA — no live product screenshots are displayed.',
  },
  tags: [
    'Flutter',
    'Dart',
    'GetX',
    'Freezed',
    'Drift DB',
    'Kotlin Native',
    'Mobile Ads SDK',
    'GitLab',
    'Agile/Scrum',
    'Claude Code',
  ],
  highlights: [
    {
      vi: 'Phát triển các luồng giao diện chuẩn Figma bằng Flutter, Dart, GetX và tích hợp Mobile Ads SDK tối ưu Show Rate.',
      en: 'Implemented pixel-accurate Figma UI flows using Flutter, Dart, GetX, and integrated Mobile Ads SDK with Show Rate optimization.',
    },
    {
      vi: 'Đọc hiểu mã nguồn dự án production quy mô lớn, debug theo log, review code chéo theo quy trình Agile/Scrum và GitLab Merge Request.',
      en: 'Navigated a large production codebase, debugged via runtime logs, and participated in cross-reviews via Agile/Scrum and GitLab Merge Requests.',
    },
    {
      vi: 'Ứng dụng Claude Code hỗ trợ phân tích mã nguồn, rà soát lỗi và tối ưu code hàng ngày; tìm hiểu cách đội ngũ kết nối giao diện với API AI (AI Chatbot, Image Generation).',
      en: 'Used Claude Code daily for codebase analysis, bug checks, and refactoring; studied how the team wired mobile UI to AI APIs (AI Chatbot & Image Generation).',
    },
  ],
  honestNote: {
    vi: 'Phạm vi: Tiếp cận luồng kết nối API AI trên ứng dụng thực tế và sử dụng Claude Code hỗ trợ phân tích mã nguồn, debug hàng ngày.',
    en: 'Scope: Explored UI-to-AI API integration flows in the production app and used Claude Code daily for codebase analysis and debugging.',
  },
  miniProjects: [
    {
      id: 'wallpaper-4k',
      title: {
        vi: 'Wallpaper 4K App — Case Study Kotlin Native Bridge',
        en: 'Wallpaper 4K App — Kotlin Native Bridge Case Study',
      },
      tag: 'Technical Case Study',
      featured: true,
      summary: {
        vi: 'Ứng dụng đặt hình nền độ phân giải cao với Flutter, Freezed, Drift DB (SQLite) và Firebase Storage.',
        en: 'High-resolution wallpaper application built with Flutter, Freezed, Drift DB (SQLite), and Firebase Storage.',
      },
      problemAndFix: {
        vi: 'Vấn đề & Giải pháp: Khi đặt hình nền 4K chỉ bằng thư viện Flutter thuần, Android kill/restart app do tăng bộ nhớ đột ngột và nghẽn main thread. Tôi đã viết cầu nối native bằng Kotlin (MethodChannel) gọi trực tiếp WallpaperManager trên background thread, giúp áp dụng màn hình chính & màn hình khóa mượt mà không bị crash.',
        en: 'Problem & Fix: Setting 4K wallpapers purely via Flutter packages caused Android OOM kills/restarts and main-thread jank. I built a Kotlin MethodChannel native bridge invoking Android’s WallpaperManager on a background thread, applying Home & Lock screen wallpapers smoothly without app restarts.',
      },
      techStack: ['Flutter', 'Dart', 'Freezed', 'Drift DB (SQLite)', 'Firebase Storage', 'Kotlin', 'MethodChannel', 'WallpaperManager'],
      diagramId: 'kotlin-bridge',
      images: [],
    },
    {
      id: 'dashboard-home',
      title: {
        vi: 'Dashboard / Home App',
        en: 'Dashboard / Home App',
      },
      tag: 'Training Mini-Project',
      summary: {
        vi: 'Thực hành cắt giao diện Figma chuẩn Responsive, tổ chức state & navigation bằng Flutter, GetX và CLI nội bộ.',
        en: 'Practiced responsive Figma-to-Flutter slicing, clean GetX state/navigation structure, and internal CLI scaffolding.',
      },
      techStack: ['Flutter', 'Dart', 'GetX', 'Responsive UI', 'Figma'],
      images: [],
    },
    {
      id: 'todo-drift',
      title: {
        vi: 'Todo List App (Offline-first)',
        en: 'Todo List App (Offline-first)',
      },
      tag: 'Training Mini-Project',
      summary: {
        vi: 'Ứng dụng quản lý công việc lưu trữ offline hoàn toàn bằng immutable state với Freezed và Drift DB (SQLite).',
        en: 'Fully offline task manager powered by immutable Freezed models and typed Drift DB (SQLite) persistence.',
      },
      techStack: ['Flutter', 'Dart', 'Freezed', 'Drift DB', 'SQLite'],
      images: [],
    },
  ],
};

export const UIUX_SHOWCASE_CONFIG = {
  figmaPortfolioUrl: '[TODO_FIGMA_PORTFOLIO_URL]',
  behanceUrl: '[TODO_BEHANCE_URL]',
  items: [
    {
      id: 'design-system',
      title: {
        vi: 'Design System & Component Kit (Figma)',
        en: 'Design System & Component Kit (Figma)',
      },
      subtitle: {
        vi: 'Hệ thống Token màu sắc, Typography scale, Auto Layout và biến thể component dùng chung cho CleanMaster Web & Mobile.',
        en: 'Unified color tokens, typography scale, Auto Layout rules, and component variants powering CleanMaster Web & Mobile.',
      },
      category: { vi: 'Design System', en: 'Design System' },
      specs: ['Auto Layout', 'Color Tokens', 'Interactive Prototypes', 'Mobile + Web'],
    },
    {
      id: 'motion-3d-ui',
      title: {
        vi: '3D Showcase, Snap-scroll & Marketing Visuals',
        en: '3D Showcase, Snap-scroll & Marketing Visuals',
      },
      subtitle: {
        vi: 'Thiết kế giao diện trình diễn sản phẩm 3D, visual banner/logo và luồng đặt hàng trực quan cho Watch Store.',
        en: 'Product 3D showcase layouts, custom banners/logos, and visual order-timeline UX crafted for Watch Store.',
      },
      category: { vi: 'Product UI & Branding', en: 'Product UI & Branding' },
      specs: ['3D Hero Framing', 'Snap-scroll UX', 'Banner & Logo', 'Contrast-checked'],
    },
  ] as UiUxShowcaseItem[],
};
