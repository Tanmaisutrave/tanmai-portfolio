// Projects data – Projects.jsx maps through this array automatically.
// Structure: array of category objects, each containing an array of project objects.
// Add new categories or projects here without touching the component.
//
// Each project's `buttons` array controls exactly which buttons appear on the card.
// Shape: { id, label, href, variant: 'primary' | 'secondary', icon: 'external' | 'github' | 'figma' }
// Omit githubUrl / liveUrl fields in favour of the buttons array for full control.

const projects = [
  {
    id: 'cat-1',
    category: 'Full Stack Web Development',
    categoryDescription:
      'Building secure, scalable, and responsive web applications using modern frontend and backend technologies with real-world business functionality.',
    items: [
      {
        id: 'proj-wellora',
        title: 'WELLORA – Your Wellbeing. Your Journey.',
        type: 'AI-Enhanced Student Wellbeing & Counselling Platform',
        featured: true,
        featuredLabel: 'Featured Project',
        description:
          'Developed WELLORA, a comprehensive student wellbeing and counselling platform that connects students with counsellors through a centralized digital experience. The platform supports counselling requests, appointment management, mental wellness assessments, workshops, notifications, and role-based dashboards, helping educational institutions organize and deliver student wellbeing services.',
        background: {
          label: 'Project Background',
          badge: 'ServiceNow Co-Innovation Day · 15 Dec 2026 · Team 123',
          text: 'Developed in connection with my participation in the ServiceNow Co-Innovation Day hackathon (15 December 2026) alongside my teammates as Team 123, exploring how technology can address student wellbeing challenges through a centralized digital platform for counselling and mental wellness support.',
        },
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Student, Counsellor, and Admin role-based access control.',
              'Counselling request submission and appointment management.',
              'Mental wellness assessments including PHQ-9, GAD-7, and general wellbeing check-ins.',
              'Campus workshops and student engagement activities.',
              'Training modules and completion achievements.',
              'Notification management for updates and session reminders.',
              'Dedicated dashboards tailored for Student, Counsellor, and Admin roles.',
            ],
          },
          {
            id: 'project-motivation',
            label: 'Project Motivation',
            items: [
              'Developed in the context of ServiceNow Co-Innovation Day (15 December 2026).',
              'Participated with teammates as Team 123.',
              'Explored technology-driven solutions for student wellbeing challenges.',
              'Focused on accessible, centralized, and organized counselling support.',
            ],
          },
          {
            id: 'my-contribution',
            label: 'My Contribution',
            items: [
              'Full-stack application development across the React frontend and FastAPI backend.',
              'Frontend and backend integration with typed service clients and Zustand state management.',
              'REST API implementation for counselling, appointments, assessments, workshops, and notifications.',
              'MySQL database design and integration using SQLAlchemy models and Alembic migrations.',
              'JWT authentication and role-based workflows for Students, Counsellors, and Admins.',
              'Cloud deployment and integration testing.',
            ],
          },
          {
            id: 'development-highlights',
            label: 'Development Highlights',
            items: [
              'Responsive user interface built with React, TypeScript, and Tailwind CSS.',
              'Structured FastAPI backend architecture with modular endpoints, schemas, and services.',
              'Database-backed application workflows with MySQL, SQLAlchemy, and Alembic.',
              'Secure JWT authentication with role-protected routes.',
              'Cloud deployment on Vercel with full version control on GitHub.',
            ],
          },
        ],
        techStack: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Zustand',
          'Python',
          'FastAPI',
          'MySQL',
          'SQLAlchemy',
          'Alembic',
          'JWT Authentication',
          'REST APIs',
          'Git and GitHub',
        ],
        buttons: [
          {
            id: 'live',
            label: 'Live Demo',
            href: 'https://wellora-phi-eight.vercel.app/',
            variant: 'primary',
            icon: 'external',
          },
          {
            id: 'github',
            label: 'GitHub Repository',
            href: 'https://github.com/Tanmaisutrave/WELLORA',
            variant: 'secondary',
            icon: 'github',
          },
        ],
      },
      {
        id: 'proj-relay',
        title: 'RELAY — From Codebase Chaos to Engineering Context',
        type: 'AI-Powered Codebase Intelligence Platform',
        featured: true,
        description:
          'RELAY is an AI-powered codebase intelligence platform designed to help developers understand unfamiliar repositories, discover relevant implementation details, and transfer engineering knowledge efficiently. It brings repository exploration, evidence-backed AI assistance, guided developer onboarding, and structured engineering handoffs into a unified workspace, grounding answers in repository evidence to streamline developer workflows. As a frontend contributor to this team project, I built the developer-facing interface, reusable components, core workflows, onboarding experience, accessibility improvements, and frontend testing.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Centralized project workspace for exploring codebase information.',
              'Repository Explorer for navigating repository content.',
              'Global Search for finding relevant project information.',
              'Evidence-first AI question-answering interface.',
              'Insufficient-evidence handling to avoid unsupported answers.',
              'Streaming answer interface.',
              'Guided developer onboarding with structured steps.',
              'Handoff Generator for preparing technical handoff documentation.',
              'Versioning and Markdown export for handoff documents.',
              'Settings, profile, and project configuration interfaces.',
              'Offline-state handling and Project Not Found UI.',
              'Accessible interface components and automated frontend tests.',
            ],
          },
          {
            id: 'contribution',
            label: 'My Contribution',
            items: [
              'Developed and refined frontend pages and reusable React components.',
              'Implemented core application layouts, navigation, and project workflows.',
              'Built the repository exploration and global search interfaces.',
              'Developed the evidence-first answer experience and streaming UI.',
              'Implemented guided onboarding and handoff-generation interfaces.',
              'Improved accessibility, application states, and error handling.',
              'Added automated tests using Vitest and React Testing Library.',
              'Contributed to frontend validation, build checks, and CI/CD readiness.',
            ],
          },
          {
            id: 'highlights',
            label: 'Development Highlights',
            items: [
              'Modular frontend architecture using a monorepo structure.',
              'Reusable UI components and structured application layouts.',
              'Evidence-first user experience for AI-generated answers.',
              'Guided onboarding and engineering knowledge transfer.',
              'Accessibility and automated testing.',
              'Production-oriented frontend validation.',
            ],
          },
          {
            id: 'status',
            label: 'Implementation Status',
            items: [
              'Frontend foundation, major interface pages, and core user workflows developed and validated.',
              'Passed automated checks for TypeScript type-checking, ESLint linting, Vitest unit testing, and Vite production builds.',
              'Client-side application states, error handling, and mock service worker (MSW) integration implemented.',
              'Backend API, MongoDB storage, GitHub OAuth, and LLM retrieval pipeline architected; live public deployment and containerized Docker setup pending verification.',
            ],
          },
        ],
        techStack: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Turborepo',
          'pnpm',
          'Vitest',
          'React Testing Library',
          'GitHub Actions',
          'GitHub API Integration',
          'AI-Assisted Retrieval',
        ],
        buttons: [
          {
            id: 'github',
            label: 'GitHub Repository',
            href: 'https://github.com/Abhiix0/relay',
            variant: 'primary',
            icon: 'github',
          },
          {
            id: 'live',
            label: 'Live Demo',
            href: 'https://relay-uc.vercel.app/',
            variant: 'secondary',
            icon: 'external',
          },
        ],
      },
      {
        id: 'proj-1',
        title: 'Student Auction System',
        type: 'Full Stack MERN Web Application',
        featured: false,
        description:
          'Developed a secure campus-based online auction platform that enables students to buy and sell books, gadgets, accessories, and other items through real-time bidding. The platform features role-based authentication, live bidding, automated winner selection, and an administrative approval system to ensure a transparent and secure marketplace.',
        sections: [
          {
            id: 'features',
            label: 'Key Features',
            items: [
              'Developed a responsive full-stack web application using React.js, Node.js, Express.js, and MongoDB.',
              'Implemented JWT-based authentication with role-based access control for Students and Administrators.',
              'Built a real-time bidding system using Socket.io for instant bid updates.',
              'Designed an Admin Dashboard to approve or reject auction listings and monitor platform activities.',
              'Created a Student Dashboard to manage auctions, bids, wallet balance, and notifications.',
              'Implemented automatic auction closure and highest bidder selection after auction expiry.',
              'Added virtual wallet management with transaction history for secure bidding.',
              'Developed search, filtering, image upload, and auction countdown timer features.',
              'Built secure RESTful APIs with bcrypt password encryption.',
              'Designed a responsive user interface using Tailwind CSS with reusable React components.',
            ],
          },
        ],
        techStack: [
          'React.js', 'Tailwind CSS', 'Node.js', 'Express.js',
          'MongoDB', 'JWT', 'Socket.io', 'Axios', 'bcrypt', 'REST API', 'GitHub',
        ],
        buttons: [
          { id: 'live',   label: 'Live Demo', href: 'https://campusbidx.vercel.app/',                       variant: 'primary',   icon: 'external' },
          { id: 'github', label: 'GitHub',    href: 'https://github.com/Tanmaisutrave/campusbidx',          variant: 'secondary', icon: 'github'   },
        ],
      },
      {
        id: 'proj-2',
        title: 'AI Study Planner',
        type: 'Full Stack Web Application',
        featured: true,
        description:
          'Developed a full-stack AI-powered Study Planner that helps students generate personalized study schedules based on subjects, deadlines, difficulty levels, and learning priorities. The application provides every user with a secure personal workspace to manage subjects, tasks, study plans, and daily progress while automatically generating optimized study schedules using intelligent prioritization logic. Built using a responsive modern dashboard, secure authentication, RESTful APIs, and MySQL database integration, the project demonstrates full-stack development, database design, and scalable application architecture.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Developed a complete full-stack web application using modern frontend and backend technologies.',
              'Implemented secure JWT Authentication with Signup, Login, and Logout functionality.',
              'Created personalized dashboards with complete user-specific data privacy.',
              'Built Subject Management with custom priorities and difficulty levels.',
              'Developed Task Management with deadlines, estimated study hours, and completion tracking.',
              'Implemented an intelligent Study Schedule Generator that prioritizes study sessions based on deadlines, priorities, and subject difficulty.',
              'Designed an automatically generated daily study timeline.',
              'Created an interactive analytics dashboard displaying completed tasks, pending tasks, productivity insights, and progress statistics.',
              'Ensured complete user-specific data isolation so each user can access only their own information.',
              'Designed a premium responsive dashboard with smooth animations and modern UI.',
            ],
          },
          {
            id: 'database',
            label: 'Database Design',
            items: [
              'Designed a normalized relational MySQL database including: Users, Subjects, Tasks, Study Schedule, and Performance Tracking.',
              'Implemented Primary Keys, Foreign Keys, and table Relationships.',
              'Applied optimized SQL Queries for performance.',
              'Enforced Data Integrity across all tables.',
            ],
          },
          {
            id: 'backend',
            label: 'Backend Features',
            items: [
              'RESTful API Architecture with Express.js backend.',
              'JWT Authentication and Authorization middleware.',
              'bcrypt Password Encryption for secure credential storage.',
              'Full CRUD Operations across all resources.',
              'User-specific APIs ensuring data isolation.',
              'Centralized MySQL Database Connection management.',
            ],
          },
          {
            id: 'frontend',
            label: 'Frontend Features',
            items: [
              'Responsive Dashboard layout for all screen sizes.',
              'Dynamic Data Rendering using Fetch API integration.',
              'Interactive Forms with validation.',
              'Dashboard Cards, Progress Indicators, and Analytics Charts via Chart.js.',
              'Modern User Interface with smooth transitions.',
            ],
          },
          {
            id: 'outcomes',
            label: 'Learning Outcomes',
            items: [
              'Designed and implemented a complete full-stack application from scratch.',
              'Applied database normalization, relationships, and SQL optimization techniques.',
              'Built secure authentication and authorization workflows.',
              'Developed scalable REST APIs integrated with a responsive frontend.',
              'Implemented intelligent scheduling logic for personalized study planning.',
              'Improved understanding of scalable web application architecture and user-centric design principles.',
            ],
          },
        ],
        techStack: [
          'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js',
          'MySQL', 'JWT', 'Chart.js', 'REST API', 'bcrypt',
        ],
        buttons: [
          { id: 'live',   label: 'Live Demo', href: '', variant: 'primary',   icon: 'external' }, // add URL when deployed
          { id: 'github', label: 'GitHub',    href: '', variant: 'secondary', icon: 'github'   }, // add URL when available
        ],
      },
    ],
  },

  // ── AI Agents & Intelligent Systems ──────────────────────────────────────────
  {
    id: 'cat-ai-agents',
    category: 'AI Agents & Intelligent Systems',
    categoryDescription:
      'Designing and developing intelligent AI agent architectures that combine large language models, persistent memory systems, autonomous workflows, retrieval, and automated decision-making to solve complex engineering challenges.',
    items: [
      {
        id: 'proj-incident-memory',
        title: 'Incident Memory Command Center',
        subtitle: 'AI-Powered Incident Response Agent with Persistent Memory',
        type: 'Full Stack Development',
        extraBadges: ['AI & Persistent Memory'],
        featured: true,
        featuredLabel: 'Featured Project',
        description:
          'Incident Memory Command Center is an AI-powered incident response platform designed to help DevOps engineers, Site Reliability Engineers (SREs), and on-call production teams investigate and resolve recurring production issues more effectively. It integrates Hindsight as a persistent memory layer to recall historical incidents, root causes, previous resolutions, and lessons learned. By combining current incident evidence with historical operational knowledge, the platform helps engineers investigate recurring problems and make more informed troubleshooting decisions. Unlike a basic AI chatbot, the system is designed to preserve knowledge from previous incidents and make it available during future investigations.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'AI-powered production incident analysis.',
              'Historical incident retrieval using Hindsight.',
              'Evidence-based root-cause suggestions.',
              'Recommended investigation and troubleshooting steps.',
              'Resolve & Remember workflow for retaining incident resolutions.',
              'Persistent memory for historical operational knowledge.',
              'Memory Explorer for searching stored memories.',
              'Learning Center for discovering patterns and insights.',
              'Incident comparison for examining similar incidents.',
              'System health monitoring for backend, AI, and memory services.',
            ],
          },
          {
            id: 'how-it-works',
            label: 'How It Works',
            items: [
              '1. An engineer submits a production incident.',
              '2. The system retrieves relevant historical memories from Hindsight.',
              '3. The AI analyzes the incident alongside available evidence and historical context.',
              '4. The application presents likely root causes and recommended investigation steps.',
              '5. Once the incident is resolved, its resolution and lessons can be retained in persistent memory.',
              '6. Future incidents can retrieve this accumulated knowledge.',
            ],
          },
          {
            id: 'contribution',
            label: 'My Contribution',
            items: [
              'Developed the full-stack incident response application.',
              'Contributed to the React frontend and FastAPI backend.',
              'Integrated Groq LLM capabilities for structured incident analysis.',
              'Integrated Hindsight persistent memory operations, including RETAIN, RECALL, and REFLECT.',
              'Developed incident analysis and resolution workflows.',
              'Built the dashboard, Memory Explorer, and supporting application pages.',
              'Improved connectivity, response mapping, and application reliability.',
              'Worked on testing and validating the incident analysis and memory workflows.',
            ],
          },
          {
            id: 'impact',
            label: 'Project Impact',
            items: [
              'Demonstrates how persistent memory can improve AI-assisted incident response by connecting new production problems with previously accumulated operational experience.',
              'Helps engineers retrieve historical knowledge, investigate recurring issues, and preserve lessons for future incident resolution.',
            ],
          },
          {
            id: 'core-concept',
            label: 'Core Concept',
            items: [
              'Remember incidents. Learn from resolutions. Improve future responses.',
            ],
          },
        ],
        techStack: [
          'React.js',
          'Vite',
          'Tailwind CSS',
          'Python',
          'FastAPI',
          'REST APIs',
          'Groq LLM',
          'Hindsight',
          'Pydantic',
          'Git',
          'GitHub',
        ],
        buttons: [
          {
            id: 'github',
            label: 'GitHub Repository',
            href: 'https://github.com/Tanmaisutrave/incident-memory-command-center',
            variant: 'primary',
            icon: 'github',
          },
          {
            id: 'live',
            label: 'Live Demo',
            href: 'https://incident-memory-command-center.onrender.com/',
            variant: 'secondary',
            icon: 'external',
          },
        ],
      },
      {
        id: 'proj-docusense-ai',
        title: 'DocuSense AI',
        subtitle: 'Your Documents. Understood by AI.',
        type: 'Full Stack Development',
        extraBadges: ['AI & RAG Document Intelligence'],
        featured: true,
        featuredLabel: 'Featured Project',
        description:
          'DocuSense AI is an AI-powered document intelligence platform that transforms static PDF documents into searchable, conversational, and actionable knowledge. Users can upload documents, run semantic vector searches, ask natural-language questions, and receive contextual answers grounded with exact source page citations. The platform also generates Brief, Detailed, and Executive AI summaries, extracts structured insights and key topics, compares multiple documents side by side, and manages private chat history inside authenticated per-user workspaces.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'AI-powered conversational document Q&A grounded in uploaded PDFs.',
              'Semantic vector search using Gemini embeddings and per-user FAISS indexes.',
              'Contextual source citations linking answers back to exact document pages.',
              'Whole-document AI summaries in Brief, Detailed, and Executive formats.',
              'Automated extraction of document insights, key topics, named entities, and suggested questions.',
              'Multi-document comparison to analyze shared themes, differences, and evidence.',
              'Built-in PDF viewer, document library, collections, and persistent chat history.',
              'Secure Argon2 password hashing and JWT HttpOnly cookie authentication.',
              'Per-user workspace isolation across MongoDB Atlas and FAISS vector storage.',
            ],
          },
          {
            id: 'how-it-works',
            label: 'How It Works',
            items: [
              '1. A user uploads one or more PDF documents into their private workspace.',
              '2. PyPDF extracts page-level text and splits content into overlapping chunks.',
              '3. Gemini Embeddings vectorize each chunk into a per-user FAISS IndexIDMap2 store.',
              '4. When a question is asked, FAISS retrieves the most relevant passages.',
              '5. Google Gemini synthesizes a grounded answer with verifiable [Page N] citations.',
              '6. Users can also generate AI summaries, extract insights, or compare documents.',
            ],
          },
          {
            id: 'contribution',
            label: 'My Contribution',
            items: [
              'Designed and built the full-stack document intelligence application.',
              'Developed the React, Vite, and Tailwind CSS frontend pages, PDF viewer, and citation UI.',
              'Built the FastAPI REST API backend for auth, document management, and AI chat.',
              'Implemented the RAG pipeline with Google Gemini, LangChain, and FAISS vector retrieval.',
              'Developed whole-document summarization, insights extraction, and comparison services.',
              'Integrated MongoDB Atlas persistence with idempotent indexing and user isolation.',
              'Implemented JWT authentication, Argon2 hashing, rate limiting, and model failover.',
              'Added automated backend pytest suites and frontend unit tests for reliability.',
            ],
          },
          {
            id: 'impact',
            label: 'Project Impact',
            items: [
              'Transforms dense, static PDFs into an interactive workspace where answers, summaries, and insights remain traceable to source pages.',
              'Combines semantic vector retrieval, fault-tolerant LLM orchestration, and isolated user storage in a production-oriented full-stack architecture.',
            ],
          },
          {
            id: 'core-concept',
            label: 'Core Concept',
            items: [
              'Upload documents. Retrieve grounded evidence. Turn static PDFs into cited intelligence.',
            ],
          },
        ],
        techStack: [
          'React',
          'Vite',
          'Tailwind CSS',
          'Python',
          'FastAPI',
          'REST APIs',
          'Google Gemini',
          'LangChain',
          'RAG',
          'FAISS',
          'MongoDB Atlas',
          'JWT',
        ],
        buttons: [
          {
            id: 'github',
            label: 'GitHub Repository',
            href: 'https://github.com/Tanmaisutrave/DocuMind-AI',
            variant: 'primary',
            icon: 'github',
          },
          {
            id: 'live',
            label: 'Live Demo',
            href: '',
            variant: 'secondary',
            icon: 'external',
          },
        ],
      },
    ],
  },

  // ── Data Analytics ───────────────────────────────────────────────────────────
  {
    id: 'cat-3',
    category: 'Data Analytics',
    categoryDescription:
      'Transforming raw data into actionable insights through data cleaning, visualization, statistical analysis, dashboard development, and business intelligence.',
    items: [
      {
        id: 'proj-4',
        title: 'NYC Taxi Analysis',
        type: 'Data Analytics & Interactive Dashboard',
        featured: true,
        featuredLabel: 'Featured Analytics Project',
        description:
          'Analyzed real-world New York City taxi trip data to understand urban mobility, passenger behavior, travel demand, and fare patterns. The project focused on transforming raw transportation data into meaningful business insights through exploratory data analysis, visualization, and an interactive web dashboard. The analysis demonstrates how data can be used to understand city movement, optimize transportation services, and identify demand trends that influence operational decision-making.',
        sections: [
          {
            id: 'insights',
            label: 'Key Insights',
            items: [
              'Demand Analysis – Taxi demand is not evenly distributed throughout the day, with significant peaks during evening hours, especially around 6 PM.',
              'Weekend vs Weekday Analysis – Weekday taxi demand is considerably higher due to office commuters, while weekends show a more balanced distribution.',
              'Short vs Long Trip Analysis – Most taxi trips are short-distance journeys, indicating that taxis primarily serve urban transportation needs.',
              'Demand vs Fare Relationship – Periods of higher demand generally correspond to increased fare values, demonstrating demand-driven pricing behavior.',
            ],
          },
          {
            id: 'tools',
            label: 'Tools & Technologies',
            items: [
              'Python – core language for data processing and analysis.',
              'Pandas & NumPy – data manipulation and numerical computation.',
              'Matplotlib – data visualization and chart generation.',
              'Scikit-learn – statistical analysis and pattern recognition.',
              'HTML5, CSS3, JavaScript – interactive dashboard frontend.',
              'Kaggle Dataset – real-world NYC taxi trip data source.',
              'Vercel – dashboard deployment and hosting.',
            ],
          },
          {
            id: 'outcome',
            label: 'Project Outcome',
            items: [
              'Successfully transformed raw transportation data into meaningful visual insights through statistical analysis and interactive dashboard development.',
              'Improved understanding of urban transportation patterns and real-world data interpretation.',
              'Demonstrated end-to-end data analytics workflow from raw data to deployed interactive dashboard.',
            ],
          },
          {
            id: 'learning',
            label: 'Learning Outcomes',
            items: [
              'Performed exploratory data analysis on large real-world datasets.',
              'Applied data cleaning and preprocessing techniques.',
              'Identified meaningful travel patterns through visualization.',
              'Built an interactive analytics dashboard.',
              'Improved business insight generation from transportation datasets.',
              'Strengthened analytical thinking and data storytelling skills.',
            ],
          },
        ],
        techStack: [
          'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn',
          'HTML', 'CSS', 'JavaScript', 'Data Analysis', 'Dashboard', 'Visualization',
        ],
        buttons: [
          { id: 'dashboard',    label: 'View Dashboard',    href: 'https://nyc-taxi-anaylsis.vercel.app',                                       variant: 'primary',   icon: 'dashboard'    },
          { id: 'presentation', label: 'View Presentation', href: 'https://docs.google.com/presentation/d/1rQBhqPy8bOmYjVJkFq6NkXqRYCVlKkFr',  variant: 'outline',   icon: 'presentation' },
          { id: 'github',       label: 'GitHub',            href: 'https://github.com/Tanmaisutrave/nyc-taxi-behavior-analysis',                 variant: 'secondary', icon: 'github'       },
        ],
      },
      {
        id: 'proj-5',
        title: 'COVID-19 Analytics Dashboard & Data Storytelling Platform',
        type: 'Data Analytics | Interactive Dashboard | Data Storytelling',
        featured: true,
        featuredLabel: 'Featured Project',
        description:
          'Developed an end-to-end COVID-19 analytics platform that analyzes global pandemic trends from January 2020 to July 2020. The project combines an interactive analytics dashboard with a modern data storytelling website, transforming complex pandemic data into meaningful insights through visualizations, animations, and narrative-driven explanations. The platform demonstrates the complete data analytics workflow, including data exploration, visualization, dashboard development, storytelling, and responsive web deployment.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Developed a complete COVID-19 analytics platform combining dashboard development and interactive storytelling.',
              'Built an interactive Streamlit dashboard containing multiple analytical visualizations.',
              'Designed a responsive storytelling website using Next.js and React.',
              'Organized pandemic insights into an engaging narrative structure.',
              'Embedded animated visualizations explaining global spread and country rankings.',
              'Created responsive layouts optimized for desktop and mobile devices.',
              'Integrated project resources including dashboard, GitHub repository, and presentation links.',
              'Deployed the dashboard on Render and the storytelling website on Vercel.',
            ],
          },
          {
            id: 'analytics',
            label: 'Analytics Included',
            items: [
              'Global COVID-19 Spread Analysis.',
              'Growth Trend Analysis.',
              'Daily Cases Analysis.',
              'Country Comparison.',
              'Recovery Rate Analysis.',
              'Global Case Distribution.',
              'Interactive Visualizations.',
              'Animated Trend Exploration.',
            ],
          },
          {
            id: 'storytelling',
            label: 'Data Storytelling Highlights',
            items: [
              'Narrative-driven presentation of analytical findings.',
              'Interactive user experience.',
              'Animated explanations for complex data.',
              'Smooth scrolling storytelling interface.',
              'Modern responsive design.',
              'Easy-to-understand visualization flow.',
            ],
          },
          {
            id: 'learning',
            label: 'Learning Outcomes',
            items: [
              'Applied real-world data analytics techniques.',
              'Built interactive dashboards using Python and Streamlit.',
              'Improved skills in data visualization and storytelling.',
              'Learned how to communicate insights beyond traditional dashboards.',
              'Developed responsive frontend applications using Next.js and React.',
              'Strengthened end-to-end project development skills from analysis to deployment.',
            ],
          },
        ],
        techStack: [
          'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Streamlit',
          'Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Framer Motion',
          'Data Analytics', 'Data Storytelling', 'Dashboard Development',
        ],
        buttons: [
          { id: 'analytics',     label: 'Analytics Dashboard',   href: 'https://covid19-analytics-dashboard.onrender.com/', variant: 'primary',   icon: 'dashboard' },
          { id: 'storytelling',  label: 'Storytelling Website',  href: 'https://covid19-data-storytelling.vercel.app/',     variant: 'secondary', icon: 'globe'     },
          { id: 'github',        label: 'GitHub',                href: 'https://github.com/Tanmaisutrave/covid19-data-storytelling', variant: 'outline', icon: 'github' },
        ],
      },
      {
        id: 'proj-6',
        title: 'Zomato Sales Analysis Dashboard',
        type: 'Business Intelligence Dashboard | Power BI Analytics',
        featured: true,
        featuredLabel: 'Featured BI Project',
        description:
          'Developed an interactive Business Intelligence dashboard using Microsoft Power BI to transform raw restaurant and order data into meaningful business insights. The dashboard enables users to analyze sales performance, customer ordering behavior, restaurant ratings, cuisine trends, and operational metrics through interactive visualizations and dynamic reports. The project demonstrates the complete BI workflow, including data cleaning, transformation, data modeling, DAX calculations, KPI development, dashboard design, and business storytelling.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Built a professional multi-page Power BI dashboard.',
              'Designed an Executive Business Overview for high-level performance monitoring.',
              'Created Sales and Revenue Analysis with KPI tracking.',
              'Developed Restaurant Performance Analysis dashboards.',
              'Visualized Restaurant Rating Insights.',
              'Analyzed Top Cities and Cuisine Trends.',
              'Built Order Trend Analysis for customer ordering behavior.',
              'Implemented Dynamic KPI Cards.',
              'Added Interactive Filters and Slicers.',
              'Used DAX Measures for advanced business calculations.',
              'Performed Power Query transformations for data preparation.',
            ],
          },
          {
            id: 'modules',
            label: 'Dashboard Modules',
            items: [
              'Executive Dashboard – Business performance overview, KPI summary, top-performing cities, popular cuisines, and revenue insights.',
              'Restaurant Analysis Dashboard – Restaurant ratings, cuisine popularity, pricing trends, restaurant performance, and vegetarian vs non-vegetarian analysis.',
              'Order Analysis Dashboard – Monthly sales trends, yearly order analysis, average order value, day-wise ordering behavior, and interactive filtering.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'Business Intelligence.',
              'Data Analytics.',
              'Dashboard Development.',
              'Data Cleaning & Transformation.',
              'Data Modeling.',
              'KPI Development.',
              'Interactive Reporting.',
              'Business Storytelling.',
              'Analytical Thinking.',
            ],
          },
        ],
        techStack: [
          'Power BI', 'Power Query', 'DAX', 'Business Intelligence',
          'Data Modeling', 'Data Cleaning', 'Dashboard Design',
          'KPI Development', 'Interactive Reporting', 'Data Visualization',
        ],
        buttons: [
          { id: 'github',    label: 'GitHub',              href: 'https://github.com/Tanmaisutrave/Zomato-Sales-Analysis-Dashboard', variant: 'primary',   icon: 'github'    },
          { id: 'live',      label: 'Live Dashboard',      href: '',                                                                  variant: 'secondary', icon: 'dashboard' },
        ],
      },
    ],
  },

  // ── Artificial Intelligence & Machine Learning ───────────────────────────────
  {
    id: 'cat-4',
    category: 'Artificial Intelligence & Machine Learning',
    categoryDescription:
      'Developing intelligent systems that combine Artificial Intelligence, Machine Learning, Data Analytics, and Explainable AI to solve real-world business problems through scalable and data-driven solutions.',
    items: [
      {
        id: 'proj-codechange-intelligence',
        title: 'CodeChange Intelligence',
        subtitle: 'Predict Software Bugs Before Deployment',
        type: 'Machine Learning-Based Software Defect Prediction & Repository Intelligence',
        extraBadges: ['Explainable AI', 'Full Stack ML'],
        featured: true,
        featuredLabel: '🏆 Flagship AI Project',
        description:
          'CodeChange Intelligence is an intelligent machine learning-based software analysis platform designed to identify potentially bug-prone code changes before deployment. The platform analyzes GitHub repositories, examines historical software commit information, and uses software metrics with a Random Forest classification algorithm (baseline_v1_68) to estimate commit-level risk. Beyond commit-risk prediction, it provides repository management, heuristic file-level risk investigation, interactive dependency visualization, model intelligence, and historical audit tracking. SHAP-based explanations help users understand features contributing to predictions, while Tree-sitter and language-specific parsers support source-code analysis and dependency extraction to help developers prioritize code reviews and testing decisions.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'GitHub Repository Integration – Direct HTTPS repository onboarding and validation without requiring GitHub OAuth.',
              'Automated Repository Cloning and Indexing – Background cloning, commit extraction, and indexing job tracking with re-index support.',
              'Machine Learning-Based Commit Risk Prediction – Commit-level risk estimation powered by the baseline_v1_68 Random Forest pipeline.',
              'Low, Medium and High Risk Classification – Decision-threshold risk tiers (threshold 0.70) for prioritizing code reviews.',
              'File Risk Explorer – Separate heuristic static and historical file-risk indicators (churn, complexity, coupling, ownership), distinct from commit-level ML predictions.',
              'Interactive Dependency Graph – Visualizes internal file-to-file, external package, and unresolved dependency relationships.',
              'SHAP-Based Prediction Explanations – Global TreeSHAP feature rankings and commit-specific positive/negative attributions.',
              'Model Intelligence and Evaluation Metrics – ROC-AUC, PR-AUC, precision, recall, F1, confusion matrix, and dataset split transparency.',
              'Historical Analysis and Audit Tracking – Immutable prediction history backed by append-only JSONL and SQLite.',
              'Multi-Language Source Code Parsing – Structural AST metric extraction across Python, JavaScript, TypeScript, Java, and Go.',
            ],
          },
          {
            id: 'ml-architecture',
            label: 'Machine Learning Architecture',
            items: [
              'Supervised Machine Learning – Random Forest Classifier trained on historical commit change metrics and Refined SZZ proxy labels.',
              'Production Model Configuration – Model Name: baseline_v1_68 | Algorithm: Random Forest Classifier | Base Features: 68 | Decision Threshold: 0.70.',
              'Calibration & Prediction Scope – Probability Calibration: Disabled (uncalibrated tree-vote probabilities) | Prediction Level: Commit-Level.',
              'Ensemble Learning & Decision Trees – Aggregates decision tree votes across commit, developer, entropy, temporal, and AST features.',
              'Feature Engineering & Software Change Metrics – Computes 68 base features capturing code churn, file history, developer experience, and complexity.',
              'Data Preprocessing & Historical Commit Data – Chronological train, validation, and test splits with schema validation.',
              'Model Evaluation & Decision Threshold Classification – Evaluated with ROC-AUC, PR-AUC, and confusion matrix metrics at the 0.70 threshold.',
            ],
          },
          {
            id: 'repo-intelligence',
            label: 'Repository Intelligence',
            items: [
              'GitHub Repository Connection – Onboards public GitHub HTTPS repositories directly through the workspace and REST API.',
              'Repository Cloning and Indexing – Clones repositories and persists indexed commit and structural metadata with status polling.',
              'Commit History Analysis – Extracts commit diffs, parent comparisons, and change metrics from Git history.',
              'Source-Code File Analysis – Analyzes pre-commit file blobs for structural complexity and heuristic file-risk indicators.',
              'Multi-Language Parsing – Confirmed parsers for Python (AST), JavaScript & TypeScript (Node/Rolldown OXC with Tree-sitter fallback), Java (Tree-sitter), and Go (Tree-sitter).',
              'Dependency Extraction – Extracts imports and builds persisted file-level dependency graphs.',
              'Repository Re-Indexing and Refresh Handling – Re-indexes repositories and refreshes persisted graphs when HEAD commits advance.',
            ],
          },
          {
            id: 'model-intelligence',
            label: 'Model Intelligence',
            items: [
              'Random Forest Model Architecture – Displays model configuration, metadata, and tree-ensemble behavior for baseline_v1_68.',
              'Model and Dataset Information – Shows chronological FastAPI corpus split counts and class imbalance transparency.',
              'Feature Importance & SHAP Explainability – Pairs Global TreeSHAP feature importance with commit-level attribution breakdowns.',
              'Evaluation Metrics – Presents ROC-AUC, PR-AUC, precision, recall, F1-score, and confusion matrix counts in accessible explanations.',
              'Model Limitations and Transparency – Documents uncalibrated probabilities, 180-day Refined SZZ assumptions, and commit-level prediction boundaries.',
              'Production and Experimental Model Separation – Keeps experimental multi-language models isolated with auto-promotion disabled.',
            ],
          },
          {
            id: 'dependency-graph',
            label: 'Dependency Graph',
            items: [
              'Source-Code Dependency Extraction – Extracts import and module relationships across repository source files.',
              'Tree-sitter-Based Parsing – Uses Tree-sitter and language-specific parsers to analyze import statements.',
              'Internal and External Dependencies – Distinguishes internal repository files, external packages, and unresolved targets.',
              'File-to-File Relationships – Tracks incoming and outgoing coupling metrics across modules.',
              'Graph Nodes and Edges – Supports bounded interactive graph exploration with visibility filters.',
              'Dependency Visualization & Circular Dependency Identification – Interactive dependency graph with circular dependency detection where supported.',
            ],
          },
          {
            id: 'project-impact',
            label: 'Project Impact',
            items: [
              'Helps developers prioritize code reviews on potentially risky commits.',
              'Supports proactive software defect investigation before deployment.',
              'Makes machine learning risk predictions easier to understand via SHAP explanations.',
              'Helps teams visualize source-code coupling and module dependencies.',
              'Provides a centralized environment for repository onboarding, risk investigation, and audit tracking.',
              'Supports more informed code review and testing decisions without claiming guaranteed defect elimination.',
            ],
          },
          {
            id: 'contributions',
            label: 'My Contributions',
            items: [
              'Designed and developed the full-stack CodeChange Intelligence application.',
              'Implemented the machine learning-based commit-risk prediction pipeline.',
              'Integrated GitHub repository onboarding, cloning, indexing, and commit analysis.',
              'Developed backend REST APIs using FastAPI with optional API-key protection and rate limiting.',
              'Developed the interactive frontend using React and TypeScript.',
              'Integrated SHAP-based model explainability and model intelligence dashboards.',
              'Implemented multi-language source-code parsing and dependency graph extraction.',
              'Developed repository analysis, file-risk investigation, and historical audit tracking modules.',
              'Configured automated testing (pytest, oxlint, Vitest) and GitHub Actions CI/CD workflows.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'Python, FastAPI, REST API Development, Automated Testing.',
              'Machine Learning, Artificial Intelligence, Random Forest, Scikit-learn.',
              'SHAP, Explainable AI, Feature Engineering, Data Analysis.',
              'React, TypeScript, JavaScript, Tree-sitter.',
              'Pandas, NumPy, Software Engineering, Git, GitHub.',
            ],
          },
        ],
        techStack: [
          'Python',
          'Machine Learning',
          'Artificial Intelligence',
          'Random Forest',
          'Scikit-learn',
          'SHAP',
          'Explainable AI',
          'FastAPI',
          'React',
          'TypeScript',
          'JavaScript',
          'Tree-sitter',
          'Pandas',
          'NumPy',
          'GitHub',
          'Software Engineering',
        ],
        buttons: [
          {
            id: 'github',
            label: 'GitHub',
            href: 'https://github.com/Tanmaisutrave/codechange-intelligence',
            variant: 'primary',
            icon: 'github',
          },
          {
            id: 'live',
            label: 'Live Demo',
            href: '',
            variant: 'secondary',
            icon: 'external',
          },
        ],
      },
      {
        id: 'proj-7',
        title: 'AI Candidate Discovery & Ranking System',
        subtitle: 'India.Runs Data & AI Challenge 2026',
        type: 'Artificial Intelligence | Machine Learning | Explainable AI | Data Analytics',
        featured: true,
        featuredLabel: '🏆 Flagship AI Project',
        description:
          'Developed an end-to-end AI-powered Candidate Discovery & Ranking System as part of the India.Runs Data & AI Challenge 2026. The system intelligently analyzes and ranks more than 100,000 candidate profiles using multiple hiring signals instead of relying solely on traditional keyword matching. The solution combines AI skill matching, professional experience, career history, recruiter engagement, GitHub activity, behavioral intelligence, and Explainable AI (XAI) to identify the Top 100 most relevant AI and Machine Learning candidates. A complete interactive Streamlit dashboard was also developed to visualize rankings, candidate insights, analytics, and transparent selection reasoning.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Built a Hybrid AI Candidate Ranking Engine.',
              'Implemented Explainable AI (XAI) with transparent ranking justifications.',
              'Developed a multi-signal candidate evaluation system.',
              'Built an interactive Streamlit analytics dashboard.',
              'Created a Candidate Explorer for detailed profile insights.',
              'Generated Top 100 ranked candidate reports.',
              'Developed ranking analytics and score distribution visualizations.',
              'Built a complete automated candidate ranking pipeline.',
            ],
          },
          {
            id: 'signals',
            label: 'Ranking Signals',
            items: [
              'AI & Machine Learning Skills.',
              'Professional Experience.',
              'Career History.',
              'Current Job Title Relevance.',
              'Recruiter Response Rate.',
              'Interview Completion Rate.',
              'GitHub Activity.',
              'Product Company Experience.',
              'Profile Completeness.',
              'Skill Assessment Scores.',
              'Open to Work Status.',
              'Notice Period.',
            ],
          },
          {
            id: 'dashboard',
            label: 'Dashboard Highlights',
            items: [
              'Candidate Explorer.',
              'Explainable AI Insights.',
              'Ranking Analytics.',
              'Candidate Score Distribution.',
              'Top Candidate Rankings.',
              'Rank vs Score Analysis.',
              'CSV Export for Submission.',
            ],
          },
          {
            id: 'impact',
            label: 'Project Impact',
            items: [
              'Processed more than 100,000 candidate profiles.',
              'Ranked the Top 100 AI/ML candidates.',
              'Generated transparent AI-based ranking explanations.',
              'Eliminated dependence on simple keyword matching.',
              'Designed a scalable AI-powered hiring workflow.',
            ],
          },
          {
            id: 'contributions',
            label: 'My Contributions',
            items: [
              'Independently designed and developed the complete solution.',
              'Problem Analysis & Data Processing Pipeline.',
              'Feature Engineering.',
              'AI Ranking Algorithm & Multi-Signal Scoring Engine.',
              'Explainable AI Reasoning.',
              'Streamlit Dashboard Development.',
              'Analytics & Visualization.',
              'Documentation & GitHub Repository Management.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'Artificial Intelligence & Machine Learning.',
              'Explainable AI (XAI).',
              'Python, Pandas, NumPy.',
              'Data Analytics & Feature Engineering.',
              'Candidate Ranking Systems.',
              'Streamlit & Plotly.',
              'Problem Solving & Dashboard Development.',
            ],
          },
        ],
        techStack: [
          'Python', 'Machine Learning', 'Artificial Intelligence', 'Explainable AI',
          'Pandas', 'NumPy', 'Sentence Transformers', 'Streamlit', 'Plotly',
          'Feature Engineering', 'Data Analytics', 'GitHub',
        ],
        buttons: [
          { id: 'live',   label: 'Live Demo', href: 'https://indiaruns-ai-challenge-zfhv3zgvlcxqhfwxog3pzb.streamlit.app/', variant: 'primary',   icon: 'external' },
          { id: 'github', label: 'GitHub',    href: 'https://github.com/Tanmaisutrave/IndiaRuns-AI-Challenge',               variant: 'secondary', icon: 'github'   },
        ],
      },
    ],
  },

  // ── Data Engineering & Open Data ─────────────────────────────────────────────
  {
    id: 'cat-5',
    category: 'Data Engineering & Open Data',
    categoryDescription:
      'Building reliable data pipelines by collecting, processing, cleaning, validating, and publishing real-world datasets using APIs, automation, and modern data engineering practices.',
    items: [
      {
        id: 'proj-8',
        title: 'US Healthcare Providers Dataset 2026',
        type: 'Data Engineering | API Integration | Open Data Publishing',
        featured: true,
        featuredLabel: 'Featured Data Engineering Project',
        description:
          'Developed and published the US Healthcare Providers Dataset 2026 by collecting and processing real-world healthcare provider information from the CMS National Plan and Provider Enumeration System (NPPES) Registry API v2.1. The project demonstrates a complete data engineering workflow, including REST API integration, JSON parsing, data cleaning, preprocessing, validation, and documentation. The resulting structured dataset contains over 25,000 healthcare provider records across multiple U.S. cities and is suitable for healthcare analytics, business intelligence, SQL practice, machine learning, and academic research.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Collected real-world healthcare provider data from the official CMS NPI Registry API.',
              'Retrieved and processed thousands of records through REST API requests.',
              'Converted nested JSON responses into a structured CSV dataset using Pandas.',
              'Cleaned, standardized, validated, and deduplicated the data.',
              'Created a comprehensive Data Dictionary for improved dataset usability.',
              'Documented the complete data collection and preprocessing workflow in Jupyter Notebook.',
              'Published the dataset on Kaggle and maintained version control on GitHub.',
            ],
          },
          {
            id: 'dataset',
            label: 'Dataset Information',
            items: [
              'Records – 25,965+ Healthcare Providers.',
              'Features – 15 Structured Columns.',
              'Source – CMS NPI Registry API v2.1.',
              'Format – CSV.',
              'Coverage – Multiple major cities across the United States.',
            ],
          },
          {
            id: 'highlights',
            label: 'Project Highlights',
            items: [
              'Built a production-quality healthcare dataset using an official government API.',
              'Processed and structured over 25,000 healthcare provider records.',
              'Delivered a clean, analysis-ready dataset with documentation and metadata.',
              'Published the dataset on Kaggle for public access and GitHub for version control.',
              'Designed the dataset for analytics, business intelligence, machine learning, and educational research.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'API Integration & REST API Development.',
              'Data Engineering & Data Collection.',
              'Data Cleaning & Preprocessing.',
              'JSON Parsing.',
              'Dataset Documentation.',
              'Exploratory Data Analysis.',
              'Open Data Publishing.',
              'Git Version Control.',
            ],
          },
        ],
        techStack: [
          'Python', 'Pandas', 'REST API', 'Requests', 'JSON',
          'Jupyter Notebook', 'Data Engineering', 'Data Cleaning',
          'Open Data', 'Kaggle', 'GitHub',
        ],
        buttons: [
          { id: 'kaggle', label: 'View Kaggle Dataset', href: 'https://www.kaggle.com/datasets/tanmaysutrave/us-healthcare-providers-dataset-2026', variant: 'primary',   icon: 'kaggle' },
          { id: 'github', label: 'GitHub',              href: 'https://github.com/Tanmaisutrave/US-Healthcare-Providers-Dataset-2026',              variant: 'secondary', icon: 'github' },
        ],
      },
      {
        id: 'proj-9',
        title: 'Bhagavad Gita Complete Dataset (700 Verses)',
        type: 'Data Engineering | Web Scraping | Open Dataset',
        featured: true,
        featuredLabel: 'Featured Open Data Project',
        description:
          'Developed and published the Bhagavad Gita Complete Dataset (700 Verses), a comprehensive structured dataset created by collecting and processing publicly available verse-level information through a custom Python web scraping pipeline. The project demonstrates an end-to-end data engineering workflow, including web scraping, HTML parsing, structured data extraction, preprocessing, validation, exploratory data analysis, and open dataset publishing. The final dataset covers all 18 chapters and 700 verses of the Bhagavad Gita, including Sanskrit text, transliteration, English translation, word meanings, commentary, speaker information, and verse metadata. The dataset is available in both CSV and JSON formats and has been published on Kaggle for educational, research, NLP, and AI applications.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Scraped and processed all 700 verses across 18 chapters.',
              'Extracted Sanskrit text, transliteration, English translation, word meanings, commentary, speaker information, and verse metadata.',
              'Performed data cleaning, preprocessing, and validation using Pandas.',
              'Exported the dataset in both CSV and JSON formats.',
              'Conducted Exploratory Data Analysis (EDA) with meaningful visualizations.',
              'Published the cleaned dataset on Kaggle for public access.',
              'Documented the complete workflow with a professional GitHub repository.',
            ],
          },
          {
            id: 'dataset',
            label: 'Dataset Information',
            items: [
              'Dataset – Bhagavad Gita Complete Dataset.',
              'Verses – 700 across all 18 Chapters.',
              'Formats – CSV and JSON.',
              'Domain – Religious Text, Natural Language Processing, Educational Research.',
              'Coverage – Complete Bhagavad Gita.',
            ],
          },
          {
            id: 'highlights',
            label: 'Project Highlights',
            items: [
              'Built a complete structured dataset from publicly available web content.',
              'Processed all 700 verses with rich metadata.',
              'Created structured CSV and JSON datasets.',
              'Implemented a complete web scraping and validation pipeline.',
              'Performed exploratory data analysis with multiple visualizations.',
              'Published the dataset on Kaggle with full documentation.',
              'Maintained a well-documented GitHub repository for reproducibility.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'Web Scraping & HTML Parsing.',
              'Data Engineering & Data Collection.',
              'Data Cleaning, Preprocessing & Validation.',
              'Exploratory Data Analysis (EDA) & Data Visualization.',
              'Open Dataset Publishing.',
              'Git Version Control.',
            ],
          },
        ],
        techStack: [
          'Python', 'BeautifulSoup', 'Requests', 'Pandas', 'Matplotlib',
          'Jupyter Notebook', 'Web Scraping', 'Data Engineering',
          'EDA', 'Open Data', 'GitHub', 'Kaggle',
        ],
        buttons: [
          { id: 'kaggle', label: 'View Kaggle Dataset', href: 'https://www.kaggle.com/datasets/tanmaysutrave/bhagavad-gita-complete-dataset-700-verses', variant: 'primary',   icon: 'kaggle' },
          { id: 'github', label: 'GitHub',              href: 'https://github.com/Tanmaisutrave/BhagavadGita-Dataset',                                    variant: 'secondary', icon: 'github' },
        ],
      },
    ],
  },

  // ── UI/UX Design ─────────────────────────────────────────────────────────────
  {
    id: 'cat-2',
    category: 'UI/UX Design',
    categoryDescription:
      'Designing intuitive, user-centered, and visually engaging digital experiences through research, wireframing, prototyping, and modern interface design.',
    items: [
      {
        id: 'proj-3',
        title: 'Life Goals Visualization App',
        type: 'UI/UX Design Case Study',
        featured: true,
        featuredLabel: 'Featured Design Project',   // custom label for design projects
        description:
          'Designed a modern UI/UX solution that helps users visualize, organize, and track their personal life goals across multiple domains through an intuitive and engaging interface. The application focuses on improving motivation and productivity by combining goal tracking, progress visualization, and personalized insights into a clean and user-friendly digital experience. The complete design process was carried out in Figma, starting from user flow planning and wireframing to high-fidelity interface design and interactive prototyping.',
        sections: [
          {
            id: 'key-features',
            label: 'Key Features',
            items: [
              'Personalized Goal Tracking across multiple life domains.',
              'Fitness Dashboard with Progress Analytics.',
              'Career Growth Monitoring.',
              'Travel Planning and Progress Tracking.',
              'Personal Growth Insights.',
              'Interactive Analytics Dashboard.',
              'User Profile with Achievements.',
              'Progress Tracking System.',
            ],
          },
          {
            id: 'design-focus',
            label: 'Design Focus',
            items: [
              'Clean and minimal interface.',
              'Consistent visual design system.',
              'User-centered experience.',
              'Easy navigation.',
              'Accessibility-first approach.',
              'Data visualization for motivation.',
              'Responsive mobile-first interface.',
            ],
          },
          {
            id: 'design-process',
            label: 'Design Process',
            items: [
              'User Flow Planning.',
              'Information Architecture.',
              'Wireframing.',
              'High-Fidelity UI Design.',
              'Interactive Prototyping.',
              'Design System Creation.',
            ],
          },
          {
            id: 'skills',
            label: 'Skills Demonstrated',
            items: [
              'User Experience Design.',
              'User Interface Design.',
              'Wireframing.',
              'Prototyping.',
              'Visual Design.',
              'Information Architecture.',
              'Design Thinking.',
              'Interaction Design.',
            ],
          },
        ],
        techStack: [
          'Figma', 'UI Design', 'UX Design', 'Wireframing',
          'Prototyping', 'Design System', 'User Research', 'Interactive Design',
        ],
        buttons: [
          {
            id: 'prototype',
            label: 'View Figma Prototype',
            href: 'https://www.figma.com/proto/UvTfD8l6ZAwIEfCCQ8QIKE/Life-Goals-Visualization-App?node-id=22-33&p=f&viewport=231%2C207%2C0.1&t=853DAAukCsXvQu8n-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=22%3A33&page-id=22%3A32',
            variant: 'primary',
            icon: 'figma',
          },
          // No GitHub button – design-only project
        ],
      },
    ],
  },
];

export default projects;
