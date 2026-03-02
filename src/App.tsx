import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Users, 
  MapPin, 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Github, 
  Download, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Layout,
  Cpu,
  Award,
  ChevronRight
} from 'lucide-react';

// Resume Data based on the provided OCR
const PORTFOLIO_DATA = {
  hero: {
    headline: "Bridging Data Insights with Strategic Business Decisions.",
    subheadline: "BBA Student specializing in HR Analytics and Consumer Research. Turning raw data into measurable business impact.",
    cta: "View Case Studies"
  },
  about: {
    summary: "I am a Business Administration student with a sharp focus on analytical problem-solving. My academic journey is defined by hands-on projects in HR performance systems, consumer behavior mapping, and rural market penetration. I don't just collect data; I translate it into actionable strategies that improve transparency and drive growth.",
    strengths: [
      "Data-Driven Research",
      "Consumer Behavior Analysis",
      "Strategic Recommendations",
      "Process Optimization"
    ],
    techStack: ["MS Excel (Advanced)", "Canva", "Digital Marketing", "Generative AI Tools"]
  },
  projects: [
    {
      title: "Performance Appraisal Optimization",
      problem: "Opaque performance evaluation methods leading to decreased employee trust and productivity at Poha Factory, Haliyal.",
      whyItMatters: "Transparency in appraisals is the backbone of employee retention and organizational growth.",
      approach: "Conducted a deep-dive study into existing evaluation criteria, analyzed productivity metrics, and benchmarked against industry standards.",
      techStack: ["MS Excel", "HR Analytics Frameworks", "Structured Interviewing"],
      results: "Delivered a set of structured recommendations focused on appraisal transparency and reward-linkage, aimed at boosting employee morale.",
      architecture: "Analytical Framework: Productivity Metrics -> Feedback Loops -> Reward Decision Logic."
    },
    {
      title: "Consumer Satisfaction Mapping",
      problem: "Identifying service quality gaps for V2 & Style Union Malls to improve customer retention.",
      whyItMatters: "In a competitive retail landscape, understanding the 'why' behind consumer buying behavior is a survival requirement.",
      approach: "Designed and deployed a comprehensive customer satisfaction questionnaire. Collected and analyzed responses to identify friction points in the service journey.",
      techStack: ["Survey Design", "MS Excel", "PowerPoint", "Consumer Psychology"],
      results: "Identified 3 key service quality gaps and presented data-backed reports to management for immediate service refinement.",
      architecture: "Methodology: Questionnaire Design -> Field Collection -> Data Cleaning -> Gap Analysis."
    },
    {
      title: "Rural Market Penetration Study",
      problem: "Navigating the complexities of rural customer preferences and distribution challenges at Krishi Mela 2024.",
      whyItMatters: "Rural markets represent the next frontier of growth but require specialized positioning and pricing strategies.",
      approach: "Researched customer preferences on-site, analyzed pricing models, and evaluated distribution strategies for rural outreach.",
      techStack: ["Market Research", "Product Positioning", "Pricing Analysis"],
      results: "Evaluated and proposed distribution strategies specifically tailored for rural outreach programs to maximize reach.",
      architecture: "Focus Areas: Pricing Models -> Promotional Techniques -> Distribution Logistics."
    }
  ],
  experience: [
    {
      role: "BBA Candidate / Project Lead",
      company: "KLE Society’s College of Business Administration",
      period: "2023 - Present",
      bullets: [
        "Spearheaded 3+ cross-functional research projects involving field data collection and stakeholder interviews.",
        "Organized inter-college academic events, managing logistics and student engagement for 200+ participants.",
        "Maintained a 7.0 CGPA while actively participating in regional business competitions like MAHAPATHIKA."
      ]
    }
  ],
  skills: {
    analytical: ["HR Analytics", "Market Research", "Survey Design", "Data Entry & Cleaning"],
    creative: ["Presentation Design", "Marketing Collateral", "Digital Marketing Fundamentals"],
    tools: ["MS Excel (Charts/Analysis)", "MS Word", "PowerPoint", "Canva", "Gen AI (Prompting)"]
  },
  achievements: [
    "Digital Marketing Basics Certification",
    "Canva Design Certification",
    "Generative AI Fundamentals",
    "MAHAPATHIKA Competition Participant"
  ],
  seoBio: "G Mahesh Kumar is a high-potential BBA student and aspiring Business Analyst based in Dharwad, Karnataka. With a strong foundation in HR analytics, consumer research, and rural marketing, Mahesh specializes in turning complex data into clear, actionable business insights. Skilled in MS Excel, Canva, and Digital Marketing, he has successfully led projects for Poha Factory and retail giants like V2 Malls. Mahesh is focused on driving measurable impact through structured research and strategic recommendations. Connect with him for internships in Business Analysis, Marketing Research, or HR Operations.",
  suggestions: [
    "Add a 'Live Metrics' dashboard showing the number of survey responses collected (e.g., '500+ Consumers Surveyed').",
    "Include a 'Tools I Use' section with specific Excel formulas or GenAI prompts used in projects.",
    "Remove 'Basic Application' from GenAI skills; replace with specific use cases like 'Automated Report Summarization'.",
    "Add a blog section discussing 'Rural Marketing Trends in 2024' to show thought leadership."
  ]
};

const SectionHeading = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-12">
    <div className="p-2 bg-slate-900 text-white rounded-lg">
      <Icon size={20} />
    </div>
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 uppercase italic font-mono">{children}</h2>
    <div className="h-[1px] bg-slate-200 flex-grow ml-4"></div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] selection:bg-slate-900 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono font-bold tracking-tighter text-xl">G.MAHESH_KUMAR</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#projects" className="hover:text-slate-900 transition-colors">PROJECTS</a>
            <a href="#experience" className="hover:text-slate-900 transition-colors">EXPERIENCE</a>
            <a href="#skills" className="hover:text-slate-900 transition-colors">SKILLS</a>
            <a href="#contact" className="px-4 py-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all">HIRE ME</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6 uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Internships
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-slate-900">
            {PORTFOLIO_DATA.hero.headline}
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            {PORTFOLIO_DATA.hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:gap-4 transition-all group">
              {PORTFOLIO_DATA.hero.cta} <ArrowRight size={20} />
            </a>
            <button className="px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
              Download Resume <Download size={20} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Stats / Quick Info */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Education", value: "BBA Candidate", sub: "KLE Society's CBA", icon: Award },
            { label: "Specialization", value: "HR & Marketing", sub: "Data-Driven Approach", icon: Database },
            { label: "Location", value: "Dharwad, KA", sub: "Open to Relocation", icon: MapPin },
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-900">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading icon={Users}>The Strategy</SectionHeading>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              {PORTFOLIO_DATA.about.summary}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {PORTFOLIO_DATA.about.strengths.map((strength, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 size={18} className="text-emerald-500" />
                  {strength}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Cpu size={200} />
            </div>
            <h3 className="text-xl font-bold mb-6 font-mono italic">TECHNICAL_STACK.v1</h3>
            <div className="space-y-6">
              {PORTFOLIO_DATA.about.techStack.map((tech, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm font-mono">
                    <span>{tech}</span>
                    <span className="text-slate-400">85%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      className="h-full bg-emerald-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding bg-slate-900 text-white rounded-[3rem] my-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
              Proof of Work
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Featured Case Studies</h2>
          </div>
          <p className="text-slate-400 max-w-md">
            Detailed breakdown of problems solved, methodologies applied, and measurable results achieved.
          </p>
        </div>

        <div className="space-y-12">
          {PORTFOLIO_DATA.projects.map((project, i) => (
            <div key={i} className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <div className="text-xs font-mono text-emerald-400 mb-2 uppercase tracking-widest">Project 0{i+1}</div>
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, j) => (
                      <span key={j} className="px-2 py-1 bg-white/10 rounded text-[10px] font-mono uppercase tracking-tighter">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <a href="#" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                      <span className="text-sm font-bold">View Full Report</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">The Problem</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.problem}</p>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-6 mb-3">Why It Matters</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.whyItMatters}</p>
                  </div>
                  <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">Results & Impact</h4>
                    <p className="text-emerald-50 text-sm leading-relaxed mb-4">{project.results}</p>
                    <div className="pt-4 border-t border-emerald-500/20">
                      <h4 className="text-[10px] font-bold text-emerald-400/60 uppercase tracking-widest mb-2">Architecture</h4>
                      <p className="text-[11px] font-mono text-emerald-200/80 italic">{project.architecture}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Skills */}
      <section className="section-padding grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <SectionHeading icon={Layout}>Experience</SectionHeading>
          <div className="space-y-12">
            {PORTFOLIO_DATA.experience.map((exp, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-slate-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-4 border-white"></div>
                <div className="mb-2 flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                  <span className="text-sm font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <p className="text-slate-500 font-medium mb-4">{exp.company}</p>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                      <ChevronRight size={16} className="mt-1 text-slate-400 shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SectionHeading icon={BarChart3}>Skills</SectionHeading>
          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Analytical</h4>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.skills.analytical.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Creative & Digital</h4>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.skills.creative.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Tools</h4>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.skills.tools.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-sm font-mono tracking-tighter">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Certifications</h4>
            <div className="space-y-3">
              {PORTFOLIO_DATA.achievements.map((ach, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  {ach}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8">
              Ready to drive measurable impact?
            </h2>
            <p className="text-slate-400 text-lg mb-12">
              I'm currently seeking internship opportunities where I can apply my analytical skills to real-world business challenges. Let's talk about how I can contribute to your team.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a href="mailto:maheshkumar1652005@gmail.com" className="w-full md:w-auto px-10 py-5 bg-white text-slate-900 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:scale-105 transition-all">
                <Mail size={24} /> Email Me
              </a>
              <a href="https://linkedin.com/in/mahesh-kumar" target="_blank" className="w-full md:w-auto px-10 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-white/20 transition-all">
                <Linkedin size={24} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO & Footer */}
      <footer className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">SEO Bio</h4>
            <p className="text-sm text-slate-500 leading-relaxed italic">
              {PORTFOLIO_DATA.seoBio}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Strategic Suggestions</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.suggestions.map((sug, i) => (
                <li key={i} className="text-xs text-slate-500 flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span> {sug}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-slate-100">
          <p className="text-sm text-slate-400 font-mono">© 2024 G.MAHESH_KUMAR. ANALYST_PORTFOLIO.v1</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
