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
    title: 'Greg Siekman | Techincal Systems Analyst',
    description:
      'Systems minded technical generalist with experience tackling abstract problems.',
  },
  hero: {
    name: 'Greg Siekman',
    role: 'Technical Systems Analyst',
    tagline: 'Understanding complex systems and finding better ways to make them work.',
    contact: 'Open to opportunities in audio/music, clean energy, EVs, and beyond.',
    avatarSrc: '/avatar.webp',
    avatarAlt: 'Greg Siekman',
  },
  about: {
    paragraphs: [
			`I started my development career inheriting a web extension that automated tasks in Canvas LMS. Working on it gave me a much deeper understanding of how software can change the way people interact with complex systems and workflows. I carry that perspective into my work today. Whether I'm investigating a system failure, improving a technical workflow, or building a tool to address a recurring problem, I'm interested in finding the underlying problem and making the system work better.`,
      'I fundamentally believe technology should be centered on user value— a model that, by-and-large, tech companies have turned away from. Technology should make complicated work easier to understand and easier to do, not create more complexity',
      {
        heading: 'Areas of Practice',
        techItems: [
          'Systems Analysis',
          'Root-Cause Troubleshooting',
          'API Integrations',
          'Data Workflows',
          'Process Design',
          'Technical Documentation'
        ]
			},
			{
				heading: 'Tools',
				techItems: [
					'TypeScript',
					'Python',
					'C#',
					"Go",
					'SQL',
					'Docker',
					'REST APIs',
          'Shell'
        ]
      },
    ],
  },
  experiences: [
    {
      period: '2025',
      title: 'Solution Developer',
      company: 'Unity Environmental University',
      summary:
        'Expanded on an internal browser extension and suite of automation tools used to manage 130+ courses, focusing on eliminating manual friction for educators and staff.',
      highlights: [
      	'Develop API-driven integrations and data validation tooling in TypeScript, using ETL workflows to identify and prevent configuration and content errors across interconnected platform environments.',
      	'Design and maintain the internal tools ecosystem and automated data validation pipelines stabilizing 130+ production environments, preventing recurring systemic configuration errors.',
      	'Analyze complex system telemetry using Dockerized MySQL and log monitoring workflows, converting raw operational metrics into actionable infrastructure and platform improvements.',
				'Maintain CI/CD deployment pipelines using GitHub Actions and Cloudflare R2 to distribute and update internal platform tooling across managed user environments.',
				'Author standardized technical specifications and internal utility libraries to formalize institutional knowledge and drive operational consistency across technical teams.',
      ],
      tech: ['TypeScript', 'React', 'Python', 'Node', 'Zustand'],
    },
    {
      period: '2023',
      title: 'Learning Technology Support Specialist',
      company: 'Unity Environmental University',
      summary:
        'As inaugural LTSS, set procudes for ticket handling, video production, LTI tool audits, and Canvas maintenance.',
      highlights: [
				'Served as the primary escalation point for Tier-3 platform failures, performing root-cause analysis across infrastructure layers to build repeatable diagnostic and operational frameworks.',
				'Conducted continuous data integrity audits across platform integrations, identifying systemic vulnerabilities and establishing long-term platform stability.',
				'Synthesized operational friction points, user trends, and system audit findings into strategic roadmaps, aligning software vendor investments with core technical requirements.',
				'Formalized institutional knowledge by authoring comprehensive operational documentation, enabling support team to resolve complex technical issues independently.',
				'Partnered cross-functionally with Product, Development, and Infrastructure teams to streamline internal support processes and mitigate operational risks.'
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
        'Executed large-scale summer device rollout and fleet maintenance across four campuses, maintaining operational standards through complex logistical challenges',
        'Resolved Tier 1 support tickets, covering end-user identity management, software troubleshooting, and classroom A/V issues',
				'Implemented physical network infrastructure upgrades, including the installation and cabling of security cameras and wireless access points across the district',
        'Evaluated emerging educational technology tools to ensure alignment with K-12 curriculum and district-wide security standards'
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
