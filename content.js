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

  /* Job titles that type out one after another under your name */
  roles: [
    "Security Specialist (Design)",
    "Security & Assurance",
    "Cyber Security Engineer",
    "ISO 27001 Lead Auditor",
    "ISO 42001 Lead Implementer",
  ],

  /* Short text under your name */
  intro: "Security & Assurance professional with over 4 years of experience in IT infrastructure operations and governance. Passionate about **compliance with AI safety** in sensitive operational environments.",

  /* Small floating labels around your photo (up to 3) */
  badges: ["NHS Wales", "🛡️ ISO 27001 Lead Auditor", "🤖 ISO 42001 Lead Implementer"],

  /* Words that scroll across the strip below the top section */
  ticker: ["Security Design", "Assurance", "Cloud Transition", "Supply Chain Security", "AI Safety", "ISO 27001", "ISO 42001", "CAF", "ORAN & 5G"],

  /* ---------- About ---------- */
  aboutLead: "Security & Assurance professional with over **4 years** of experience in IT infrastructure operations and governance.",
  about: [
    "Skilled in leading security initiatives that address AI, emerging threats and ensure safe implementation and use of technologies onsite and cloud. Passionate about compliance with AI safety in sensitive operational environments.",
  ],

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
      ],
    },
    {
      title: "Cyber Security Engineer",
      organisation: "AMRC – University of Sheffield",
      when: "November 2022 – October 2025 · Blackburn, UK",
      points: [
        "Under innovation grants, I deployed and tested 5G networks, for a significant project under the UK's DSIT-funded initiative. It focused on the secure implementation of **Open Radio Access Network (ORAN)** technologies across cloud and on-premises infrastructures across multiple sites to lay a foundation for **secure time-sensitive AI, AR/VR and Robotics applications**.",
        "Organised multiple events and presented workshops on various topics of **cybersecurity, AI,** sustainability and **Quantum Computing**, supporting local councils' initiatives for talent development in schools and colleges.",
        "Conducted external assessments and internal audits aligned with **DEF-STAN 05-138, ISO 27001** and **ISO 42001,** providing evidence of compliance and minimising exposure to external emerging threats. Implemented process improvements, reducing manual compliance and security checks by **45%**.",
        "Built *Elastic stack* based AI monitoring analysis tools to identify hidden threats, deactivate dormant accounts, and detect unauthorised data exfiltration through anomalous outbound traffic, within the secure enterprise private network environment.",
        "As part of the continual efforts for employees well-being and safety, I trained as a **first aider,** was the sole female **fire marshal** in the R&D centre.",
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
      ],
    },
  ],

  /* ---------- Projects ----------
   * picture: "agents", "mood" or "" (a simple gradient)            */
  projectsIntro: "Competed in 10+ hackathons across cyber, gaming, law, tech. Won 3+, Mentored 2+ events.",
  projects: [
    {
      event: "Emed Hackathon",
      date: "July 2026",
      title: "Chronic-care platform",
      summary: "A chronic-care web platform with multi-agent AI and strict RBAC for four roles: Patient, Clinician, Medical Coder, Admin.",
      points: [
        "Patients use an iPhone or web app for regular and urgent check-ins (text/voice/video/image).",
        "Clinicians use a web portal to see AI summaries, triage labels (High/Medium/Low), and edit care plans.",
        "AI agents must never make final clinical decisions; clinicians and coders always approve.",
      ],
      tags: ["Multi-agent AI", "RBAC", "Coach Agent", "Triage Agent", "Scribe/Coder Agent"],
      link: "",
      picture: "agents",
    },
    {
      event: "VIBEHACK",
      date: "June 2026",
      title: "Mind My Way",
      summary: "A demonstrator for a mobile app to help people who might be facing mental health conditions in the UK.",
      points: [
        "People struggle to get appointments, sometimes waiting times are over 1 year.",
        "The application provides option for daily journaling (to record parameters like sleep cycle, energy level, etc. and major emotional triggers throughout the day).",
        "The summarised notes are generated for a clinician who can access the summary of all the information collected from the user in the form of a report and recommend questionnaire if required.",
      ],
      tags: ["Claude API", "Daily journaling", "Clinician report", "Data privacy"],
      link: "",
      picture: "mood",
    },
  ],

  /* ---------- Skills & tools ---------- */
  skills: [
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
      when: "2021 – 2022 · UK",
      points: [
        "Modules: **IoT (1st)**, Auditing principles (Distinction), Digital forensics (1st)",
        "Dissertation: **Designed and tested a framework for Forensic Analysis on IoT devices like a Smart Watch (Distinction)**",
      ],
    },
    {
      degree: "BSc in Computational Sciences, Distinction",
      school: "IADC-A, Bangalore",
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
    { icon: "💻", name: "Claude Code 101 · Building with Claude API", issuer: "" },
  ],

  /* Goals you are working towards. progress is 0–100.
     Milestones with done: true are highlighted. */
  goals: [
    {
      title: "PMP Certification",
      text: "To earn a professional certification (PMP) within the next six months.",
      progress: 20,
      milestones: [
        { text: "Complete exam prep course", done: true },
        { text: "Take practice exams", done: false },
        { text: "Schedule the exam", done: false },
      ],
    },
  ],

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
