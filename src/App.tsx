/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Compass, 
  BarChart3, 
  FlaskConical, 
  BrainCircuit, 
  UserCircle, 
  ChevronRight, 
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  Zap,
  GraduationCap,
  Briefcase,
  Target,
  Search,
  Cpu,
  Stethoscope,
  Palette,
  Globe,
  Info,
  LineChart,
  Activity,
  Lightbulb,
  BookOpen,
  Trophy,
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { DOMAINS, ROLES, TRENDS, INITIAL_USER } from './data';
import { UserProfile, UserMode, CareerRole, MarketTrend } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

type Section = 'Insights Feed' | 'Market Insights' | 'Scenario Lab' | 'Strategy Coach' | 'Goals Center' | 'Profile';

export default function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [activeSection, setActiveSection] = useState<Section>('Insights Feed');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [selectedDomain, setSelectedDomain] = useState<string>('tech');

  const toggleMode = () => {
    setUser(prev => ({
      ...prev,
      mode: prev.mode === 'Student' ? 'Professional' : 'Student'
    }));
  };

  const getAIAdvice = async (prompt: string) => {
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setAiResponse(response.text || 'No advice available.');
    } catch (error) {
      console.error("AI Error:", error);
      setAiResponse("Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentFocusGoal = user.goals.find(g => g.isCurrentFocus) || user.goals[0];

  return (
    <div className="flex h-screen bg-[#050505] text-slate-200 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white/[0.01] border-r border-white/[0.08] flex flex-col p-6 z-30">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(79,70,229,0.5)]">
            <Compass className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-glow text-white">Ascend</span>
        </div>

        <nav className="flex-1 space-y-3">
          <NavItem 
            icon={<Compass size={20} />} 
            label="Career Insights Feed" 
            active={activeSection === 'Insights Feed'} 
            onClick={() => setActiveSection('Insights Feed')} 
          />
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="Career Market Insights" 
            active={activeSection === 'Market Insights'} 
            onClick={() => setActiveSection('Market Insights')} 
          />
          <NavItem 
            icon={<FlaskConical size={20} />} 
            label="Career Scenario Lab" 
            active={activeSection === 'Scenario Lab'} 
            onClick={() => setActiveSection('Scenario Lab')} 
          />
          <NavItem 
            icon={<BrainCircuit size={20} />} 
            label="Career Strategy Coach" 
            active={activeSection === 'Strategy Coach'} 
            onClick={() => setActiveSection('Strategy Coach')} 
          />
          <NavItem 
            icon={<Target size={20} />} 
            label="Goals Center" 
            active={activeSection === 'Goals Center'} 
            onClick={() => setActiveSection('Goals Center')} 
          />
          <NavItem 
            icon={<UserCircle size={20} />} 
            label="Career Profile" 
            active={activeSection === 'Profile'} 
            onClick={() => setActiveSection('Profile')} 
          />
        </nav>

        {/* Mode Switcher */}
        <div className="mt-auto p-5 glass-card border-indigo-500/30 bg-indigo-500/5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">User Mode</span>
            <div className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${user.mode === 'Student' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
              {user.mode}
            </div>
          </div>
          <button 
            onClick={toggleMode}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white/[0.05] hover:bg-white/[0.1] rounded-xl transition-all text-xs font-bold border border-white/10 text-slate-200"
          >
            {user.mode === 'Student' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
            Switch to {user.mode === 'Student' ? 'Professional' : 'Student'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative flex flex-col bg-[#050505]">
        {/* Global Goal Header - Always Visible */}
        <div className="sticky top-0 z-20 bg-[#050505]/90 backdrop-blur-xl border-b border-white/[0.08] px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Current Focus</p>
              <h2 className="text-base font-bold text-white tracking-tight">{currentFocusGoal.title}</h2>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right hidden lg:block">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Timeframe</p>
              <p className="text-sm font-bold text-indigo-400">{currentFocusGoal.term}</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setActiveSection('Profile')}
                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold border border-white/10 transition-all text-slate-300"
              >
                Update Goal
              </button>
              <button 
                onClick={() => setActiveSection('Market Insights')}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold shadow-xl shadow-indigo-500/30 transition-all text-white"
              >
                Change Direction
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="p-10 max-w-7xl mx-auto w-full"
          >
            {activeSection === 'Insights Feed' && <InsightsFeed user={user} />}
            {activeSection === 'Market Insights' && <MarketInsights selectedDomain={selectedDomain} setSelectedDomain={setSelectedDomain} />}
            {activeSection === 'Scenario Lab' && <ScenarioLab user={user} getAIAdvice={getAIAdvice} aiResponse={aiResponse} isGenerating={isGenerating} />}
            {activeSection === 'Strategy Coach' && <StrategyCoach user={user} getAIAdvice={getAIAdvice} aiResponse={aiResponse} isGenerating={isGenerating} />}
            {activeSection === 'Goals Center' && <GoalsCenter user={user} setUser={setUser} />}
            {activeSection === 'Profile' && <Profile user={user} setUser={setUser} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`nav-item w-full ${active ? 'nav-item-active' : 'nav-item-inactive'}`}
    >
      {icon}
      <span className="text-sm">{label}</span>
      {active && <motion.div layoutId="active-nav" className="ml-auto w-1.5 h-1.5 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(129,140,248,0.8)]" />}
    </button>
  );
}

// --- Section Components ---

function InsightsFeed({ user }: { user: UserProfile }) {
  const isStudent = user.mode === 'Student';

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl font-bold mb-3 text-glow text-white">
          {isStudent ? 'Your Learning Journey' : 'Professional Growth Feed'}
        </h1>
        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">
          {isStudent 
            ? 'Explore internships, study paths, and future clarity tailored for your academic stage.' 
            : 'Plan your next promotion, skill upgrade, or role change with high-impact professional insights.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-10 space-y-5 border-l-4 border-indigo-500 accent-glow">
          <div className="flex items-center gap-3 text-indigo-400">
            <Zap size={24} />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Market Trend</span>
          </div>
          <h3 className="text-3xl font-bold text-white">AI is changing how we work</h3>
          <p className="text-slate-400 leading-relaxed text-lg">
            {isStudent 
              ? 'Companies are looking for students who understand how to use AI tools in their daily study and projects. Mastering these now will put you ahead of 90% of applicants.' 
              : 'Senior roles now require a deep understanding of how AI can automate team workflows and increase output. Leadership is evolving into AI-orchestration.'}
          </p>
          <button className="flex items-center gap-2 text-indigo-400 font-bold hover:gap-4 transition-all pt-2">
            Read full report <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="glass-card p-10 space-y-5 border-l-4 border-emerald-500">
          <div className="flex items-center gap-3 text-emerald-400">
            <GraduationCap size={24} />
            <span className="text-xs font-black uppercase tracking-[0.2em]">
              {isStudent ? 'Study Guide' : 'Career Strategy'}
            </span>
          </div>
          <h3 className="text-3xl font-bold text-white">Top 5 Skills for 2026</h3>
          <p className="text-slate-400 leading-relaxed text-lg">
            {isStudent 
              ? 'Focus on data storytelling and prompt engineering to stand out during your next internship application. These are the "new literacy" for the next decade.' 
              : 'Strategic thinking and adaptability are the most requested skills for leadership roles this year. Technical skills are the baseline; strategy is the differentiator.'}
          </p>
          <button className="flex items-center gap-2 text-emerald-400 font-bold hover:gap-4 transition-all pt-2">
            Explore paths <ArrowUpRight size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Search className="text-slate-500" size={24} />
          Suggested for you
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROLES.map(role => (
            <div key={role.id} className="glass-card p-8 hover:bg-white/[0.08] transition-all cursor-pointer group border border-white/[0.05]">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-slate-300 group-hover:text-indigo-400 transition-colors border border-white/10 shadow-inner">
                  {role.domainId === 'tech' ? <Cpu size={24} /> : role.domainId === 'health' ? <Stethoscope size={24} /> : <Palette size={24} />}
                </div>
                <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 uppercase tracking-wider">+{role.growthRate}% Growth</span>
              </div>
              <h4 className="font-bold text-xl mb-2 text-white group-hover:text-indigo-300 transition-colors">{role.title}</h4>
              <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">{role.description}</p>
              <div className="flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-widest pt-4 border-t border-white/5">
                <span>{role.salaryRange}</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketInsights({ selectedDomain, setSelectedDomain }: { selectedDomain: string, setSelectedDomain: (d: string) => void }) {
  const chartData = [
    { name: '2023', val: 40 },
    { name: '2024', val: 55 },
    { name: '2025', val: 75 },
    { name: '2026', val: 95 },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-bold mb-3 text-glow text-white">Career Market Insights</h1>
          <p className="text-slate-400 text-xl max-w-2xl">See where the world is heading and find your spot in the future economy.</p>
        </div>
        <div className="flex flex-wrap gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
          {DOMAINS.map(d => (
            <button 
              key={d.id}
              onClick={() => setSelectedDomain(d.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedDomain === d.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/40 border border-indigo-400/30' : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'}`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </header>

      <div className="section-divider" />

      {/* Trends Overview */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
          <TrendingUp className="text-indigo-400" size={28} />
          Market Demand Forecast
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 glass-card p-10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-lg font-bold text-slate-300 flex items-center gap-2">
                <Activity size={20} className="text-indigo-400" />
                Global Demand Growth
              </h3>
              <div className="flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span>Projected Growth</span>
                </div>
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} dy={15} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.8)', padding: '12px 16px' }}
                    itemStyle={{ color: '#fff', fontWeight: 'bold', fontSize: '14px' }}
                    labelStyle={{ color: '#666', marginBottom: '4px', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase' }}
                    cursor={{ stroke: '#6366f1', strokeWidth: 2, strokeDasharray: '5 5' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="val" 
                    stroke="#818cf8" 
                    strokeWidth={6} 
                    fillOpacity={1} 
                    fill="url(#colorVal)" 
                    animationDuration={2500}
                    activeDot={{ r: 8, fill: '#fff', stroke: '#6366f1', strokeWidth: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="lg:col-span-4 glass-card p-10 flex flex-col justify-center text-center space-y-6 accent-glow border-indigo-500/20">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Market Saturation</p>
              <div className="text-7xl font-black text-white text-glow">82%</div>
            </div>
            <p className="text-slate-400 font-medium text-lg leading-relaxed">of new roles in {DOMAINS.find(d => d.id === selectedDomain)?.name} now require advanced digital literacy.</p>
            <div className="pt-6">
              <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '82%' }}
                  transition={{ duration: 2, ease: "circOut" }}
                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.6)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Forecast Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <LineChart className="text-emerald-400" />
          Career Path Forecast
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ForecastCard 
            period="Next 6 Months" 
            title="Skill Acquisition" 
            desc="Focus on foundational AI tools and data literacy. Short-term certifications are highly valued."
            color="indigo"
          />
          <ForecastCard 
            period="1 Year Outlook" 
            title="Role Evolution" 
            desc="Traditional roles will merge with tech. Expect more hybrid titles like 'Digital Health Strategist'."
            color="emerald"
          />
          <ForecastCard 
            period="Long-Term Outlook" 
            title="Market Maturity" 
            desc="Deep specialization in niche domains (e.g., Biotech Ethics) will command the highest premiums."
            color="amber"
          />
        </div>
      </section>

      {/* Skill Demand */}
      <section className="glass-card p-8">
        <h3 className="text-xl font-bold mb-8">Top Skill Demand in {DOMAINS.find(d => d.id === selectedDomain)?.name}</h3>
        <div className="space-y-6">
          {[
            { name: 'Strategic Thinking', val: 90, color: '#6366f1' },
            { name: 'Technical Literacy', val: 85, color: '#10b981' },
            { name: 'Adaptability', val: 95, color: '#f59e0b' },
          ].map(skill => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-300">{skill.name}</span>
                <span style={{ color: skill.color }}>{skill.val}% Demand</span>
              </div>
              <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.val}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color, boxShadow: `0 0 15px ${skill.color}40` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ForecastCard({ period, title, desc, color }: { period: string, title: string, desc: string, color: 'indigo' | 'emerald' | 'amber' }) {
  const colors = {
    indigo: 'border-indigo-500/30 text-indigo-400 bg-indigo-500/5',
    emerald: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5',
    amber: 'border-amber-500/30 text-amber-400 bg-amber-500/5'
  };

  return (
    <div className={`p-8 rounded-2xl border ${colors[color]} space-y-4 relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Activity size={60} />
      </div>
      <span className="text-xs font-black uppercase tracking-[0.2em]">{period}</span>
      <h4 className="text-xl font-bold text-white">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
      <div className={`h-1 w-12 rounded-full ${color === 'indigo' ? 'bg-indigo-500' : color === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
    </div>
  );
}

function ScenarioLab({ user, getAIAdvice, aiResponse, isGenerating }: { user: UserProfile, getAIAdvice: (p: string) => void, aiResponse: string, isGenerating: boolean }) {
  const [scenario, setScenario] = useState('');

  const handleSimulate = () => {
    const prompt = `
      As a career architect, simulate this career scenario for a ${user.mode}: "${scenario}".
      User Profile: ${user.education || user.currentRole}. Skills: ${user.skills.map(s => s.name).join(', ')}.
      Provide a step-by-step simulation of what would happen, the risks, and the rewards.
      Use simple English and a motivating tone.
    `;
    getAIAdvice(prompt);
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold mb-2 text-glow">Career Scenario Lab</h1>
        <p className="text-slate-400 text-lg">Test your "What if?" ideas without any risk.</p>
      </header>

      <div className="glass-card p-8 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Your Scenario</label>
          <textarea 
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            placeholder="e.g., What if I switch from Graphic Design to UI/UX in 6 months?"
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors h-32 resize-none"
          />
        </div>
        <button 
          onClick={handleSimulate}
          disabled={!scenario || isGenerating}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-3 transition-all"
        >
          {isGenerating ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Zap size={20} />}
          Run Simulation
        </button>
      </div>

      {aiResponse && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 prose prose-invert max-w-none"
        >
          <ReactMarkdown>{aiResponse}</ReactMarkdown>
        </motion.div>
      )}
    </div>
  );
}

function StrategyCoach({ user, getAIAdvice, aiResponse, isGenerating }: { user: UserProfile, getAIAdvice: (p: string) => void, aiResponse: string, isGenerating: boolean }) {
  const [question, setQuestion] = useState('');

  const handleAsk = () => {
    const prompt = `
      As a friendly career strategy coach, answer this question for a ${user.mode}: "${question}".
      User Goal: ${user.currentGoal}.
      Provide actionable advice, simple steps, and encouragement.
      Use professional yet simple English.
    `;
    getAIAdvice(prompt);
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold mb-2 text-glow">Career Strategy Coach</h1>
        <p className="text-slate-400 text-lg">Get expert advice on how to win in your career.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3 space-y-4">
          <div className="glass-card p-6 border-indigo-500/20 bg-indigo-500/5">
            <h3 className="font-bold text-indigo-400 mb-2 flex items-center gap-2">
              <Lightbulb size={18} />
              Try asking...
            </h3>
            <ul className="text-sm text-slate-400 space-y-3">
              <li className="cursor-pointer hover:text-indigo-300 transition-colors" onClick={() => setQuestion("How do I get my first internship in tech?")}>• How do I get my first internship in tech?</li>
              <li className="cursor-pointer hover:text-indigo-300 transition-colors" onClick={() => setQuestion("What skills should I learn to become a manager?")}>• What skills should I learn to become a manager?</li>
              <li className="cursor-pointer hover:text-indigo-300 transition-colors" onClick={() => setQuestion("How do I negotiate my first salary?")}>• How do I negotiate my first salary?</li>
            </ul>
          </div>
        </div>

        <div className="lg:flex-1 space-y-6">
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/40">
                <BrainCircuit className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-bold">Coach Gemini</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Always Active</p>
              </div>
            </div>
            <div className="relative">
              <input 
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask your career question..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button 
                onClick={handleAsk}
                disabled={!question || isGenerating}
                className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl transition-all"
              >
                {isGenerating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <ChevronRight size={20} />}
              </button>
            </div>
          </div>

          {aiResponse && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 bg-white/[0.02] border-white/10"
            >
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{aiResponse}</ReactMarkdown>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function Profile({ user, setUser }: { user: UserProfile, setUser: React.Dispatch<React.SetStateAction<UserProfile>> }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempUser, setTempUser] = useState(user);

  const handleSave = () => {
    setUser(tempUser);
    setIsEditing(false);
  };

  const updateGoalStatus = (id: string, status: any) => {
    const updatedGoals = user.goals.map(g => g.id === id ? { ...g, status } : g);
    setUser({ ...user, goals: updatedGoals });
  };

  const toggleFocus = (id: string) => {
    const updatedGoals = user.goals.map(g => ({
      ...g,
      isCurrentFocus: g.id === id ? !g.isCurrentFocus : false
    }));
    setUser({ ...user, goals: updatedGoals });
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/10">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <img 
              src={`https://picsum.photos/seed/${user.name}/200/200`} 
              alt="Profile" 
              className="w-24 h-24 rounded-2xl border-2 border-white/10 shadow-2xl transition-transform group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center border-2 border-[#050505] shadow-lg">
              <UserCircle size={16} className="text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-glow">{user.name}</h1>
            <p className="text-slate-400 font-medium mt-1 flex items-center gap-2">
              <GraduationCap size={16} className="text-indigo-400" />
              {user.education || user.currentRole}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="px-5 py-2.5 rounded-xl font-bold bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm"
          >
            {isEditing ? 'Cancel' : 'Update Profile'}
          </button>
          <button className="px-5 py-2.5 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all text-sm flex items-center gap-2">
            <Globe size={16} />
            Change Direction
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Info & Skills */}
        <div className="lg:col-span-4 space-y-8">
          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">About Me</h3>
            <div className="glass-card p-6 space-y-4">
              {isEditing ? (
                <textarea 
                  value={tempUser.currentGoal}
                  onChange={(e) => setTempUser({...tempUser, currentGoal: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 h-24 resize-none"
                />
              ) : (
                <p className="text-slate-300 text-sm leading-relaxed">{user.currentGoal}</p>
              )}
              <div className="flex flex-wrap gap-2 pt-2">
                {user.interests.map(interest => (
                  <span key={interest} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Skill Readiness</h3>
            <div className="glass-card p-6 space-y-5">
              {user.skills.map(skill => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400">{skill.name}</span>
                    <span className="text-indigo-400">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.3)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Goals Management */}
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Career Milestones</h3>
              <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
                <Sparkles size={14} />
                Set New Goal
              </button>
            </div>

            <div className="space-y-4">
              {user.goals.map(goal => (
                <motion.div 
                  key={goal.id}
                  layout
                  className={`glass-card p-6 border-l-4 transition-all group ${
                    goal.isCurrentFocus ? 'border-indigo-500 bg-indigo-500/[0.05]' : 
                    goal.status === 'Paused' ? 'border-slate-700 opacity-60' :
                    goal.status === 'Completed' ? 'border-emerald-500 bg-emerald-500/[0.02]' :
                    'border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          goal.term === 'Short-term' ? 'bg-blue-500/20 text-blue-400' :
                          goal.term === 'Mid-term' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-amber-500/20 text-amber-400'
                        }`}>
                          {goal.term}
                        </span>
                        {goal.isCurrentFocus && (
                          <span className="flex items-center gap-1 text-[10px] font-black uppercase text-indigo-400 animate-pulse">
                            <Target size={10} />
                            Current Focus
                          </span>
                        )}
                      </div>
                      <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{goal.title}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{goal.description}</p>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => toggleFocus(goal.id)}
                        className={`p-2 rounded-lg border transition-all ${
                          goal.isCurrentFocus ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                        }`}
                        title="Set as Current Focus"
                      >
                        <Target size={16} />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all" title="Update Goal">
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex gap-4">
                      <button 
                        onClick={() => updateGoalStatus(goal.id, 'Active')}
                        className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${goal.status === 'Active' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        Active
                      </button>
                      <button 
                        onClick={() => updateGoalStatus(goal.id, 'Paused')}
                        className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${goal.status === 'Paused' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        Pause
                      </button>
                      <button 
                        onClick={() => updateGoalStatus(goal.id, 'Completed')}
                        className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${goal.status === 'Completed' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        Complete
                      </button>
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Goal ID: {goal.id}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
