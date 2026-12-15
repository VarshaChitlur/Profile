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
  intro: "Security & Assurance professional with over 4 years of experience in IT infrastructure operations and governance. Passionate about **compliance with AI safety** in sensitive operational environments.",

  /* Small floating labels around your photo (up to 3) */
  badges: ["TOGAF EA Practitioner", "🛡️ ISO 27001 Lead Auditor", "🤖 ISO 42001 Lead Implementer"],

  /* Words that scroll across the strip below the top section */
  ticker: ["Security Design", "Assurance", "Cloud Transition", "Supply Chain Security", "AI Safety", "ISO 27001", "ISO 42001", "CAF", "ORAN & 5G"],

  /* ---------- About ---------- */
  aboutLead: "Security & Assurance professional with over **4 years** of experience in IT infrastructure operations, security governance and cyber assurance.",
  /* Short paragraphs shown under the headline */
  about: [
    "Currently serving as Security Specialist (Design) at Digital Health and Care Wales (DHCW), ensuring that healthcare systems are securely designed, assessed, commissioned and operated throughout their lifecycle.",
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
    { number: 1000, suffix: "+", label: "servers onto Azure and GCP" },
    { number: 10, suffix: "+", label: "hackathons, won 3+" },
    { number: 2500, suffix: "+", label: "classes taught to international students" },
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      title: "Security Specialist (Design)",
      organisation: "DHCW – NHS Wales",
      when: "October 2025 – present · Cardiff, UK",
      points: [
        "Currently chair as a **security lead** for 2 **assurance groups** within the NHS for all national systems. All aspects of the security design, review, assurance, commissioning are covered to support various digital services within Wales both in English & Welsh.",
        "Conducting security assessment for all the services migrating from on-prem to cloud as part of Cloud Transition Program within Wales. Includes **50+ services** across **1000+ servers** onto Azure and GCP to provide resilient digital services for health and care delivery.",
        "As part of supply chain security within DHCW by **assessing security impact assessments** before the contract is signed to ensure the supplier meets the industry defined standards using *3rd party risk management platform*. This allows DHCW to gather real time information on supply chain vulnerabilities to help mitigate emerging security threats & risks.",
        "Currently building different versions of **security assessment toolkits** for cloud and AI based solutions to standardise how the security risks are measured, and managed across NHS and its **supply chain**.",
        "Completed various Welsh government training on cyber resiliency leadership, and worked on internal groups for **mapping CAF** requirements with assessment to support all **7 Health Boards** within the NHS. Also nominated as a point of contact for the cyber resilience unit within NHS Wales for all assurance assessments.",
        "Created a process of security **assessment lifecycle** for all the systems, solutions and toolkits separating the commercial procured off the shelf products and internal developed systems. This defined the boundaries of collecting the information before deployment to help the operational resilience team with a case in a box information to directly proceed to pentest the systems for security resilience improving **productivity by 40%**.",
        "Actively supporting the development of **custom AI agents** for investigating and responding to events and security incidents, for *network monitoring* & *event management* and *asset security* with risk-based assessments, improving overall network **security posture by 20%**.",
        "As a core member serving in the cybersecurity community at DHCW, a platform dedicated to providing insights on risks and shaping best practices for cybersecurity, AI tools integration and more.",
        "Acting as a point of contact for specialist security knowledge regarding each of these services.",
        "Working on any necessary Cyber aspects of new projects and services; including the analysis, risk assessment, requirements definition design, configuration and post installation review.",
        "Defining the security requirements to be used within national and local procurements.",
        "Meeting with potential bidders to define the authorities expectations and objectives.",
        "Engagement and close working with 3rd party suppliers, to ensure that requirements are understood and incorporated during the design and commissioning stage.",
      ],
    },
    {
      title: "Cyber Security Engineer",
      organisation: "AMRC – University of Sheffield",
      when: "November 2022 – October 2025 · Samlesbury, UK",
      points: [
        "Under innovation grants, I deployed and tested 5G networks, for a significant project under the UK's DSIT-funded initiative. It focused on the secure implementation of **Open Radio Access Network (ORAN)** technologies across cloud and on-premises infrastructures across multiple sites to lay a foundation for **secure time-sensitive AI, AR/VR and Robotics applications**.",
        "Organised multiple events and presented workshops on various topics of **cybersecurity, AI,** sustainability and **Quantum Computing**, supporting local councils' initiatives for talent development in schools and colleges.",
        "Conducted external assessments and internal audits aligned with **DEF-STAN 05-138, ISO 27001** and **ISO 42001,** providing evidence of compliance and minimising exposure to external emerging threats. Implemented process improvements, reducing manual compliance and security checks by **45%**.",
        "Built *Elastic stack* based AI monitoring analysis tools to identify hidden threats, deactivate dormant accounts, and detect unauthorised data exfiltration through anomalous outbound traffic, within the secure enterprise private network environment.",
        "As part of the continual efforts for employees well-being and safety, I trained as a **first aider,** was the sole female **fire marshal** in the R&D centre.",
        "Evaluated new theories and techniques to address manufacturing industry problems.",
        "Investigated manufacturing software solutions and automations to analyze security requirements.",
      ],
    },
    {
      title: "Mentor & Educator",
      organisation: "Whitehat Education Technology Pvt LTD",
      when: "April 2020 – September 2021 · Mumbai, India",
      points: [
        "Organised **cyber range designs** for training globally, and judged some hackathon events.",
        "Supervised 120+ students on Web & App development, impacting learning outcomes.",
        "Taught over 2500 classes for international students and collaborated with teachers to make it **multilingual**.",
        "Organized and judged a Hackathon event, mentoring 10+ teachers to promote innovation in education.",
      ],
    },
  ],

  /* ---------- Projects ----------
   * Empty list = section hidden. Each project looks like:
   * { event: "", date: "", title: "", summary: "", points: [""], tags: [""],
   *   link: "https://…", picture: "agents" | "mood" | "" }            */
  projectsIntro: "",
  projects: [],

  /* ---------- Skills & tools ---------- */
  skills: [
    { icon: "⭐", title: "Top Skills", items: ["Information Security", "Network Security", "Full-Stack Development"] },
    { icon: "📋", title: "Compliance, Governance Frameworks", items: ["NIST", "ITIL", "ISO 27001", "ISO 42001", "DEF STAN 05-138"] },
    { icon: "🛡️", title: "Cybersecurity operations", items: ["Patch management", "Threat detection", "Incident response", "Risk assessments", "Mitigation strategies"] },
    { icon: "🔍", title: "Vulnerability Management & Tools", items: ["Nessus", "Qualys", "OpenVAS", "Splunk", "Wireshark", "Burp Suite", "Nmap", "Metasploit"] },
    { icon: "☁️", title: "Cloud & Network Infrastructure", items: ["AWS", "Azure", "Cisco", "Juniper", "FS", "Linux", "Windows", "TCP/IP", "VPNs", "DNS"] },
    { icon: "⚙️", title: "Programming", items: ["Python", "C/C++", "C#", "HTML", "CSS", "JavaScript", "PHP"] },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "MSc in Cyber Security, Distinction",
      school: "University of Derby",
      when: "September 2021 – October 2022 · UK",
      points: [
        "Modules: **IoT (1st)**, Auditing principles (Distinction), Digital forensics (1st)",
        "Dissertation: **Designed and tested a framework for Forensic Analysis on IoT devices like a Smart Watch (Distinction)**",
      ],
    },
    {
      degree: "Pre masters, Cybersecurity",
      school: "Kings Cornerstone International College",
      when: "January 2020 – August 2020",
      points: [],
    },
    {
      degree: "BSc in Computational Sciences, Distinction",
      school: "Indian Academy Group of Institutions (IADC-A), Bangalore",
      when: "2016 – 2019 · India",
      points: [
        "Modules: **Electronics (Distinction)**, Mathematics (1st) & Computer Science (Distinction)",
        "**Microcontroller-based voting machine, digital complaint management system for a startup**",
      ],
    },
  ],

  /* ---------- Certifications ---------- */
  certifications: [
    { icon: "🏅", name: "TOGAF Enterprise Architect Practitioner", issuer: "The Open Group" },
    { icon: "🤖", name: "ISO 42001 Lead Implementer", issuer: "BSI" },
    { icon: "🛡️", name: "ISO 27001 Lead Auditor", issuer: "BSI" },
    { icon: "🏭", name: "Cybersecurity for Safe, Reliable, Secure Industrial Control Systems (ICS)", issuer: "Fortinet" },
    { icon: "⚙️", name: "ITIL V4 Foundation", issuer: "PeopleCert" },
    { icon: "📘", name: "ISO/IEC 27001:2022. Information Security Management System", issuer: "" },
    { icon: "🔐", name: "ISC2 Systems Security Certified Practitioner (Prep)", issuer: "ISC2" },
    { icon: "🔎", name: "Digital Forensics Concepts", issuer: "" },
    { icon: "🌐", name: "Introduction to Computer Networking - 2 Hour Crash Course", issuer: "" },
  ],

  /* Certifications you are working towards (shown under "Working towards").
     Move an item up to certifications when you complete it. */
  workingTowards: [
    { icon: "💻", name: "Claude Code 101 · Building with Claude API", issuer: "" },
    { icon: "🔐", name: "CompTIA SecAI+", issuer: "CompTIA" },
  ],

  /* Goals you are working towards (shown next to certifications). Example:
     { title: "PMP Certification", text: "…", progress: 20,
       milestones: [ { text: "Complete exam prep course", done: true } ] } */
  goals: [],

  /* ---------- Beyond work ---------- */
  extracurricular: [
    "Competed in 10+ hackathons across cyber, gaming, law, tech. Won 3+, Mentored 2+ events.",
    "Class Representative – Led campus tours of (15+) and facilitated cohort integration to Uni.",
    "National Cadet Corps – Contingent leader for 20+ camps",
    "NGO Volunteer – Assisted in multiple events and fundraising",
    "Carnatic (Indian Classical Music) singer – Performed in multiple shows",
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
  contactNote: "London, UK · References Available on Request",
};
