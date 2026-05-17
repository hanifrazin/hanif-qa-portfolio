import React, { useState } from 'react';
import {
  Briefcase,
  Code2,
  TerminalSquare,
  Award,
  CheckCircle2,
  Mail,
  Phone,
  Link,
  ChevronRight,
  Database,
  LayoutTemplate,
  ServerCog
} from 'lucide-react';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('experience');

  const stats = [
    { label: 'Years Experience', value: '4+', icon: Award },
    { label: 'API Test Cases', value: '500+', icon: ServerCog },
    { label: 'Execution Reliability', value: '>90%', icon: CheckCircle2 },
    { label: 'CLI Tools Built', value: '2', icon: TerminalSquare },
  ];

  const experiences = [
    {
      company: 'PT Bank Negara Indonesia (Persero) Tbk',
      agency: 'PT NTT Indonesia Technology',
      role: 'QA Automation Engineer',
      period: 'Dec 2025 - Present',
      highlights: [
        'Automated 500+ API test cases (Sandbox & B2B) using Katalon, achieving 90% UAT coverage.',
        'Sustained >95% daily execution stability via continuous script optimization.',
        'Developed 250+ Web UI test cases, establishing a foundational framework for functional testing.',
        'Reduced requirement revisions by 25% through standardized cross-team API validation.'
      ]
    },
    {
      company: 'PT Loket Pintar Indonesia',
      agency: 'PT Indivara Sejahtera',
      role: 'Quality Assurance Engineer',
      period: 'Jul 2025 - Oct 2025',
      highlights: [
        'Managed 170+ functional test cases per sprint (45% of team workload) with zero QA bottlenecks.',
        'Reduced test case creation time by 66% using Generative AI and custom CLI tools for Gherkin syntax.',
        'Mentored 3 QA interns and trialed advanced tools like AgentQ and Squash Test for DevOps integration.'
      ]
    },
    {
      company: 'Prakerja (Kemenko)',
      agency: 'PMO Prakerja',
      role: 'QA Engineer',
      period: 'May 2024 - Dec 2024',
      highlights: [
        'Accelerated release cycles by reducing manual regression time by 30% using Playwright and Postman.',
        'Intercepted critical edge cases, reducing post-release production defects by 20%.',
        'Coordinated test planning, providing visibility to cross-functional teams prior to deployment.'
      ]
    },
    {
      company: 'PT Moladin Digital Indonesia',
      agency: 'Core Operations & MOFI',
      role: 'Middle QA Engineer',
      period: 'Aug 2022 - Jan 2024',
      highlights: [
        'Maintained 95% E2E coverage during AWS to GCP cloud migration.',
        'Achieved >97% feature coverage via TestRail and Allure.',
        'Expanded API automation using Playwright by 20%, driving faster feedback cycles.'
      ]
    },
    {
      company: 'PT Moladin Digital Indonesia',
      agency: 'Core Operations',
      role: 'Junior QA Engineer',
      period: 'Dec 2021 - Jul 2022',
      highlights: [
        'Modernized test management by migrating legacy test cases from Google Sheets to TestRail.',
        'Ensured >90% bug verification rate prior to release by validating features against PRDs.',
        'Reduced onboarding time for new QA members by 50% through product knowledge and tool training.'
      ]
    }
  ];

  const skills = [
    { category: 'Frameworks', items: ['Playwright', 'Katalon', 'Cypress', 'Mocha Chai', 'Jest', 'Supertest'], icon: LayoutTemplate },
    { category: 'API Tools', items: ['Postman', 'Apidog'], icon: ServerCog },
    { category: 'Database', items: ['MySQL', 'PostgreSQL'], icon: Database },
    { category: 'Programming', items: ['JavaScript', 'Python', 'Groovy'], icon: Code2 },
    { category: 'Collaboration Tools & TCMS', items: ['TestRail', 'Jira', 'GitLab', 'AgentQ', 'SquashTM', 'Mixpanel'], icon: TerminalSquare },
  ];

  const projects = [
    {
      name: 'Payload to Sheet CLI',
      desc: 'Developed a CLI script to automatically map and flatten nested JSON payloads into Excel. Removed manual data entry bottlenecks and accelerated Data-Driven Testing (DDT) preparation for Katalon.',
      tags: ['Python', 'CLI']
    },
    {
      name: 'Gherkinator CLI',
      desc: 'Built a parser to convert standard Gherkin (BDD) syntax into structured Excel tables. Eliminated manual formatting and streamlined test case documentation by 66%.',
      tags: ['BDD', 'JS', 'CLI']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200">
      {/* Header / Hero Section */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
              Hanif Razin Rahmatullah
            </h1>
            <h2 className="text-xl md:text-2xl text-blue-600 font-medium mb-4">
              QA Automation Engineer
            </h2>
            <p className="text-slate-600 max-w-2xl leading-relaxed">
              Equipped with strong analytical skills and solid programming fundamentals. Specializing in comprehensive API testing to scalable automation alongside Web UI testing. Proactive in <strong>shift-left collaboration</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-600 w-full md:w-auto">
            <a href="mailto:hanifrazin@gmail.com" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Mail className="w-4 h-4" /> hanifrazin@gmail.com
            </a>
            <a href="tel:+6285778475279" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Phone className="w-4 h-4" /> +62-857-7847-5279
            </a>
            <a href="https://linkedin.com/in/hanifrazin/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Link className="w-4 h-4" /> linkedin.com/in/hanifrazin
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl mb-3">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Two Column Layout for Desktop */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* Main Content (Left) */}
          <div className="md:col-span-2 space-y-12">

            {/* Experience Tabs/Timeline */}
            <section>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">Experience Highlights</h2>
              </div>
              <div className="space-y-6">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{exp.role}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-12">

            {/* Skills */}
            <section>
              <div className="flex items-center gap-2 mb-6">
                <Code2 className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">Tech Stack</h2>
              </div>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <skillGroup.icon className="w-4 h-4 text-slate-400" />
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{skillGroup.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Custom Projects */}
            <section>
              <div className="flex items-center gap-2 mb-6">
                <TerminalSquare className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">Initiatives & CLI</h2>
              </div>
              <div className="space-y-4">
                {projects.map((project, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-md text-white">
                    <h3 className="text-lg font-bold mb-2 text-blue-300">{project.name}</h3>
                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-white/10 text-white/90 text-[10px] font-bold uppercase tracking-wider rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center mt-12">
        <p className="text-sm">© 2026 Hanif Razin. Automated & Optimized for Quality.</p>
      </footer>
    </div>
  );
};

export default Portfolio;