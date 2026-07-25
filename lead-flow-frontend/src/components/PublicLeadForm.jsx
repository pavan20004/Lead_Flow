import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Check,
  ArrowRight,
  Sparkles,
  Mail,
  User,
  Phone,
  Globe,
  Building,
  Star,
  ChevronDown,
  FileText,
  Search
} from 'lucide-react';
import { apiFetch } from '../api';

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
  "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada",
  "Chile", "China", "Colombia", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Dominican Republic",
  "Ecuador", "Egypt", "El Salvador", "Estonia", "Ethiopia", "Fiji", "Finland", "France", "Georgia", "Germany",
  "Ghana", "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran",
  "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kuwait",
  "Latvia", "Lebanon", "Lithuania", "Luxembourg", "Malaysia", "Maldives", "Malta", "Mexico", "Moldova", "Monaco",
  "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Nigeria",
  "Norway", "Oman", "Pakistan", "Panama", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar",
  "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia", "Slovenia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Taiwan", "Tanzania", "Thailand", "Tunisia", "Turkey",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Venezuela", "Vietnam", "Zambia", "Zimbabwe", "Other"
];

export default function PublicLeadForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    productInterest: 'Customer Data Platform (CDP)',
    description: ''
  });

  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  // Searchable Country Dropdown State
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  const filteredCountries = COUNTRIES.filter((c) =>
    c.toLowerCase().includes(countrySearch.trim().toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setStatus({
        type: 'error',
        message: 'Phone number must contain exactly 10 digits.'
      });
      setLoading(false);
      return;
    }

    try {
      const fullContactName = `${formData.firstName.trim()} ${formData.lastName.trim()}`;
      const titleRequirement = `${formData.productInterest} Inquiry`;

      const payload = {
        title: titleRequirement,
        contactName: fullContactName,
        contactEmail: formData.email,
        contactPhone: cleanPhone,
        company: formData.companyName.trim() || (formData.country ? `Region: ${formData.country}` : 'Independent'),
        source: 'Contact Sales Page',
        initialNote: `Company: ${formData.companyName.trim() || 'N/A'}, Product Interest: ${formData.productInterest}${formData.description ? `. Description: ${formData.description}` : ''}`
      };

      const res = await apiFetch('/api/public/leads', 'POST', payload);
      setStatus({
        type: 'success',
        message: `Thank you! Your sales inquiry has been received (Ref #${res.id}). A product expert will reach out within one business day.`
      });

      setFormData({
        firstName: '',
        lastName: '',
        companyName: '',
        email: '',
        phone: '',
        country: '',
        productInterest: 'Customer Data Platform (CDP)',
        description: ''
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Failed to submit form. Please verify fields and try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "What happens after I submit this form?",
      a: "An enterprise sales specialist will review your business requirements and contact you via email or phone within 1 business day with a customized demo and pricing roadmap."
    },
    {
      q: "Can I request a custom product trial?",
      a: "Yes! During your initial consultation, we can activate a 14-day dedicated sandbox environment pre-loaded with sample pipeline data for your sales team."
    },
    {
      q: "Is there any setup fee for onboarding?",
      a: "No hidden setup fees. All standard onboarding guidance, live technical support, and account migration tools are included out of the box."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 relative overflow-hidden font-sans">
      
      {/* Background Subtle Gradient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] bg-indigo-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-4 h-4 text-rose-600 animate-pulse" />
            Enterprise Sales & Product Advisory
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Transform Your Sales Pipeline with{' '}
            <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
              LeadFlow
            </span>
          </h1>
          
          <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
            Connect directly with our solutions architecture team to accelerate lead distribution, automate sales routing, and boost revenue conversion.
          </p>
        </div>

        {/* Live Metrics Ticker Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-5xl mx-auto animate-slide-up">
          <div className="bg-white/80 rounded-2xl p-5 border border-slate-200 shadow-md shadow-slate-200/50 backdrop-blur text-center hover-lift transition">
            <div className="text-2xl sm:text-3xl font-extrabold text-rose-600 font-mono">&lt; 500ms</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Lead Routing Speed</div>
          </div>
          <div className="bg-white/80 rounded-2xl p-5 border border-slate-200 shadow-md shadow-slate-200/50 backdrop-blur text-center hover-lift transition">
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 font-mono">3.4x</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Sales Conversion Boost</div>
          </div>
          <div className="bg-white/80 rounded-2xl p-5 border border-slate-200 shadow-md shadow-slate-200/50 backdrop-blur text-center hover-lift transition">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-mono">100%</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Activity Audit Trail</div>
          </div>
          <div className="bg-white/80 rounded-2xl p-5 border border-slate-200 shadow-md shadow-slate-200/50 backdrop-blur text-center hover-lift transition">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-mono">500k+</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Leads Processed</div>
          </div>
        </div>

        {/* 2-Column Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Value Prop & Features */}
          <div className="lg:col-span-6 space-y-8 lg:pr-4">
            
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-700 bg-rose-100 px-3.5 py-1.5 rounded-full border border-rose-200 inline-block">
                Why Contact Sales
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Get tailored guidance, custom pricing, and rapid onboarding.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                Submit your inquiry to receive custom recommendations matched to your team's specific workflow:
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="space-y-4">
              {[
                {
                  title: 'Tailored Product Recommendation',
                  desc: 'Detailed breakdown for Lead Management, CDP, SMS & Voice APIs, and Email Automation.'
                },
                {
                  title: 'Automated Lead SLA Feasibility',
                  desc: 'Step-by-step roadmap to route leads to sales reps in under 5 minutes.'
                },
                {
                  title: 'Enterprise Security & Role Governance',
                  desc: 'Comprehensive overview of RBAC access controls, JWT security, and audit logging.'
                },
                {
                  title: 'Transparent Pricing & ROI Timeline',
                  desc: 'Clear cost estimation without hidden seat-lock surcharges or setup fees.'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 transition group">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof Quote Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl shadow-slate-200/60 space-y-4">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium italic leading-relaxed">
                "LeadFlow slashed our lead response time from 3 hours to under 2 minutes. Our sales team conversion rate jumped by 42% in our very first month."
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <div>
                  <div className="font-bold text-slate-900">David Miller</div>
                  <div className="text-slate-500 font-medium">VP of Revenue, FinTech Global</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  +42% Conversion
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Sales Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-2xl shadow-slate-200/70">
              
              <div className="mb-6 space-y-1">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Request Sales Advisory</h3>
                <p className="text-xs text-slate-500 font-medium">Fill in your details and our team will get in touch shortly.</p>
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-2xl mb-6 flex items-start gap-3 text-xs font-semibold ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" /> First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" /> Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-slate-400" /> Company / Organization Name
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Corp / Enterprise Ltd"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                  />
                </div>

                {/* Business Email & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setFormData({ ...formData, phone: digitsOnly });
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                    />
                  </div>
                </div>

                {/* Searchable Country Dropdown */}
                <div className="relative">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400" /> Region / Country
                  </label>
                  
                  {/* Trigger Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setCountryOpen(!countryOpen);
                      setCountrySearch('');
                    }}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-left text-slate-900 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition flex items-center justify-between shadow-2xs"
                  >
                    <span className={formData.country ? 'font-semibold text-slate-900' : 'text-slate-400 font-normal'}>
                      {formData.country || 'Select Region / Country...'}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${countryOpen ? 'rotate-180 text-rose-600' : ''}`} />
                  </button>

                  {/* Dropdown Popover */}
                  {countryOpen && (
                    <div
                      onMouseLeave={() => setCountryOpen(false)}
                      className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-2 text-sm animate-fade-in"
                    >
                      {/* Search Input Bar */}
                      <div className="relative mb-2">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          autoFocus
                          placeholder="Type to search country..."
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-500 focus:bg-white transition"
                        />
                      </div>

                      {/* Options List */}
                      <div className="max-h-56 overflow-y-auto space-y-0.5 pr-1">
                        {filteredCountries.length === 0 ? (
                          <div className="p-3 text-xs text-slate-400 text-center font-medium">
                            No countries found matching "{countrySearch}"
                          </div>
                        ) : (
                          filteredCountries.map((c) => {
                            const isSelected = formData.country === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => {
                                  setFormData({ ...formData, country: c });
                                  setCountryOpen(false);
                                  setCountrySearch('');
                                }}
                                className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-lg flex items-center justify-between transition ${
                                  isSelected
                                    ? 'bg-rose-50 text-rose-700 font-bold'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                              >
                                <span>{c}</span>
                                {isSelected && <Check className="w-3.5 h-3.5 text-rose-600" />}
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Primary Product Interest Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-slate-400" /> Primary Solution Need
                  </label>
                  <select
                    value={formData.productInterest}
                    onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                  >
                    <option value="Customer Data Platform (CDP)">Customer Data Platform (CDP)</option>
                    <option value="Voice & SMS APIs">Voice & SMS Automation APIs</option>
                    <option value="Email Automation">Email Lifecycle Automation</option>
                    <option value="Enterprise Security & Auth">Enterprise Security & Role Governance</option>
                  </select>
                </div>

                {/* Additional Description / Requirements */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" /> Description / Specific Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your team's use case, volume, or specific requirements..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition resize-none"
                  />
                </div>

                {/* Legal Disclaimer Copy */}
                <div className="text-[11px] text-slate-500 leading-normal space-y-1 pt-1 font-medium">
                  <p>
                    By submitting this form, you agree to receive product communications from LeadFlow. Unsubscribe anytime.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-600/20 transition transform active:scale-[0.99] flex items-center justify-center gap-2 group mt-4"
                >
                  {loading ? (
                    'Submitting Inquiry...'
                  ) : (
                    <>
                      Contact Sales Solutions
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* Bottom FAQ Section */}
        <div className="mt-20 border-t border-slate-200 pt-14 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h3>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-bold text-sm text-slate-800"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180 text-rose-600' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-600 font-medium leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
