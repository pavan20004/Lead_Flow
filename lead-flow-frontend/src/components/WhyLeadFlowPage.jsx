import React, { useState } from 'react';
import {
  Zap,
  ShieldCheck,
  BarChart3,
  Users,
  Workflow,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  TrendingUp,
  Clock,
  Target,
  ChevronDown,
  Layers,
  Award,
  Bot,
  Lock,
  Headphones
} from 'lucide-react';

export default function WhyLeadFlowPage({ onContactSales, onExploreProducts }) {
  // State for Interactive ROI Calculator
  const [teamSize, setTeamSize] = useState(15);
  const [monthlyLeads, setMonthlyLeads] = useState(1200);

  // State for FAQ Accordion
  const [openFaq, setOpenFaq] = useState(0);

  // ROI Calculations
  const hoursSavedPerRep = Math.round((monthlyLeads / teamSize) * 0.45);
  const totalHoursSaved = hoursSavedPerRep * teamSize;
  const estimatedRevenueGain = Math.round(monthlyLeads * 0.08 * 850);

  const pillars = [
    {
      icon: Zap,
      title: 'Sub-Second Lead Routing & Velocity',
      color: 'from-amber-500 to-orange-600',
      badge: 'Speed & Conversion',
      description: 'Automatically score, triage, and route incoming leads to the right sales rep in under 500 milliseconds. Stop losing hot prospects to delayed follow-ups.',
      highlights: ['Instant round-robin & rule-based assignment', 'Automated SLA escalation triggers', 'Zero manual lead intake lag']
    },
    {
      icon: Layers,
      title: 'Full 360° Lifecycle Transparency',
      color: 'from-blue-600 to-indigo-600',
      badge: 'Audit & Accountability',
      description: 'Complete timeline history of every lead action, status change, notes update, and assignment shift. Total team accountability with granular audit logs.',
      highlights: ['Immutable activity audit logs', 'Kanban stage progress tracking', 'Lead ownership transition history']
    },
    {
      icon: Workflow,
      title: 'Unified Multi-Product Ecosystem',
      color: 'from-purple-600 to-violet-600',
      badge: 'All-In-One Platform',
      description: 'Connect sales pipelines directly with HR team management, inventory tracking, customer support, and executive BI analytics under a single roof.',
      highlights: ['Native cross-module data flow', 'Single sign-on & unified directory', 'Eliminates 5+ disconnected SaaS tools']
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Role Governance & RBAC',
      color: 'from-emerald-600 to-teal-600',
      badge: 'Security & Control',
      description: 'Enforce strict separation of duties between Admins and Members. Members focus strictly on assigned leads while Admins maintain full operational governance.',
      highlights: ['Granular role-based access control', 'JWT token authentication & session security', 'REST API payload validation']
    },
    {
      icon: BarChart3,
      title: 'Real-Time Revenue & Conversion Analytics',
      color: 'from-rose-600 to-pink-600',
      badge: 'Data Intelligence',
      description: 'Visualize sales velocity, funnel bottlenecks, rep productivity, and conversion ratios with live dynamic charts and exportable reporting metrics.',
      highlights: ['Live pipeline stage heatmaps', 'Individual & team KPI scorecards', 'One-click CSV data exports']
    },
    {
      icon: Bot,
      title: 'Frictionless Modern User Experience',
      color: 'from-sky-600 to-cyan-600',
      badge: 'High Adoption UX',
      description: 'Designed for high-velocity teams who hate clunky enterprise software. Blazing fast React architecture with zero page-load bloat.',
      highlights: ['Intuitive modal workflow popups', 'Responsive mobile & desktop views', 'Clean & crisp modern aesthetic']
    }
  ];

  const comparisons = [
    { feature: 'Instant Automated Lead Assignment', leadflow: true, legacy: false, detail: 'Dynamic score & capacity routing in <500ms' },
    { feature: '360° Immutable Activity Audit Trail', leadflow: true, legacy: 'Partial', detail: 'Tracks all field changes & ownership history' },
    { feature: 'Integrated Product Suite (HR, Support, BI)', leadflow: true, legacy: false, detail: 'Single unified platform vs costly third-party add-ons' },
    { feature: 'Role-Based Member vs Admin Workspaces', leadflow: true, legacy: true, detail: 'Tailored views for sales reps vs pipeline managers' },
    { feature: 'Sub-Second React & Vite Performance', leadflow: true, legacy: false, detail: 'Zero reload delays or clunky page transitions' },
    { feature: 'Predictable All-Inclusive Pricing', leadflow: true, legacy: false, detail: 'No hidden per-feature upcharges or seat locks' }
  ];

  const testimonials = [
    {
      quote: "LeadFlow completely transformed our sales response time. Leads used to sit in a queue for 4 hours — now they are assigned and contacted in under 3 minutes. Our conversion jumped by 38% in 60 days.",
      name: "Sarah Jenkins",
      role: "VP of Enterprise Sales",
      company: "Apex Tech Systems",
      metric: "+38% Conversion"
    },
    {
      quote: "The unified visibility between our sales pipeline and team management is unprecedented. Having audit trails for every lead transition gives our admin team complete peace of mind.",
      name: "Marcus Vance",
      role: "Director of Business Operations",
      company: "CloudScale Logistics",
      metric: "12 hrs/wk Saved per Rep"
    },
    {
      quote: "We replaced three separate SaaS subscriptions with LeadFlow's integrated platform. Our sales team actually loves using it because it's fast, sleek, and intuitive.",
      name: "Elena Rostova",
      role: "Head of Growth",
      company: "Vanguard Global",
      metric: "$140k Annual SaaS Savings"
    }
  ];

  const faqs = [
    {
      question: "How long does it take to deploy LeadFlow for our team?",
      answer: "LeadFlow is ready right out of the box. You can configure your sales team members, set up lead sources, and begin capturing and routing leads in less than 15 minutes without any complex code integrations."
    },
    {
      question: "How does LeadFlow secure sensitive lead and customer data?",
      answer: "LeadFlow employs enterprise-grade JWT session authentication, strict Role-Based Access Control (RBAC), and server-side request validation. Member reps only see leads assigned to them, while Admins retain complete oversight."
    },
    {
      question: "Can LeadFlow handle high volume incoming leads during peak marketing campaigns?",
      answer: "Yes! LeadFlow's asynchronous backend architecture and lightweight React frontend are engineered for high throughput, effortlessly handling thousands of simultaneous lead submissions without latency."
    },
    {
      question: "What makes LeadFlow different from legacy CRMs like Salesforce or HubSpot?",
      answer: "Legacy CRMs are often slow, bloated, difficult to navigate, and charge heavy add-on fees for basic features. LeadFlow delivers a fast, modern, unified experience with built-in audit trails, lead routing, and cross-department suite integration out of the box."
    },
    {
      question: "Can we integrate custom product lines or inquiry forms with LeadFlow?",
      answer: "Absolutely. LeadFlow features a public inquiry capture portal and robust REST APIs that allow you to feed leads directly into your pipeline from custom web apps, marketing landing pages, or mobile clients."
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32 border-b border-slate-200">
        {/* Background Glowing Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-200/40 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-200/40 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold shadow-xs">
              <Sparkles className="w-4 h-4 text-rose-600 animate-pulse" />
              <span>The Next-Generation Sales & Lead Intelligence Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Why Revenue Leaders Choose{' '}
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                LeadFlow
              </span>{' '}
              Over Legacy CRMs
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">
              Eliminate pipeline drop-off, automate instant lead routing, and empower sales reps with full lifecycle intelligence — all in one blazingly fast unified workspace.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onContactSales}
                className="w-full sm:w-auto px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm sm:text-base rounded-full shadow-xl shadow-rose-600/20 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                Start Free / Contact Sales
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-sm sm:text-base rounded-full shadow-md transition flex items-center justify-center gap-2"
              >
                Explore Product Suite
              </button>
            </div>

            {/* Key Platform Stats Highlights */}
            <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto border-t border-slate-200">
              <div className="p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-3xl sm:text-4xl font-extrabold text-rose-600 font-mono">3.4x</div>
                <div className="text-xs sm:text-sm text-slate-600 font-bold mt-1">Faster Lead Response</div>
              </div>
              <div className="p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 font-mono">42%</div>
                <div className="text-xs sm:text-sm text-slate-600 font-bold mt-1">Pipeline Conversion Lift</div>
              </div>
              <div className="p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">&lt; 500ms</div>
                <div className="text-xs sm:text-sm text-slate-600 font-bold mt-1">Automated Routing Speed</div>
              </div>
              <div className="p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 font-mono">100%</div>
                <div className="text-xs sm:text-sm text-slate-600 font-bold mt-1">Audit Trail Accuracy</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE PILLARS SECTION */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Engineered for Enterprise Growth
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Six Core Reasons Teams Upgrade to LeadFlow
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-medium">
              Everything your revenue team needs to capture, assign, nurture, and close deals efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/50 hover:border-slate-300 transition duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pillar.color} text-white flex items-center justify-center shadow-md`}>
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-rose-600 transition mb-3">
                      {pillar.title}
                    </h3>
                    
                    <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-slate-100">
                      {pillar.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* INTERACTIVE ROI & PRODUCTIVITY CALCULATOR */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Description */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                Interactive ROI Calculator
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Calculate How Much Time & Revenue Your Sales Team Gains
              </h2>

              <p className="text-slate-600 text-base leading-relaxed font-medium">
                Legacy manual lead processing drains rep productivity. Adjust your sales team size and monthly lead volume to estimate your monthly efficiency gains with LeadFlow.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                  <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Eliminate 45+ minutes of manual lead entry & update tasks per lead.</span>
                </div>
                <div className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                  <Target className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Reach prospects within 5 minutes when buying intent is highest.</span>
                </div>
              </div>
            </div>

            {/* Right Calculator Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl shadow-slate-200/70 space-y-8">
              
              {/* Sliders Input */}
              <div className="space-y-6">
                
                {/* Team Size Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900">
                    <span>Sales Representatives:</span>
                    <span className="text-rose-600 font-mono text-base">{teamSize} Reps</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="100"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>2 reps</span>
                    <span>50 reps</span>
                    <span>100 reps</span>
                  </div>
                </div>

                {/* Monthly Leads Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900">
                    <span>Monthly Inbound Leads:</span>
                    <span className="text-rose-600 font-mono text-base">{monthlyLeads.toLocaleString()} Leads</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="100"
                    value={monthlyLeads}
                    onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>100 leads</span>
                    <span>5,000 leads</span>
                    <span>10,000 leads</span>
                  </div>
                </div>

              </div>

              {/* Dynamic Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Hours Saved / Rep</div>
                  <div className="text-3xl font-extrabold text-rose-600 font-mono mt-2">{hoursSavedPerRep} hrs</div>
                  <div className="text-[11px] text-slate-500 font-medium mt-1">Per month</div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Team Hours Saved</div>
                  <div className="text-3xl font-extrabold text-indigo-600 font-mono mt-2">{totalHoursSaved.toLocaleString()} hrs</div>
                  <div className="text-[11px] text-slate-500 font-medium mt-1">Every month</div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Est. Revenue Lift</div>
                  <div className="text-3xl font-extrabold text-emerald-600 font-mono mt-2">${estimatedRevenueGain.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-500 font-medium mt-1">Projected growth</div>
                </div>

              </div>

              <div className="text-center pt-2">
                <button
                  onClick={onContactSales}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-full transition shadow-md inline-flex items-center gap-2"
                >
                  Unlock Your ROI with LeadFlow
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FEATURE COMPARISON MATRIX */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              Side-by-Side Comparison
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              LeadFlow vs. Legacy CRMs
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-medium">
              See how LeadFlow stacks up against traditional, complex enterprise CRM tools.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-6 text-sm font-bold text-slate-900">Platform Capability</th>
                  <th className="p-6 text-sm font-bold text-rose-700 text-center bg-rose-50/50 border-x border-slate-200">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">LF</div>
                      <span>LeadFlow</span>
                    </div>
                  </th>
                  <th className="p-6 text-sm font-bold text-slate-500 text-center">Legacy CRMs</th>
                  <th className="p-6 text-sm font-bold text-slate-600">Impact & Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {comparisons.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition">
                    <td className="p-6 font-bold text-slate-900">{row.feature}</td>
                    
                    <td className="p-6 text-center bg-rose-50/20 border-x border-slate-200">
                      {row.leadflow === true ? (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-700">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-slate-500">{row.leadflow}</span>
                      )}
                    </td>

                    <td className="p-6 text-center">
                      {row.legacy === false ? (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-rose-100 text-rose-600">
                          <XCircle className="w-5 h-5" />
                        </div>
                      ) : row.legacy === true ? (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-700">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-amber-700 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200">
                          {row.legacy}
                        </span>
                      )}
                    </td>

                    <td className="p-6 text-xs text-slate-600 font-semibold">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* CUSTOMER SUCCESS & SOCIAL PROOF */}
      <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" />
              Trusted by Top Sales Teams
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Real Results from High-Growth Revenue Organizations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col justify-between space-y-6 shadow-xl shadow-slate-200/50">
                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                    {t.metric}
                  </div>
                  <p className="text-slate-700 text-sm font-medium leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500 font-medium">{t.role}</div>
                  </div>
                  <div className="text-xs font-bold text-indigo-700 px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-200">
                    {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider">
              <Headphones className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Got Questions? We’ve Got Answers.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-slate-900 text-base sm:text-lg">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-rose-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm font-medium leading-relaxed border-t border-slate-200/60 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* BOTTOM CALL TO ACTION BANNER */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to accelerate your revenue pipeline with LeadFlow?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-medium max-w-xl">
                Get in touch with our sales team today to set up your workspace or explore custom enterprise bundles.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <button
                onClick={onContactSales}
                className="px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-full shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2"
              >
                Contact Sales Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreProducts}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-full border border-slate-700 transition"
              >
                View Product Suite
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
