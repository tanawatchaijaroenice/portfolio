// Bilingual content for the portfolio (Source of Truth: ../../../content/*.md)
// Keep TH and EN structurally identical. Tech names stay in English in both.

export type Lang = 'th' | 'en';

export interface NavContent {
  brand: string;
  about: string;
  expertise: string;
  journey: string;
  projects: string;
  contact: string;
}

export interface HeroContent {
  overline: string;
  status: string;
  titleLines: string[];
  tagline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExpertiseContent {
  overline: string;
  heading: string;
  intro: string;
  groups: SkillGroup[];
}

export interface AiContent {
  overline: string;
  heading: string;
  body: string;
  points: string[];
  tools: string[];
}

export interface TimelineItem {
  time: string;
  role: string;
  org: string;
  desc: string;
  current?: boolean;
}

export interface JourneyContent {
  overline: string;
  heading: string;
  items: TimelineItem[];
}

export interface ProjectItem {
  name: string;
  category: string;
  desc: string;
  highlights: string;
  tech: string[];
  image: string;
}

export interface ProjectsContent {
  overline: string;
  heading: string;
  highlightsLabel: string;
  items: ProjectItem[];
}

export interface ContactContent {
  overline: string;
  heading: string;
  intro: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  githubLabel: string;
  ctaEmail: string;
}

export interface FooterContent {
  tagline: string;
  rights: string;
}

export interface SiteContent {
  nav: NavContent;
  hero: HeroContent;
  expertise: ExpertiseContent;
  ai: AiContent;
  journey: JourneyContent;
  projects: ProjectsContent;
  contact: ContactContent;
  footer: FooterContent;
}

// Language-neutral facts
export const CONTACT_INFO = {
  fullName: { th: 'ธนวัฒน์ ไชยเจริญ', en: 'Tanawat Chaijaroen' },
  email: 'tanawat.chaijaroenice@gmail.com',
  phone: '+66 99 639 5692',
  phoneHref: 'tel:+66996395692',
  github: 'https://github.com/tanawatchaijaroenice',
  githubHandle: '@tanawatchaijaroenice',
  location: { th: 'นนทบุรี, ประเทศไทย', en: 'Nonthaburi, Thailand' },
} as const;

export const CONTENT: Record<Lang, SiteContent> = {
  th: {
    nav: {
      brand: 'TC',
      about: 'เกี่ยวกับ',
      expertise: 'ทักษะ',
      journey: 'เส้นทาง',
      projects: 'ผลงาน',
      contact: 'ติดต่อ',
    },
    hero: {
      overline: 'ANGULAR & TYPESCRIPT · ENTERPRISE WEB APPS',
      status: 'เปิดรับโอกาสใหม่',
      titleLines: ['ธนวัฒน์', 'ไชยเจริญ'],
      tagline:
        'ผมพัฒนาหน้าเว็บให้พนักงานโรงแรมใช้จัดการการจอง ตั้งเรตห้อง ลงรายการค่าห้อง และออกใบกำกับภาษี',
      ctaPrimary: 'ดูผลงาน',
      ctaSecondary: 'ติดต่อผม',
    },
    expertise: {
      overline: '02 / ทักษะ',
      heading: 'ทักษะ & ความเชี่ยวชาญ',
      intro:
        'ผมใช้ Angular และ TypeScript พัฒนาฟอร์มที่มีหลายเงื่อนไข จัดการ state และเชื่อม REST API นอกจากนี้ยังทำตะกร้าและ checkout ด้วย React และฟีเจอร์จองห้องด้วย Next.js',
      groups: [
        {
          title: 'Frontend (Core)',
          items: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'NgRx', 'Reactive Forms', 'SCSS', 'Tailwind CSS', 'REST API Integration'],
        },
        {
          title: 'React Ecosystem',
          items: ['React', 'Next.js', 'App Router', 'Server Components'],
        },
        {
          title: 'Backend & Data',
          items: ['C#/.NET (ช่วยดูแล API)', 'Node.js / Express (พื้นฐาน)', 'Prisma', 'MySQL'],
        },
        {
          title: 'AI & Tooling',
          items: ['Claude Code', 'Gemini', 'Codex', 'Git', 'Git Workflow'],
        },
      ],
    },
    ai: {
      overline: '03 / AI-AUGMENTED ENGINEERING',
      heading: 'การใช้ AI ช่วยพัฒนา',
      body:
        'ผมใช้ Claude Code, Codex และ Gemini ช่วยพัฒนา แก้บั๊ก ค้นข้อมูลทางเทคนิค และตรวจโค้ด ผมตรวจผลกับโค้ดและข้อกำหนดของงานก่อนนำข้อเสนอไปใช้',
      points: [
        'ร่างคอมโพเนนต์หรือฟังก์ชันก่อนปรับให้เข้ากับโค้ดเดิม',
        'ใช้ข้อความ error และโค้ดช่วยตั้งสมมติฐาน แล้วตรวจด้วยการทดสอบ',
        'สำรวจแนวทางและตรวจรายละเอียดกับเอกสารอ้างอิง',
        'ใช้ข้อเสนอแนะจาก AI ช่วยตรวจ logic และกรณีที่อาจตกหล่น',
        'บันทึกขั้นตอนและบริบทของฟีเจอร์ไว้ใช้กับงานซ้ำ',
        'แบ่งงานเป็นขั้นตอนพร้อมวิธีตรวจผลในแต่ละช่วง',
      ],
      tools: ['Claude Code', 'Gemini', 'Codex'],
    },
    journey: {
      overline: '04 / เส้นทาง',
      heading: 'ประสบการณ์และการศึกษา',
      items: [
        {
          time: '2022 — ปัจจุบัน',
          role: 'Front-End Developer',
          org: 'บริษัทพัฒนาซอฟต์แวร์ (Software House)',
          desc:
            'ดูแล frontend ของระบบโรงแรมด้วย Angular เมื่อระบบจองหรือยอดคำนวณมีปัญหาบน production ผมตรวจทั้งเงื่อนไขใน UI และข้อมูลจาก API ผมยังปรับการแสดงผลตารางข้อมูลขนาดใหญ่และทดสอบ regression กับ QA ก่อน release',
          current: true,
        },
        {
          time: '2022',
          role: 'ปริญญาตรี เทคโนโลยีสารสนเทศ',
          org: 'มหาวิทยาลัยราชภัฏเชียงราย',
          desc: 'จบการศึกษาระดับปริญญาตรี สาขาเทคโนโลยีสารสนเทศ',
        },
        {
          time: 'ก่อนหน้า',
          role: 'ปวส. เทคโนโลยีสารสนเทศ',
          org: 'วิทยาลัยอาชีวศึกษาเชียงราย',
          desc: 'ประกาศนียบัตรวิชาชีพชั้นสูง สาขาเทคโนโลยีสารสนเทศ',
        },
      ],
    },
    projects: {
      overline: '05 / ผลงาน',
      heading: 'ผลงานที่เลือกมา',
      highlightsLabel: 'สิ่งที่ผมทำ',
      items: [
        {
          name: 'Hotel Property Management System (PMS)',
          category: 'Angular · งานบริษัท',
          desc:
            'ระบบจัดการโรงแรมสำหรับงานจองห้องพัก ตั้งเรตราคา จัดการแพ็กเกจ และออกใบกำกับภาษี',
          highlights:
            'พัฒนาการลงรายการค่าห้องตามเรตที่ตั้งไว้ รวมถึงตอนเปลี่ยนวันเข้าพัก และทำฟอร์มใบกำกับภาษีที่คำนวณ VAT และค่าบริการจากข้อมูล API',
          tech: ['Angular', 'RxJS', 'Signals', 'TypeScript', 'SCSS'],
          image: 'images/project-pms.png',
        },
        {
          name: 'Water Park Ticketing Platform',
          category: 'React · งานบริษัท',
          desc:
            'เว็บไซต์ซื้อตั๋วสวนน้ำสำหรับเลือกแพ็กเกจ ใส่ตะกร้า และชำระเงินออนไลน์',
          highlights:
            'พัฒนาตะกร้าและ checkout คำนวณยอดหลังใช้โค้ดส่วนลด เชื่อมต่อ 2C2P และแสดงสถานะหลังชำระเงิน',
          tech: ['React', 'TypeScript', '2C2P'],
          image: 'images/project-ecommerce.png',
        },
        {
          name: 'Business & Venue Websites',
          category: 'Next.js · งานบริษัท',
          desc:
            'เว็บไซต์ Next.js สองแห่ง แห่งหนึ่งสำหรับห้องพักและสถานที่จัดสัมมนา อีกแห่งสำหรับบริการและผลิตภัณฑ์ของบริษัท',
          highlights: 'พัฒนาหน้าเว็บ responsive และฟีเจอร์จองห้องประชุมหรือสัมมนา เชื่อมต่อ API และดูแล SEO พื้นฐาน',
          tech: ['Next.js', 'TypeScript'],
          image: 'images/project-corporate.png',
        },
        {
          name: 'LifeOS — Personal Productivity App',
          category: 'Next.js · โปรเจคส่วนตัว',
          desc: 'แอปส่วนตัวสำหรับติดตามกิจวัตรและจัดการค่าใช้จ่าย',
          highlights: 'พัฒนาด้วย Next.js เพื่อฝึกสร้างแอปของตัวเอง โดยใช้ AI ช่วยร่างและปรับโค้ด',
          tech: ['Next.js', 'AI'],
          image: 'images/project-lifeos.png',
        },
      ],
    },
    contact: {
      overline: '06 / ติดต่อ',
      heading: 'มาคุยกันได้เลย',
      intro: 'ผมเปิดรับงาน Frontend Developer ที่ได้ใช้ Angular และเรียนรู้โจทย์ธุรกิจใหม่ ๆ ติดต่อผมได้ตามช่องทางด้านล่าง',
      emailLabel: 'อีเมล',
      phoneLabel: 'โทรศัพท์',
      locationLabel: 'ที่อยู่',
      githubLabel: 'GitHub',
      ctaEmail: 'ส่งอีเมลหาผม',
    },
    footer: {
      tagline: 'Front-End Developer · Angular',
      rights: 'สงวนลิขสิทธิ์',
    },
  },
  en: {
    nav: {
      brand: 'TC',
      about: 'About',
      expertise: 'Skills',
      journey: 'Journey',
      projects: 'Work',
      contact: 'Contact',
    },
    hero: {
      overline: 'ANGULAR & TYPESCRIPT · ENTERPRISE WEB APPS',
      status: 'Open to new opportunities',
      titleLines: ['Tanawat', 'Chaijaroen'],
      tagline:
        'I build frontend workflows for hotel staff, from managing reservations and room rates to posting room charges and issuing tax invoices.',
      ctaPrimary: 'View my work',
      ctaSecondary: 'Get in touch',
    },
    expertise: {
      overline: '02 / SKILLS',
      heading: 'Skills & Expertise',
      intro:
        'I use Angular and TypeScript to build complex forms, manage state, and integrate REST APIs. I’ve also built cart and checkout features in React and room booking features in Next.js.',
      groups: [
        {
          title: 'Frontend (Core)',
          items: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'NgRx', 'Reactive Forms', 'SCSS', 'Tailwind CSS', 'REST API Integration'],
        },
        {
          title: 'React Ecosystem',
          items: ['React', 'Next.js', 'App Router', 'Server Components'],
        },
        {
          title: 'Backend & Data',
          items: ['C#/.NET (API maintenance)', 'Node.js / Express (basic)', 'Prisma', 'MySQL'],
        },
        {
          title: 'AI & Tooling',
          items: ['Claude Code', 'Gemini', 'Codex', 'Git', 'Git Workflow'],
        },
      ],
    },
    ai: {
      overline: '03 / AI-AUGMENTED ENGINEERING',
      heading: 'AI-Assisted Development',
      body:
        'I use Claude Code, Codex, and Gemini for development, debugging, technical research, and code review. I check suggestions against the code and requirements before applying them.',
      points: [
        'Draft components or functions and adapt them to the existing codebase.',
        'Use errors and code to form hypotheses, then check them with tests.',
        'Explore options and verify details against documentation.',
        'Use AI feedback to check logic and look for missed edge cases.',
        'Save recurring workflows and feature context for future tasks.',
        'Break work into steps and define how to verify each one.',
      ],
      tools: ['Claude Code', 'Gemini', 'Codex'],
    },
    journey: {
      overline: '04 / JOURNEY',
      heading: 'Experience & Education',
      items: [
        {
          time: '2022 — Present',
          role: 'Front-End Developer',
          org: 'Software House',
          desc:
            'I maintain the Angular frontend of a hotel PMS and trace production issues in bookings and pricing across UI logic and API data. I’ve also improved large-table rendering and work with QA on regression tests before releases.',
          current: true,
        },
        {
          time: '2022',
          role: 'B.Sc. Information Technology',
          org: 'Chiang Rai Rajabhat University',
          desc: 'Bachelor’s degree in Information Technology.',
        },
        {
          time: 'Earlier',
          role: 'Vocational Diploma in IT',
          org: 'Chiang Rai Vocational College',
          desc: 'Higher Vocational Certificate in Information Technology.',
        },
      ],
    },
    projects: {
      overline: '05 / WORK',
      heading: 'Selected work',
      highlightsLabel: 'My contribution',
      items: [
        {
          name: 'Hotel Property Management System (PMS)',
          category: 'Angular · Company project',
          desc:
            'A property management system for hotel reservations, room rates, packages, and tax invoicing.',
          highlights:
            'Implemented room-charge posting from configured rates, including changes to stay dates, and built invoice forms that calculate VAT and service charges from API data.',
          tech: ['Angular', 'RxJS', 'Signals', 'TypeScript', 'SCSS'],
          image: 'images/project-pms.png',
        },
        {
          name: 'Water Park Ticketing Platform',
          category: 'React · Company project',
          desc:
            'A water park ticketing site where customers select packages, add them to a cart, and pay online.',
          highlights:
            'Built the cart and checkout, applied discount codes to order totals, and integrated 2C2P to accept payments and display the result.',
          tech: ['React', 'TypeScript', '2C2P'],
          image: 'images/project-ecommerce.png',
        },
        {
          name: 'Business & Venue Websites',
          category: 'Next.js · Company project',
          desc:
            'One Next.js website presents accommodation and seminar venues. The other showcases company services and products.',
          highlights: 'Built responsive pages and meeting room booking features, integrated APIs, and handled basic SEO.',
          tech: ['Next.js', 'TypeScript'],
          image: 'images/project-corporate.png',
        },
        {
          name: 'LifeOS — Personal Productivity App',
          category: 'Next.js · Side project',
          desc: 'A personal app for tracking daily routines and managing expenses.',
          highlights: 'Built with Next.js as a hands-on project, using AI to help draft and refine code.',
          tech: ['Next.js', 'AI'],
          image: 'images/project-lifeos.png',
        },
      ],
    },
    contact: {
      overline: '06 / CONTACT',
      heading: "Let's talk",
      intro:
        'I’m open to frontend developer roles where I can work with Angular and learn a new business domain. You can reach me through the channels below.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      githubLabel: 'GitHub',
      ctaEmail: 'Email me',
    },
    footer: {
      tagline: 'Front-End Developer · Angular',
      rights: 'All rights reserved.',
    },
  },
};
