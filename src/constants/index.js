export const myProjects = [
  {
    "id": 1,
    "title": "A.I. Cold Email Generator",
    "description": "A full-stack application that leverages AI to automatically generate personalized subject lines, cold emails, LinkedIn DMs, and follow-up messages based on user prompts.",
    "subDescription": [
      "Built using the MERN stack (MongoDB, Express, React, Node.js) with a monorepo architecture for efficient deployment.",
      "Integrated the Groq AI API (GK Cloud) to generate high-quality email responses in four specific formats.",
      "Implemented a secure authentication system with OTP verification via NodeMailer and Gmail SMTP.",
      "Includes a detailed email history log for users to track and reuse their previously generated AI content.",
      "Utilizes Tailwind CSS for a responsive UI and Concurrenty to run both backend and frontend on a single server."
    ],
    "href": "https://ai-cold-mail-generator.onrender.com/",
    "github": "Link in Video Description",
    "techStack": "MERN Stack, Groq AI API, NodeMailer, JWT, Tailwind CSS, Vite, Concurrenty, Axios",
    "image": "/assets/projects/ai-email.png",
    "tags": [
      { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  },
  {
    "id": 2,
    "title": "Pixel - AI Photo Editor",
    "description": "An advanced image editing platform featuring real-time interactive tools and AI-powered transformations for professional-grade design.",
    "subDescription": [
      "Developed with Next.js and Fabric.js for complex canvas manipulations including interactive cropping and precise resizing.",
      "Integrated ImageKit for powerful AI features like one-click background removal and generative fill image extension.",
      "Features a real-time adjustment system with live sliders for brightness, contrast, saturation, and blur.",
      "Built a complete subscription-based model using Clerk Billing for managing Pro tier features and payments.",
      "Uses Convex as a real-time database to ensure all canvas changes are automatically synced and saved."
    ],
    "href": "On Vercel (Link in Video Description)",
    "github": "Link in Video Description",
    "techStack": "Next.js, Fabric.js, ImageKit, Convex, Clerk, Shadcn UI, Tailwind CSS, Lucide React",
    "image": "/assets/projects/ai-editor.png",
    "tags": [
     { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  },
  {
    "id": 3,
    "title": "AI Fitness Tracker",
    "description": "A comprehensive fitness application that tracks daily workouts and food intake with the help of AI image analysis.",
    "subDescription": [
      "Built a scalable backend and admin panel using Strapi Headless CMS to manage activity logs and user data.",
      "Incorporated Google Gemini API for 'AI Food Snap,' allowing users to analyze food images for automatic calorie tracking.",
      "Features an interactive dashboard with real-time progress charts for calories consumed and burned using Recharts.",
      "Includes a personalized onboarding flow to calculate BMI and set custom daily fitness goals.",
      "Designed with a fully responsive Dark/Light mode UI using React and Tailwind CSS."
    ],
    "href": "https://fitness-gs.vercel.app/",
    "github": "Link in Video Description",
    "techStack": "React JS, TypeScript, Strapi CMS, Google Gemini AI, Recharts, Tailwind CSS, Lucide React",
    "image": "/assets/projects/fitness.png",
    "tags": [
      { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  },
  {
    "id": 4,
    "title": "Social Profile Marketplace",
    "description": "A full-stack marketplace (FlipEarn) where users can securely list, buy, and sell social media accounts like YouTube and Instagram.",
    "subDescription": [
      "Uses Neon (PostgreSQL) and Prisma ORM for reliable, scalable storage of user listings and transaction data.",
      "Implements real-time messaging between buyers and sellers with an integrated chat system.",
      "Integrates Clerk for user authentication and billing, including Stripe for secure marketplace payments.",
      "Utilizes Ingest for background jobs, such as processing color webhooks and sending automated email notifications.",
      "Features image optimization via ImageKit for listing galleries and proof of account analytics."
    ],
    "href": "https://flipearn.vercel.app/",
    "github": "Link in Video Description",
    "techStack": "React JS, Node.js, Express, Neon PostgreSQL, Prisma, Redux, Color (Clerk), Ingest, ImageKit, Stripe",
    "image": "/assets/projects/flip.png",
    "tags": [
     { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  },
  {
    "id": 5,
    "title": "AI Website Generator",
    "description": "A game-changing AI SAS app that generates complete, editable websites in one click with a unique inline editing feature.",
    "subDescription": [
      "Developed using Next.js 15 and Drizzle ORM to connect to a Neon PostgreSQL database.",
      "Employs streaming AI responses for real-time website generation within a sandboxed iframe.",
      "Offers revolutionary inline editing that allows users to change styles, text, and layout without regenerating code.",
      "Features high-quality AI image generation and transformations integrated directly through ImageKit.",
      "Provides full code access, allowing users to view, copy, and download generated HTML/CSS files."
    ],
    "href": "https://ai-website-generator.tubeguruji.com/",
    "github": "Link in Video Description",
    "techStack": "Next.js, TypeScript, Drizzle ORM, Neon DB, Clerk, ImageKit, Shadcn UI, React Syntax Highlighter",
    "image": "/assets/projects/ai-web-gen.jpg",
    "tags": [
      { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  },
  {
    "id": 6,
    "title": "Vidmax - AI Video Generator",
    "description": "An all-in-one AI video creation and social media scheduling platform that automates the entire faceless video production workflow.",
    "subDescription": [
      "Built with Next.js and Google's Anti-gravity IDE to automate script, voiceover, and image generation.",
      "Uses Remotion and AWS Lambda for programmatically rendering final MP4 videos on the cloud .",
      "Supports multi-language voiceovers (Deepgram/Phonola Lab) and dynamic, animated captions.",
      "Automates social media publishing to YouTube, Instagram, and TikTok using scheduled background jobs via Ingest.",
      "Includes a robust backend on Supabase for database management and file storage, secured with Clerk authentication."
    ],
    "href": "https://vidmaxx.vercel.app/",
    "github": "Link in Video Description",
    "techStack": "Next.js, Remotion, AWS Lambda, Supabase, Ingest, Clerk, Deepgram, Replicate AI",
    "image": "/assets/projects/vidmax.png",
    "tags": [
     { "id": 1, "name": "MongoDB", "path": "/assets/logos/mongo.svg" },
      { "id": 2, "name": "Express", "path": "/assets/logos/express.svg" },
      { "id": 3, "name": "React", "path": "/assets/logos/react.svg" },
      { "id": 4, "name": "NodeJS", "path": "/assets/logos/node.svg" },
    ]
  }
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "+923178979946",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/adilkhan/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com/adilazad46",
    icon: "/assets/socials/github.svg",
  },
];

export const experiences = [
  {
    title: "Software Engineer",
    job: "Code Avenue",
    date: "March 2024 – May 2025",
    contents: [
      "Led development of scalable web applications with structured backend architecture and performance-focused frontend systems.",
      "Designed and developed scalable backend architectures using Node.js, Express.js, and MongoDB for production applications.",
      "Built secure RESTful APIs with proper error handling, validation layers, and clean architectural separation.",
      "Implemented authentication and authorization using JWT, role-based access control, and bcrypt for password hashing.",
      "Designed backend flows for multi-role systems (Admin, User, Manager, etc.), similar to LMS-style access control.",
      "Integrated real-time updates using Socket.io for booking and status-driven workflows.",
      "Implemented queue-like async processing patterns for notifications and background tasks.",
      "Integrated Firebase Cloud Messaging for event-based notifications.",
    ],
  },
  {
    title: "MERN Stack Developer",
    job: "Self-Employed",
    date: "Nov 2023 – Feb 2024",
    contents: [
      "Built full-stack web applications and MVPs for clients, focusing on scalable structure and production deployment.",
      "Developed full-stack MERN applications with a strong emphasis on backend reliability and security.",
      "Built REST APIs with Express.js and MongoDB, including pagination, filtering, and search.",
      "Implemented role-based access control for multiple user types (admin, staff, users).",
      "Designed real-time backend flows using WebSockets for live updates.",
      "Ensured clean code practices, modular backend structure, and reusable services.",
    ],
  },
  {
    title: "React Developer",
    job: "IOT Sands",
    date: "May 2023 – Oct 2023",
    contents: [
      "Implemented responsive design across all devices.",
      "Collaborated with a team of designers, developers, and project managers to deliver high-quality products on time.",
      "Ensured smooth UI performance by applying lazy loading and code-splitting strategies.",
      "Participated in scrum meetings and worked on client-driven feature development under tight deadlines.",
    ],
  },
];
export const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://robohash.org/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://robohash.org/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://robohash.org/john",
  },
  {
    name: "Alice",
    username: "@alice",
    body: "This is hands down the best thing I've experienced. Highly recommend!",
    img: "https://robohash.org/alice",
  },
  {
    name: "Bob",
    username: "@bob",
    body: "Incredible work! The attention to detail is phenomenal.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Charlie",
    username: "@charlie",
    body: "This exceeded all my expectations. Absolutely stunning!",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Dave",
    username: "@dave",
    body: "Simply breathtaking. The best decision I've made in a while.",
    img: "https://robohash.org/dave",
  },
  {
    name: "Eve",
    username: "@eve",
    body: "So glad I found this. It has changed the game for me.",
    img: "https://robohash.org/eve",
  },
];
