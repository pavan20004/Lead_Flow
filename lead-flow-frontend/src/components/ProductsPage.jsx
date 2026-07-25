import React, { useState } from 'react';
import {
  TrendingUp,
  UserCheck,
  Boxes,
  Headphones,
  Kanban,
  BarChart3,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const PRODUCTS = [
  {
    id: 'sales-crm',
    title: 'Sales CRM',
    category: 'Sales & Growth',
    description: 'Manage leads, customers, sales pipelines, and follow-ups in one place.',
    icon: TrendingUp,
    color: 'from-blue-600 to-indigo-600',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    features: ['Pipeline Lifecycle Management', 'Automated Lead Assignment', 'Activity Audit Trail', 'Team Performance Tracking']
  },
  {
    id: 'hr-management',
    title: 'HR Management System',
    category: 'Human Resources',
    description: 'Manage employees, attendance, leave requests, and payroll.',
    icon: UserCheck,
    color: 'from-purple-600 to-violet-600',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    features: ['Employee Directory', 'Attendance & Leave Tracking', 'Automated Payroll Processing', 'Performance Reviews']
  },
  {
    id: 'inventory-mgmt',
    title: 'Inventory Management',
    category: 'Supply Chain',
    description: 'Track products, stock levels, suppliers, and inventory movement.',
    icon: Boxes,
    color: 'from-emerald-600 to-teal-600',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    features: ['Real-time Stock Tracking', 'Supplier Orders & Purchase POs', 'Low-stock Alerts', 'Multi-warehouse Support']
  },
  {
    id: 'customer-support',
    title: 'Customer Support Platform',
    category: 'Customer Experience',
    description: 'Manage customer tickets, complaints, and support requests.',
    icon: Headphones,
    color: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    features: ['Omnichannel Ticketing', 'SLA Response Tracking', 'Knowledge Base & FAQs', 'Customer Satisfaction CSAT']
  },
  {
    id: 'project-mgmt',
    title: 'Project Management',
    category: 'Productivity',
    description: 'Plan projects, assign tasks, track progress, and collaborate with teams.',
    icon: Kanban,
    color: 'from-sky-600 to-cyan-600',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    features: ['Gantt & Kanban Views', 'Task Delegation & Deadlines', 'File Sharing & Docs', 'Time Tracking']
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    category: 'Business Intelligence',
    description: 'Monitor business performance, sales metrics, and reports in real time.',
    icon: BarChart3,
    color: 'from-rose-600 to-pink-600',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    features: ['Real-time BI Dashboards', 'Custom Revenue Reports', 'Sales Conversion Funnels', 'Export CSV/PDF Data']
  }
];

export default function ProductsPage({ onSelectProductForInquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Sales & Growth', 'Human Resources', 'Supply Chain', 'Customer Experience', 'Productivity', 'Business Intelligence'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 text-slate-800">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-600" />
            LeadFlow Product Suite
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Powerful enterprise software built for modern business growth.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg font-medium">
            Explore our modular product ecosystem designed to streamline sales, HR, operations, support, and analytics.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-full transition ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => {
            const IconComponent = p.icon;
            return (
              <div
                key={p.id}
                className="bg-white rounded-3xl p-7 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 hover:shadow-2xl transition duration-300 group"
              >
                <div>
                  {/* Top Category Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} text-white flex items-center justify-center shadow-lg shadow-indigo-500/10`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${p.badgeColor}`}>
                      {p.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition mb-3">
                    {p.title}
                  </h3>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                    {p.description}
                  </p>

                  {/* Key Capabilities */}
                  <div className="space-y-2 mb-8">
                    {p.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Action */}
                <button
                  onClick={() => onSelectProductForInquiry(p.title)}
                  className="w-full py-3 px-5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs rounded-full shadow-md transition flex items-center justify-center gap-2 group-hover:bg-blue-600"
                >
                  Request Quote / Inquiry
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Need a custom bundle or custom enterprise integration?
            </h2>
            <p className="text-slate-300 text-sm font-medium">
              Talk directly with our solutions architecture team to build a custom solution for your team.
            </p>
          </div>
          <button
            onClick={() => onSelectProductForInquiry('Custom Solution Bundle')}
            className="px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-full shadow-lg shadow-rose-600/30 transition shrink-0"
          >
            Contact Solutions Team
          </button>
        </div>

      </div>
    </div>
  );
}
