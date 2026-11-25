/**
 * Dữ liệu hồ sơ cá nhân & CV của Đồng Đức Mạnh (nguồn: CV PDF chính thức).
 * Hỗ trợ song ngữ 'vi' và 'en' để đồng bộ khi bật i18n.
 */
export const CV_SHARED = {
  name: 'Đồng Đức Mạnh',
  handle: 'Manhddm',
  email: 'manhducdongyb@gmail.com',
  pdfPath: '/files/Dong-Duc-Manh-Unity-Developer-CV.pdf',
  pdfDownloadName: 'Dong-Duc-Manh-Unity-Developer-CV.pdf',
  githubUrl: 'https://github.com/Manhddm',
  linkedinUrl:
    'https://www.linkedin.com/in/m%E1%BA%A1nh-%C4%91%E1%BB%93ng-%C4%91%E1%BB%A9c-b2366b330',
};

export const CV_CONTENT = {
  vi: {
    seoTitle: 'Giới thiệu & CV — Đồng Đức Mạnh',
    seoDescription:
      'Hồ sơ năng lực, kinh nghiệm phát triển game Unity, học vấn, giải thưởng và thông tin liên hệ của Đồng Đức Mạnh.',
    pageTitle: 'Giới thiệu & CV',
    roleTitle: 'Unity Developer',
    location: 'Đống Đa, Hà Nội',
    introPrimary:
      'Xin chào! Mình là Đồng Đức Mạnh (Manhddm), lập trình viên phát triển game với Unity và C#.',
    introSecondary:
      'Mình tập trung xây dựng gameplay mượt mà, thiết kế kiến trúc mã nguồn rõ ràng (Clean Architecture, SOLID, Design Patterns) và phát triển công cụ Level Editor hỗ trợ đội ngũ sản xuất game. Ngoài công việc làm game, blog này là nơi mình hệ thống hóa và chia sẻ các kiến thức thực chiến về Unity.',
    buttons: {
      downloadCv: 'Tải CV (PDF)',
      copyEmail: 'Sao chép Email',
      copiedEmail: 'Đã sao chép',
      readBlog: 'Đọc blog',
    },
    sections: {
      experience: 'Kinh nghiệm làm việc',
      education: 'Học vấn',
      awards: 'Giải thưởng',
      skills: 'Kỹ năng chuyên môn',
      viewOnPlayStore: 'Xem trên Google Play ↗',
    },
    experience: [
      {
        company: 'Rocket Game Studio',
        role: 'Unity Developer',
        period: '01/2026 – 07/2026',
        products: [
          {
            name: 'Diamond Coloring: Sort Puzzle',
            storeUrl:
              'https://play.google.com/store/apps/details?id=com.lab.diamondsort&hl=en',
            responsibilities: [
              'Phát triển core gameplay và các mechanic booster của game.',
              'Xây dựng công cụ Level Editor phục vụ thiết kế màn chơi.',
              'Thiết kế và xây dựng các giao diện UI chính của game.',
            ],
          },
          {
            name: 'Crown Blast!',
            storeUrl:
              'https://play.google.com/store/apps/details?id=com.lab.crownblast',
            responsibilities: [
              'Phát triển core gameplay và các mechanic booster của game.',
              'Xây dựng công cụ Level Editor phục vụ thiết kế màn chơi.',
              'Thiết kế và xây dựng các giao diện UI chính của game.',
            ],
          },
        ],
      },
    ],
    education: {
      school: 'Trường Đại học Giao thông vận tải (UTC)',
      period: '2023 – 2027',
      degree: 'Cử nhân Khoa học máy tính',
      gpa: 'Điểm GPA trung bình tích lũy: 3.43',
    },
    awards: [
      {
        title: 'Giải Nhất Nghiên cứu khoa học sinh viên cấp trường',
        year: '2025',
      },
      {
        title: 'Giải Nhì Olympic Tin học sinh viên trường ĐH GTVT',
        year: '2025',
      },
      {
        title: 'Giải Khuyến khích Olympic Tin học sinh viên trường ĐH GTVT',
        year: '2024',
      },
    ],
    skillGroups: [
      {
        title: 'Ngôn ngữ & Nền tảng CS',
        items: ['C#', 'C / C++', 'OOP', 'Cấu trúc dữ liệu & Giải thuật (DSA)'],
      },
      {
        title: 'Unity & Phát triển Game',
        items: [
          'Unity Engine',
          'Core Gameplay & Booster Mechanics',
          'Game UI (UGUI)',
          'Custom Level Editor',
          'UniTask (Async/Await)',
        ],
      },
      {
        title: 'Kiến trúc & Design Patterns',
        items: [
          'SOLID',
          'Dependency Injection',
          'Singleton',
          'Factory',
          'Object Pooling',
          'Observer',
          'State Machine',
        ],
      },
    ],
  },
  en: {
    seoTitle: 'About & Resume — Dong Duc Manh',
    seoDescription:
      'Unity Developer profile, shipped mobile titles, education, awards, technical skills, and contact details of Dong Duc Manh.',
    pageTitle: 'About & Resume',
    roleTitle: 'Unity Developer',
    location: 'Dong Da, Hanoi, Vietnam',
    introPrimary:
      'Hi! I am Dong Duc Manh (Manhddm), a Unity & C# Game Developer.',
    introSecondary:
      'I focus on building responsive core gameplay, clean and maintainable codebases (Clean Architecture, SOLID, Design Patterns), and custom Level Editor tools for production teams. Alongside game development, I write technical notes on Unity engineering.',
    buttons: {
      downloadCv: 'Download CV (PDF)',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      readBlog: 'Read Blog',
    },
    sections: {
      experience: 'Work Experience',
      education: 'Education',
      awards: 'Awards',
      skills: 'Technical Skills',
      viewOnPlayStore: 'Google Play ↗',
    },
    experience: [
      {
        company: 'Rocket Game Studio',
        role: 'Unity Developer',
        period: '01/2026 – 07/2026',
        products: [
          {
            name: 'Diamond Coloring: Sort Puzzle',
            storeUrl:
              'https://play.google.com/store/apps/details?id=com.lab.diamondsort&hl=en',
            responsibilities: [
              'Developed core gameplay loops and booster mechanics.',
              'Built an in-house Level Editor tool for level production.',
              'Designed and implemented primary in-game UI screens.',
            ],
          },
          {
            name: 'Crown Blast!',
            storeUrl:
              'https://play.google.com/store/apps/details?id=com.lab.crownblast',
            responsibilities: [
              'Developed core gameplay loops and booster mechanics.',
              'Built an in-house Level Editor tool for level production.',
              'Designed and implemented primary in-game UI screens.',
            ],
          },
        ],
      },
    ],
    education: {
      school: 'University of Transport and Communications (UTC)',
      period: '2023 – 2027',
      degree: 'B.Sc. in Computer Science',
      gpa: 'Cumulative GPA: 3.43',
    },
    awards: [
      {
        title: 'First Prize — University Student Scientific Research',
        year: '2025',
      },
      {
        title: 'Second Prize — UTC Student Informatics Olympiad',
        year: '2025',
      },
      {
        title: 'Consolation Prize — UTC Student Informatics Olympiad',
        year: '2024',
      },
    ],
    skillGroups: [
      {
        title: 'Languages & CS Fundamentals',
        items: ['C#', 'C / C++', 'OOP', 'Data Structures & Algorithms (DSA)'],
      },
      {
        title: 'Unity & Game Development',
        items: [
          'Unity Engine',
          'Core Gameplay & Booster Mechanics',
          'Game UI (UGUI)',
          'Custom Level Editor',
          'UniTask (Async/Await)',
        ],
      },
      {
        title: 'Architecture & Design Patterns',
        items: [
          'SOLID',
          'Dependency Injection',
          'Singleton',
          'Factory',
          'Object Pooling',
          'Observer',
          'State Machine',
        ],
      },
    ],
  },
};
