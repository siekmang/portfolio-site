/**
 * ============================================
 * PAGE CONTENT DATA
 * ============================================
 * All structured content for pages lives here.
 * Edit these arrays/objects to customize the template content.
 *
 * Replace placeholder images in src/assets/ with your own.
 */

export const site = {
  url: 'https://siekmang.dev',
  meta: {
    title: "Greg Siekman | Learning Technology Developer",
    description:
      "Learning technology professional specializing in software development, platform integrations, and internal tooling.",
  },
  hero: {
    name: 'Greg Siekman',
    role: "Learning Technology Developer",
    tagline:
      "Understanding learning systems and finding better ways to make them work.",
    contact:
      "Looking for Individual Contributor roles in Learning Technology, Higher Education, or related fields.",
    avatarSrc: '/avatar.webp',
    avatarAlt: 'Greg Siekman',
  },
  about: {
    paragraphs: [
      `I help the learning design team at Unity Environmental University evaluate, adopt, and run the platforms behind its online courses, including Canvas, Kaltura, Accredible, and ArcGIS. Along the way, I inherited a browser extension that automated tasks in Canvas, and building on it showed me how much software can change the way people work with complex systems. I now combine that support and administration background with development, building tools and integrations that make course development and maintenance easier.`,
      "I believe technology should be centered on user value, a principle many tech companies have moved away from. It should make complicated work easier to understand and easier to do, not add complexity, and the best way to get there is to work closely with the people who use it.",
      {
        heading: 'Areas of Practice',
        techItems: [
          "Learning Technology Support",
          "Canvas LMS Administration",
          "Course Development Tooling",
          "LTI & Vendor Evaluation",
          "Digital Credentialing",
          "Process Design & Documentation",
        ]
      },
      {
        heading: "Technical Toolkit",
        techItems: [
          "TypeScript",
          "React",
          "JavaScript",
          "Python",
          "C#",
          "Go",
          "Canvas LMS",
          "LTI",
          "REST APIs",
          "Salesforce",
          "GitHub Actions",
          "CI/CD",
          "Postman",
          "Cloudflare R2",
          "AWS S3 API",
        ],
      },
    ],
  },
  experiences: [
    {
      period: '2025',
      title: 'Solution Developer',
      company: 'Unity Environmental University',
      summary:
        "Own an internal browser extension and suite of automation tools used by 20+ learning designers, focusing on eliminating manual friction in course development and maintenance.",
      highlights: [
        "Own an internal TypeScript/React browser extension built on the Canvas API and used by 20+ learning designers, adding validation features that flag course errors and offer one-click fixes.",
        "Cut the extension package size 72.5% (40 MB to 11 MB) by removing unused files, consolidating shared dependencies, and adding an assertion shim.",
        "Built a GitHub Actions CI/CD pipeline that tests, builds, signs Chrome and Firefox releases, and publishes to Cloudflare R2 via the S3 API, replacing a 15-minute manual process; set up Group Policy distribution with IT for 20+ users.",
        "Designed Academic Integrity automation around a single source-of-truth course, so shared content is updated once and propagated across 90+ undergraduate master courses.",
        "Created a Google Data Studio dashboard that lets Learning Designers and Deans filter 2,500+ submitted issues by course and type to spot recurring problems.",
        "Wrote a Python utility that packages student syllabi from Canvas into a ZIP, streamlining syllabus requests for the Registrar's Office.",
      ],
      tech: ['TypeScript', 'React', 'Python', 'Node', 'Zustand'],
    },
    {
      period: '2023',
      title: 'Learning Technology Support Specialist',
      company: 'Unity Environmental University',
      summary:
        "As inaugural LTSS, set processes for ticket handling, video production, LTI tool audits, and Canvas maintenance.",
      highlights: [
        "Established support processes for the newly created LTSS function, later adopted across the six-person team, and resolved 5–20 instructor-submitted course issues per week.",
        "Led evaluation of third-party learning technologies, contributing to the university's adoption of Kaltura and Accredible.",
        "Standardized 154 unique digital badges in Accredible and deployed 6,500+ credentials to students.",
        "Configured 40+ ArcGIS student accounts each term as the university's primary owner of ArcGIS in the learning technology environment.",
        "Instituted video-production workflows for course media, later spun out of LTSS into its own functional unit.",
        "Worked directly with instructors, learning designers, deans, students, vendors, and other teams to understand problems and build workable solutions.",
      ],
      tech: ['Canvas LMS', 'Salesforce', 'LTI', 'HTML/CSS'],
    },
    {
      period: '2022',
      title: 'Technology Integrator/IT Support Specialist',
      company: 'MSAD #58',
      summary:
        'Provided hands-on technical support and infrastructure maintenance for a K-12 school district, ensuring reliable hardware and software environments for faculty and students.',
      highlights: [
        "Provided Tier 1 and Tier 2 technical support across four schools, troubleshooting hardware, software, and technology issues to keep daily operations reliable.",
        "Collaborated with educators to evaluate, implement, and integrate technology tools into classroom instruction.",
        "Supported infrastructure projects including network cabling, wireless access point deployment, and security camera installation.",
      ],
      tech: ['Ticketing', 'Jamf', 'macOS', 'Clever'],
    },
  ],
  blogArchivePage: {
    title: 'Blog',
    description: `A collection of thoughts about work I've done.`,
    intro: 'Thoughts about automation, web extensions, tech solutions and more.',
  },
  contact: {
    email: 'dev@siekmang.com',
    github: 'https://github.com/siekmang',
    linkedin: 'https://www.linkedin.com/in/siekmang',
  },
} as const;
