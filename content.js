/*
 * ============================================================
 *  YOUR WEBSITE CONTENT: edit this file to change the site.
 * ============================================================
 *
 *  How to edit:
 *   - Change any text between the quotes "like this".
 *   - To ADD an item, copy an existing { ... } block in a list,
 *     paste it after a comma, and change the text.
 *   - To REMOVE an item, delete its whole { ... } block (and the
 *     comma after it).
 *   - To hide a whole section, make its list empty:  []
 *   - **double stars** make text bold, *single stars* make it italic.
 *   - Keep the quotes, commas and brackets; if the page goes blank,
 *     a comma or quote is usually missing.
 */

window.PROFILE = {
  /* ---------- Basics ---------- */
  firstName: "Varsha",
  lastName: "Chitlur",
  location: "London, UK",
  photo: "assets/varsha.jpg",
  linkedin: "https://www.linkedin.com/in/vchitlur/",
  linkedinLabel: "linkedin.com/in/vchitlur",
  email: "varshaschitlur1997@gmail.com",

  /* Your current job title, shown under your name.
     Add more titles to this list to make them type out one after another. */
  roles: [
    "Security Specialist (Design)",
  ],
  currentOrganisation: "DHCW – NHS Wales",

  /* Short text under your name */
  intro: "Security and assurance professional with over 4 years of experience in security design, governance and cyber assurance, with a focus on **secure and responsible AI** in healthcare and other critical environments.",

  /* Small floating labels around your photo (up to 3) */
  badges: ["TOGAF EA Practitioner", "ISO 27001 Lead Auditor", "ISO 42001 Lead Implementer"],

  /* Words that scroll across the strip below the top section */
  ticker: ["Security Design", "Assurance", "Cloud Transition", "Supply Chain Security", "AI Safety", "ISO 27001", "ISO 42001", "CAF", "ORAN & 5G"],

  /* ---------- About ---------- */
  aboutLead: "Security and assurance professional with over **4 years** of experience in IT infrastructure operations, security governance and cyber assurance. Passionate about building for the communities that need it most, and interested in volunteering with mission-driven organisations.",
  /* Short paragraphs shown under the headline */
  about: [
    "Security Specialist (Design) at Digital Health and Care Wales (DHCW), ensuring that healthcare systems are securely designed, assessed, commissioned and operated throughout their lifecycle.",
  ],
  /* Bullet points shown after the paragraphs (one line each; remove any you don't want) */
  aboutPoints: [
    "**Security by design:** risk assessment, secure architecture, requirements definition and post-deployment assurance for new and existing services.",
    "**AI security and safety:** leading initiatives that address AI and emerging threats, ensuring the safe implementation and use of technologies on-premises and in the cloud.",
    "**Supplier and procurement assurance:** defining security requirements for national and local procurements and assessing third-party suppliers before contract award.",
    "**Security testing and remediation:** scoping and commissioning security testing, translating technical findings into risk-based decisions and supporting service owners with remediation.",
    "**Trusted advisor:** providing specialist security guidance to internal teams, project stakeholders and third-party suppliers.",
    "**Security strategy:** aligning cyber capabilities with evolving threats, regulatory expectations and the needs of patients, clinicians and the wider NHS.",
  ],
  /* Closing line under the bullet points (leave "" to hide) */
  aboutClose: "In healthcare, **cybersecurity is fundamentally about protecting people**.",

  /* Big numbers that count up */
  stats: [
    { number: 50, suffix: "+", label: "services in the Cloud Transition Program" },
    { number: 1000, suffix: "+", label: "servers migrating to Azure and GCP" },
    { number: 10, suffix: "+", label: "hackathons entered, 3+ won" },
    { number: 2500, suffix: "+", label: "classes taught to international students" },
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      title: "Security Specialist (Design)",
      organisation: "DHCW – NHS Wales",
      when: "October 2025 – present · Cardiff, UK",
      points: [
        "Lead the security review and approval of national digital health services across Wales, chairing **2 NHS assurance groups**.",
        "Help move **50+ services** safely to the cloud as part of a national transformation programme.",
        "Check that suppliers meet security standards before contracts are signed, and set clear security requirements for new purchases.",
        "Create practical guides and tools that make security checks simpler and more consistent, improving team productivity.",
        "Act as a trusted security advisor to project teams, suppliers and all **7 Health Boards** in Wales.",
      ],
    },
    {
      title: "Cyber Security Engineer",
      organisation: "AMRC – University of Sheffield",
      when: "November 2022 – October 2025 · Blackburn, UK",
      points: [
        "Helped build and secure next-generation 5G networks for a government-funded research programme.",
        "Developed monitoring tools to spot unusual activity and protect sensitive data.",
        "Ran workshops on cyber security, AI and emerging technology for schools, colleges and local councils.",
        "Trained first aider and fire marshal, supporting staff wellbeing and safety.",
      ],
    },
    {
      title: "Mentor & Educator",
      organisation: "Whitehat Education Technology Pvt Ltd",
      when: "April 2020 – September 2021 · Mumbai, India",
      points: [
        "Organised **cyber range designs** for training globally, and judged some hackathon events.",
        "Supervised 120+ students on Web & App development, impacting learning outcomes.",
        "Taught over 2500 classes for international students and collaborated with teachers to make it **multilingual**.",
        "Organized and judged a Hackathon event, mentoring 10+ teachers to promote innovation in education.",
      ],
    },
  ],

  /* ---------- Highlights (projects) ----------
   * Empty list = section hidden. Each project looks like:
   * { event: "", date: "", title: "", summary: "", points: [""], tags: [""],
   *   github: "https://github.com/…", link: "https://…", picture: "agents" | "mood" | "" }
   * Leave github "" to show "GitHub repository coming soon".            */
  projectsIntro: "",
  projects: [
    { event: "🏆 Hackathon winner", title: "AssemblyAI Hackathon", summary: "", points: [], tags: [],
      github: "" /* paste the GitHub repo link here, e.g. "https://github.com/VarshaChitlur/repo-name" */, link: "", picture: "" },
    { event: "🏆 Game jam winner", title: "Unity: Clinical Game Jam", summary: "", points: [], tags: [],
      github: "" /* paste the GitHub repo link here */, link: "", picture: "" },
  ],

  /* ---------- AI builds ----------
   * Apps you are building with AI. Empty list = section hidden.
   * status: "In progress" | "Prototype" | "Live"
   * Leave github or demo "" to show "coming soon"; leave aiNote "" to hide it.
   * { name: "", status: "In progress", summary: "", tools: [""], points: [""],
   *   aiNote: "", github: "https://github.com/…", demo: "https://…" }       */
  buildsIntro: "Apps I'm designing and building with AI, with security and responsible AI built in from the start.",
  builds: [
    {
      name: "Assura GRC Platform",
      status: "In progress",
      summary: "A governance, risk and compliance (GRC) platform.",
      tools: [],
      points: [],
      aiNote: "",
      github: "",
      demo: "",
    },
  ],

  /* ---------- Skills & tools ---------- */
  /* Section removed from the site. To bring it back, replace [] with the list below.
     [
     { icon: "⭐", title: "Core skills", items: ["Information Security", "Network Security", "Full-Stack Development"] },
     { icon: "📋", title: "Governance and compliance", items: ["NIST", "ITIL", "ISO 27001", "ISO 42001", "DEF STAN 05-138"] },
     { icon: "🛡️", title: "Security operations", items: ["Patch management", "Threat detection", "Incident response", "Risk assessments", "Mitigation strategies"] },
     { icon: "🔍", title: "Vulnerability management tools", items: ["Nessus", "Qualys", "OpenVAS", "Splunk", "Wireshark", "Burp Suite", "Nmap", "Metasploit"] },
     { icon: "☁️", title: "Cloud and network infrastructure", items: ["AWS", "Azure", "Cisco", "Juniper", "FS", "Linux", "Windows", "TCP/IP", "VPNs", "DNS"] },
     { icon: "⚙️", title: "Programming", items: ["Python", "C/C++", "C#", "HTML", "CSS", "JavaScript", "PHP"] },
     ]                                                                          */
  skills: [],


  /* ---------- Education ---------- */
  education: [
    {
      degree: "MSc in Cyber Security, Distinction",
      school: "University of Derby",
      when: "September 2021 – October 2022 · UK",
      points: [
        "Key modules: IoT (First), Auditing Principles (Distinction), Digital Forensics (First)",
        "Dissertation (Distinction): designed and tested a forensic analysis framework for IoT devices such as smartwatches",
      ],
    },
    {
      degree: "Pre-Master's in Cyber Security",
      school: "Kings Cornerstone International College",
      when: "January 2020 – August 2020 · UK",
      points: [
        "Bridge course preparing international students for postgraduate study in the UK.",
        "Learnt UK approaches to independent study, academic writing and exam preparation.",
        "Learnt to make effective use of the digital resources available to students.",
      ],
    },
    {
      degree: "BSc in Computational Sciences, Distinction",
      school: "Indian Academy Group of Institutions (IADC-A), Bangalore",
      when: "2016 – 2019 · India",
      points: [
        "Key modules: Electronics (Distinction), Mathematics (First), Computer Science (Distinction)",
        "Projects: microcontroller-based voting machine; digital complaint management system for a start-up",
      ],
    },
  ],

  /* ---------- Certifications ---------- */
  certifications: [
    { icon: "🏅", name: "TOGAF Enterprise Architect Practitioner", issuer: "The Open Group" },
    { icon: "🤖", name: "ISO 42001 Lead Implementer", issuer: "BSI" },
    { icon: "🛡️", name: "ISO 27001 Lead Auditor", issuer: "BSI" },
    { icon: "🏭", name: "Cybersecurity for Industrial Control Systems (ICS)", issuer: "Fortinet" },
    { icon: "⚙️", name: "ITIL V4 Foundation", issuer: "PeopleCert" },
    { icon: "📘", name: "ISO/IEC 27001:2022 Information Security Management Systems", issuer: "" },
    { icon: "🔐", name: "Systems Security Certified Practitioner (SSCP) Preparation", issuer: "ISC2" },
    { icon: "🔎", name: "Digital Forensics Concepts", issuer: "" },
    { icon: "🌐", name: "Introduction to Computer Networking", issuer: "" },
  ],

  /* Certifications you are working towards (shown under "Working towards").
     Move an item up to certifications when you complete it. */
  workingTowards: [
    { icon: "💻", name: "Claude Code 101 and Building with the Claude API", issuer: "" },
    { icon: "🔐", name: "CompTIA SecAI+", issuer: "CompTIA" },
  ],

  /* Goals you are working towards (shown next to certifications). Example:
     { title: "PMP Certification", text: "…", progress: 20,
       milestones: [ { text: "Complete exam prep course", done: true } ] } */
  goals: [],

  /* ---------- Beyond work ---------- */
  extracurricular: [
    "Competed in 10+ hackathons across cyber security, gaming, law and technology; won 3+ and mentored at 2+ events.",
    "Class Representative: led 15+ campus tours and supported new students joining the university.",
    "National Cadet Corps: contingent leader for 20+ camps.",
    "NGO volunteer: supported events and fundraising.",
    "Carnatic (Indian classical) vocalist: performed in multiple concerts.",
  ],

  /* level is the word shown; percent is how full the bar is */
  languages: [
    { name: "English", level: "Fluent", percent: 95 },
    { name: "Telugu", level: "Native", percent: 100 },
    { name: "Kannada", level: "Native", percent: 100 },
    { name: "Hindi", level: "Advanced", percent: 80 },
    { name: "Tamil", level: "Beginner", percent: 30 },
  ],

  /* ---------- Contact ---------- */
  contactTitle: "Get in touch",
  /* Footer "Last updated" date. Leave "" to use the date the site was last published,
     or type a date like "15 December 2026". */
  lastUpdated: "",

  contactNote: "London, UK · References available on request",
};
