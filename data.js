/**
 * Portfolio Configuration Data
 * Edit the fields below to personalize your Basic Info, Skills, and Certificates.
 * To add local certificate images, place them in an `assets/` folder and set `image: "assets/your-cert.png"`.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ashutosh Balyan",
    initials: "AB",
    role: "Software Engineer",
    tagline: "Crafting resilient interfaces, scalable backends, and AI-powered solutions.",
    location: "Ghaziabad, India",
    availability: "Open to Opportunities",
    email: "ashubalyan185@gmail.com",
    bio: [
      "I am a passionate developer focused on building clean, accessible, and high-performance web applications. I enjoy bridging thoughtful UI design with reliable engineering.",
      "Outside of day-to-day coding, I continuously upskill through industry-recognized certifications in artificial intelligence, data science, and prompt engineering."
    ],
    highlights: [
      { label: "Age", value: "19" },
      { label: "Location", value: "Ghaziabad, India" },
      { label: "Focus", value: "Full-Stack & AI" },
      { label: "Experience", value: "3+ Years" },
      { label: "Languages", value: "English, Hindi" }
    ],
    socials: [
      { label: "GitHub", url: "http://github.com/AshutoshBalyan", icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/ashutosh-balyan", icon: "linkedin" },
      { label: "Email", url: "mailto:ashubalyan185@gmail.com", icon: "mail" },
      { label: "Resume", url: "#", icon: "file" }
    ]
  },

  skills: [
    {
      category: "Frontend",
      description: "Responsive interfaces, design systems, and fluid motion.",
      items: [
        { name: "HTML5 & Semantic Markup", level: 95, tag: "Expert" },
        { name: "CSS3 / Glassmorphism / Tailwind", level: 92, tag: "Expert" },
        { name: "JavaScript (ES2024+)", level: 90, tag: "Advanced" },
        { name: "React & Next.js", level: 88, tag: "Advanced" },
        { name: "TypeScript", level: 84, tag: "Advanced" }
      ]
    },
    {
      category: "Backend & Data",
      description: "APIs, relational databases, and service orchestration.",
      items: [
        { name: "Node.js & Express", level: 86, tag: "Advanced" },
        { name: "Python & FastAPI", level: 82, tag: "Advanced" },
        { name: "PostgreSQL & SQL", level: 80, tag: "Proficient" },
        { name: "REST & GraphQL APIs", level: 85, tag: "Advanced" }
      ]
    }
  ],

  certificates: [
    {
      id: "cert-1",
      title: "Artificial Intelligence Beginners Guide",
      issuer: "Simplilearn SkillUP",
      category: "AI",
      date: "Dec 2026",
      credentialId: "11111773",
      verifyUrl: "assets/certificates/ai%20beginner%20certificate.pdf",
      summary: "Completed the Artificial Intelligence Beginners Guide online course on Simplilearn SkillUP covering foundational AI concepts and applications.",
      accent: "cyan",
      image: "assets/certificates/ai%20beginner%20certificate.png"
    },
    {
      id: "cert-2",
      title: "Yuva AI for All",
      issuer: "INDIAai · Nasscom FutureSkills Prime",
      category: "AI",
      date: "Dec 2026",
      credentialId: "1886052",
      verifyUrl: "assets/certificates/Ashutosh_Balyan_1886052.pdf",
      summary: "Awarded Certificate of Participation for completing Yuva AI for All under the MeitY–Nasscom Digital Skilling Initiative (FutureSkills Prime).",
      accent: "amber",
      image: "assets/certificates/Ashutosh_Balyan_1886052.png"
    },
    {
      id: "cert-3",
      title: "Introduction to Applied Data Science with Python",
      issuer: "Simplilearn SkillUP",
      category: "Data Science",
      date: "Dec 2026",
      credentialId: "11112061",
      verifyUrl: "assets/certificates/Simplilearn%20Certificate%2011.pdf",
      summary: "Completed the Introduction to Applied Data Science with Python online course on Simplilearn SkillUP.",
      accent: "emerald",
      image: "assets/certificates/Simplilearn%20Certificate%2011.png"
    },
    {
      id: "cert-4",
      title: "Introduction to Prompt Engineering with GitHub Copilot",
      issuer: "Microsoft · Simplilearn SkillUP",
      category: "Generative AI",
      date: "Dec 2026",
      credentialId: "11111673",
      verifyUrl: "assets/certificates/Simplilearn%20Certificate.pdf",
      summary: "Earned Declaration of Completion for Introduction to Prompt Engineering with GitHub Copilot, powered by Microsoft on Simplilearn SkillUP.",
      accent: "indigo",
      image: "assets/certificates/Simplilearn%20Certificate.png"
    },
    {
      id: "cert-5",
      title: "SkillQuest - Generative AI Literacy",
      issuer: "Simplilearn SkillUP",
      category: "Generative AI",
      date: "Oct 2026",
      credentialId: "47987445",
      verifyUrl: "assets/certificates/skillup%20gen%20ai.pdf",
      summary: "Passed the SkillQuest - Generative AI Literacy assessment, earning a Certificate of Accomplishment from Simplilearn SkillUP.",
      accent: "amber",
      image: "assets/certificates/skillup%20gen%20ai.png"
    }
  ]
};
