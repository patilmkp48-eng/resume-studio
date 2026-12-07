/* ============================================================
   Resume Studio — Data model, default sample data & form config
   ============================================================ */

/** Empty resume template (shape of all fields) */
const EMPTY_RESUME = {
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    github: "",
    photo: "",
    summary: "",
    declaration: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief.",
    declarationPlace: "",
    declarationDate: ""
  },
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  awards: [],
  publications: [],
  research: [],
  languages: [],
  interests: []
};

/** Sample data so the preview looks great on first load */
const SAMPLE_RESUME = {
  personal: {
    fullName: "Dr. Aarti R. Deshmukh",
    jobTitle: "Postdoctoral Researcher — Computational Biology",
    email: "aarti.deshmukh@email.com",
    phone: "+91 98200 12345",
    location: "Pune, Maharashtra, India",
    linkedin: "linkedin.com/in/aartideshmukh",
    website: "aartideshmukh.org",
    github: "github.com/aartid",
    photo: "",
    summary:
      "PhD in Computational Biology with 6+ years of research experience in machine learning for genomics. Published 12 peer-reviewed papers and secured competitive research grants. Passionate about translating data-driven science into real-world healthcare impact.",
    declaration: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief."
  },
  experience: [
    {
      role: "Postdoctoral Researcher",
      company: "Indian Institute of Science, Bengaluru",
      location: "Bengaluru, India",
      start: "2022",
      end: "Present",
      bullets:
        "Developed deep-learning models for protein structure prediction, improving accuracy by 18%.\nMentored 4 PhD students and led a team of 3 research associates.\nSecured INR 25L grant from DBT for cancer genomics research."
    },
    {
      role: "Research Associate",
      company: "National Centre for Biological Sciences",
      location: "Bengaluru, India",
      start: "2019",
      end: "2022",
      bullets:
        "Built a scalable pipeline analysing 50TB of genomic sequencing data.\nCo-authored 4 publications in high-impact journals.\nPresented findings at 3 international conferences."
    }
  ],
  education: [
    {
      degree: "Ph.D. in Computational Biology",
      school: "Indian Institute of Technology, Bombay",
      location: "Mumbai, India",
      start: "2015",
      end: "2020",
      score: "Distinction",
      details: "Thesis: Machine Learning Approaches for Genomic Variant Classification"
    },
    {
      degree: "M.Sc. in Bioinformatics",
      school: "University of Pune",
      location: "Pune, India",
      start: "2013",
      end: "2015",
      score: "CGPA 9.1/10",
      details: ""
    },
    {
      degree: "B.Sc. in Biotechnology",
      school: "Fergusson College",
      location: "Pune, India",
      start: "2010",
      end: "2013",
      score: "82%",
      details: ""
    }
  ],
  projects: [
    {
      name: "GeneVariant AI",
      tech: "Python, PyTorch, Nextflow",
      link: "github.com/aartid/genevariant-ai",
      description: "Open-source toolkit for classifying disease-associated gene variants using deep learning."
    },
    {
      name: "OmicsViz Dashboard",
      tech: "React, D3.js, FastAPI",
      link: "omicsviz.app",
      description: "Interactive web dashboard for visualising large-scale multi-omics datasets."
    }
  ],
  skills: [
    { category: "Programming", items: "Python, R, SQL, Bash, JavaScript" },
    { category: "ML / Data", items: "PyTorch, TensorFlow, scikit-learn, Pandas, NumPy" },
    { category: "Domain", items: "Genomics, Bioinformatics, Statistics, Nextflow" },
    { category: "Tools", items: "Git, Docker, AWS, Linux" }
  ],
  certifications: [
    { name: "Deep Learning Specialization", issuer: "Coursera (deeplearning.ai)", year: "2021" },
    { name: "AWS Certified Data Analytics", issuer: "Amazon Web Services", year: "2022" }
  ],
  awards: [
    { title: "Young Scientist Award", year: "2023", description: "Indian National Science Academy" },
    { title: "Best Poster", year: "2019", description: "International Conference on Genomics" }
  ],
  publications: [
    { title: "Deep learning improves variant pathogenicity prediction", authors: "Deshmukh AR, Sharma P, Iyer K", venue: "Nature Bioinformatics", year: "2023", link: "doi:10.1038/xxxx" },
    { title: "Scalable pipelines for population-scale genomics", authors: "Deshmukh AR, Rao S", venue: "Genome Research", year: "2022", link: "" },
    { title: "A benchmark of ML models for omics data", authors: "Iyer K, Deshmukh AR", venue: "PLOS Computational Biology", year: "2021", link: "" }
  ],
  research: [
    {
      topic: "Machine Learning for Genomic Variant Classification",
      institution: "IIT Bombay",
      description: "Built supervised models to distinguish pathogenic vs benign variants, achieving 94% AUROC on benchmark datasets."
    }
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Native" },
    { name: "Marathi", level: "Native" }
  ],
  interests: [
    { name: "Scientific Writing" },
    { name: "Open-source Software" },
    { name: "Mentoring Students" }
  ]
};

/** Sample for a school / college student (10th, 12th, diploma, fresher) */
const SAMPLE_SCHOOL = {
  personal: {
    fullName: "Rahul S. Patil",
    jobTitle: "Student \u2014 Science Stream",
    email: "rahul.patil@email.com",
    phone: "+91 98765 43210",
    location: "Nashik, Maharashtra",
    linkedin: "",
    website: "",
    github: "",
    photo: "",
    summary:
      "Motivated student with strong fundamentals in Mathematics and Science. Quick learner, good at teamwork and looking for an opportunity to grow and gain real-world experience.",
    declaration: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief."
  },
  experience: [],
  education: [
    { degree: "12th (HSC) \u2014 Science", school: "KTHM College", location: "Nashik", start: "2023", end: "2025", score: "82%", details: "Physics, Chemistry, Mathematics" },
    { degree: "10th (SSC)", school: "St. Xavier's High School", location: "Nashik", start: "2022", end: "2023", score: "88%", details: "" }
  ],
  projects: [
    { name: "Renewable Energy Model", tech: "Physics", link: "", description: "Built a working model for a district science exhibition and won 2nd prize." }
  ],
  skills: [
    { category: "Computer", items: "MS Office, Basic Python, Internet" },
    { category: "Soft Skills", items: "Communication, Teamwork, Time Management" }
  ],
  certifications: [
    { name: "MS-CIT", issuer: "MKCL", year: "2023" }
  ],
  awards: [
    { title: "District Science Exhibition \u2014 2nd Prize", year: "2024", description: "" }
  ],
  publications: [],
  research: [],
  languages: [
    { name: "Marathi", level: "Native" },
    { name: "Hindi", level: "Fluent" },
    { name: "English", level: "Intermediate" }
  ],
  interests: [
    { name: "Cricket" }, { name: "Drawing" }, { name: "Coding" }
  ]
};

/** Sample for a working professional (graduate, experienced) */
const SAMPLE_PROFESSIONAL = {
  personal: {
    fullName: "Priya S. Kulkarni",
    jobTitle: "Software Engineer",
    email: "priya.kulkarni@email.com",
    phone: "+91 98900 11223",
    location: "Pune, Maharashtra",
    linkedin: "linkedin.com/in/priyakulkarni",
    website: "",
    github: "github.com/priyak",
    photo: "",
    summary:
      "Software engineer with 4 years of experience building scalable web applications. Strong in JavaScript, React and Node.js with a focus on clean, maintainable code and good user experience.",
    declaration: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief."
  },
  experience: [
    {
      role: "Software Engineer",
      company: "Tech Solutions Pvt. Ltd.",
      location: "Pune, India",
      start: "2022",
      end: "Present",
      bullets:
        "Built and shipped 8+ features for a customer-facing web platform used by 50k users.\nReduced page load time by 40% through performance optimisation.\nCollaborated with designers and QA in an agile team."
    },
    {
      role: "Junior Developer",
      company: "WebWorks Studio",
      location: "Pune, India",
      start: "2021",
      end: "2022",
      bullets:
        "Developed responsive websites for small businesses.\nWorked on the backend REST APIs using Node.js and MongoDB."
    }
  ],
  education: [
    { degree: "B.E. in Computer Engineering", school: "Savitribai Phule Pune University", location: "Pune", start: "2017", end: "2021", score: "CGPA 8.4/10", details: "" }
  ],
  projects: [
    { name: "TaskFlow", tech: "React, Node.js, MongoDB", link: "github.com/priyak/taskflow", description: "A team task-management app with real-time updates and role-based access." }
  ],
  skills: [
    { category: "Frontend", items: "JavaScript, React, HTML, CSS" },
    { category: "Backend", items: "Node.js, Express, MongoDB, REST APIs" },
    { category: "Tools", items: "Git, Docker, VS Code, Jira" }
  ],
  certifications: [
    { name: "Meta Front-End Developer", issuer: "Coursera", year: "2022" }
  ],
  awards: [
    { title: "Employee of the Quarter", year: "2023", description: "Tech Solutions Pvt. Ltd." }
  ],
  publications: [],
  research: [],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
    { name: "Marathi", level: "Native" }
  ],
  interests: [
    { name: "Open Source" }, { name: "Trekking" }
  ]
};

/**
 * Education-level profiles.
 * Each level shows only the sections that person will actually use,
 * so a 10th-pass student and a PhD holder both get a simple, ready resume.
 * `template` = suggested design category, `sample` = starting example, `titles` = nicer labels.
 */
const PROFILES = [
  {
    key: "ssc",
    name: "10th Pass (SSC)",
    short: "10th",
    desc: "School student or just finished 10th",
    template: "Classic",
    sample: "school",
    sections: ["summary", "education", "skills", "projects", "certifications", "awards", "languages", "interests"],
    titles: { summary: "Career Objective", awards: "Achievements" }
  },
  {
    key: "hsc",
    name: "12th Pass (HSC)",
    short: "12th",
    desc: "Higher secondary / junior college",
    template: "Classic",
    sample: "school",
    sections: ["summary", "education", "skills", "projects", "certifications", "awards", "languages", "interests"],
    titles: { summary: "Career Objective", awards: "Achievements" }
  },
  {
    key: "diploma",
    name: "Diploma / ITI",
    short: "Diploma",
    desc: "Technical or vocational course",
    template: "Classic",
    sample: "school",
    sections: ["summary", "education", "skills", "projects", "experience", "certifications", "awards", "languages", "interests"],
    titles: { summary: "Career Objective", experience: "Internship / Training" }
  },
  {
    key: "fresher",
    name: "Fresher (No experience)",
    short: "Fresher",
    desc: "Student or graduate with no job yet",
    template: "Minimal",
    sample: "school",
    sections: ["summary", "education", "skills", "projects", "certifications", "awards", "languages", "interests"],
    titles: { summary: "Career Objective" }
  },
  {
    key: "graduate",
    name: "Graduate (Bachelor's)",
    short: "Graduate",
    desc: "Bachelor degree holder / job seeker",
    template: "Classic",
    sample: "professional",
    sections: ["summary", "education", "experience", "skills", "projects", "certifications", "awards", "languages", "interests"]
  },
  {
    key: "professional",
    name: "Experienced Professional",
    short: "Professional",
    desc: "Working professional with experience",
    template: "Executive",
    sample: "professional",
    sections: ["summary", "experience", "education", "skills", "projects", "certifications", "awards", "languages", "interests"]
  },
  {
    key: "pg",
    name: "Post-Graduate (Master's)",
    short: "Master's",
    desc: "M.A. / M.Sc. / M.Tech / MBA holder",
    template: "Two-Column",
    sample: "research",
    sections: ["summary", "education", "research", "publications", "experience", "projects", "skills", "awards", "certifications", "languages", "interests"]
  },
  {
    key: "phd",
    name: "PhD / Researcher",
    short: "PhD",
    desc: "Doctorate, research scholar or academic",
    template: "Academic",
    sample: "research",
    sections: ["summary", "education", "research", "publications", "experience", "awards", "projects", "skills", "certifications", "languages", "interests"]
  },
  {
    key: "all",
    name: "Show everything",
    short: "All",
    desc: "Every section (advanced users)",
    template: null,
    sample: "research",
    sections: ["summary", "experience", "education", "projects", "publications", "research", "skills", "certifications", "awards", "languages", "interests"]
  }
];

const SAMPLE_BY_KEY = {
  school: SAMPLE_SCHOOL,
  professional: SAMPLE_PROFESSIONAL,
  research: SAMPLE_RESUME
};

/** Form field configuration for repeatable sections.
 *  Used by app.js to build the editor form dynamically. */
const SECTION_CONFIG = [
  {
    key: "personal",
    title: "Personal Details",
    hint: "Add a photo URL in the box below (leave empty to hide the photo).",
    fields: [
      { key: "fullName", label: "Full Name", type: "text", boldDefault: true },
      { key: "jobTitle", label: "Job Title / Headline", type: "text", boldDefault: true },
      { key: "email", label: "Email", type: "text" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "linkedin", label: "LinkedIn", type: "text" },
      { key: "github", label: "GitHub", type: "text" },
      { key: "website", label: "Website / Portfolio", type: "text" },
      { key: "photo", label: "Photo URL (optional)", type: "text", boldable: false },
      { key: "summary", label: "Professional Summary", type: "textarea" },
      { key: "declaration", label: "Declaration (shown at the end of the resume)", type: "textarea" },
      { key: "declarationPlace", label: "Place (declaration)", type: "text", half: true },
      { key: "declarationDate", label: "Date (optional — leave blank to hide)", type: "text", half: true }
    ]
  },
  {
    key: "experience",
    title: "Work Experience",
    repeat: true,
    itemLabel: "Experience",
    fields: [
      { key: "role", label: "Job Title", type: "text", boldDefault: true },
      { key: "company", label: "Company / Organisation", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "start", label: "From", type: "text", half: true },
      { key: "end", label: "To (or 'Present')", type: "text", half: true },
      { key: "bullets", label: "Key Achievements (one per line)", type: "textarea" }
    ]
  },
  {
    key: "education",
    title: "Education",
    repeat: true,
    itemLabel: "Degree",
    fields: [
      { key: "degree", label: "Degree / Qualification", type: "text", boldDefault: true },
      { key: "school", label: "Institution", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "start", label: "From", type: "text", half: true },
      { key: "end", label: "To", type: "text", half: true },
      { key: "score", label: "Grade / CGPA / %", type: "text" },
      { key: "details", label: "Details / Thesis", type: "text" }
    ]
  },
  {
    key: "projects",
    title: "Projects",
    repeat: true,
    itemLabel: "Project",
    fields: [
      { key: "name", label: "Project Name", type: "text", boldDefault: true },
      { key: "tech", label: "Technologies", type: "text" },
      { key: "link", label: "Link", type: "text" },
      { key: "description", label: "Description", type: "textarea" }
    ]
  },
  {
    key: "skills",
    title: "Skills",
    repeat: true,
    itemLabel: "Skill Group",
    fields: [
      { key: "category", label: "Category (e.g. Programming)", type: "text", boldDefault: true },
      { key: "items", label: "Skills (comma separated)", type: "textarea" }
    ]
  },
  {
    key: "publications",
    title: "Publications",
    repeat: true,
    itemLabel: "Publication",
    hint: "Important for PhD / research resumes.",
    fields: [
      { key: "title", label: "Paper Title", type: "text", boldDefault: true },
      { key: "authors", label: "Authors", type: "text" },
      { key: "venue", label: "Journal / Conference", type: "text" },
      { key: "year", label: "Year", type: "text", half: true },
      { key: "link", label: "DOI / Link", type: "text", half: true }
    ]
  },
  {
    key: "research",
    title: "Research Experience",
    repeat: true,
    itemLabel: "Research",
    hint: "Add research projects, grants or lab work (great for PhD / academia).",
    fields: [
      { key: "topic", label: "Research Topic", type: "text", boldDefault: true },
      { key: "institution", label: "Institution / Lab", type: "text" },
      { key: "description", label: "Description", type: "textarea" }
    ]
  },
  {
    key: "certifications",
    title: "Certifications",
    repeat: true,
    itemLabel: "Certification",
    fields: [
      { key: "name", label: "Certification", type: "text", boldDefault: true },
      { key: "issuer", label: "Issuer", type: "text" },
      { key: "year", label: "Year", type: "text", half: true }
    ]
  },
  {
    key: "awards",
    title: "Awards & Honours",
    repeat: true,
    itemLabel: "Award",
    fields: [
      { key: "title", label: "Award", type: "text", boldDefault: true },
      { key: "year", label: "Year", type: "text", half: true },
      { key: "description", label: "Description", type: "text" }
    ]
  },
  {
    key: "languages",
    title: "Languages",
    repeat: true,
    itemLabel: "Language",
    fields: [
      { key: "name", label: "Language", type: "text", half: true, boldDefault: true },
      { key: "level", label: "Proficiency", type: "text", half: true }
    ]
  },
  {
    key: "interests",
    title: "Interests",
    repeat: true,
    itemLabel: "Interest",
    fields: [{ key: "name", label: "Interest", type: "text" }]
  }
];

/** deep clone helper */
function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
