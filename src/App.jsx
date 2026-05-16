import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  User, 
  Activity, 
  BrainCircuit, 
  AlertTriangle,
  Bot,
  UserX,
  Play,
  Download
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Mock Data for Charts
const timelineData = [
  { time: 'Sun', value: 200, isAnomaly: false },
  { time: '6h', value: 450, isAnomaly: false },
  { time: 'Mo', value: 300, isAnomaly: false },
  { time: '1k', value: 850, isAnomaly: true, label: 'Manipulated Patterns' },
  { time: 'Md', value: 250, isAnomaly: false },
  { time: 'Jiin', value: 300, isAnomaly: false },
  { time: '1k ', value: 400, isAnomaly: false },
  { time: '3k', value: 1500, isAnomaly: true, label: 'Anomaly Spike' },
  { time: '5h', value: 400, isAnomaly: false },
  { time: '3h ', value: 350, isAnomaly: false },
  { time: '9h', value: 750, isAnomaly: false },
  { time: '12h', value: 200, isAnomaly: false },
];

const miniAnalyticsData = [
  { day: 'Jan', val: 2000 },
  { day: 'Feb', val: 4000 },
  { day: 'Mar', val: 5500 },
  { day: 'Apr', val: 8000 },
  { day: 'May', val: 7500 },
  { day: 'Jun', val: 9500 },
];

const initialLiveReviews = [
  {
    id: 1,
    source: 'Amazon',
    sourceIcon: 'a',
    rating: 3,
    content: 'Terrible product, broke...',
    confidence: 94,
    type: 'Bot Generated',
    isFake: true
  },
  {
    id: 2,
    source: 'Yelp',
    sourceIcon: 'y',
    rating: 5,
    content: 'Amazing, best EVER!',
    confidence: 94,
    type: 'Sockpuppet',
    isFake: true
  }
];

const threatAlerts = [
  { title: 'Bot Generated', time: '24 mins ago', type: 'red' },
  { title: 'Manipulated Pattern', time: '45 mins ago', type: 'orange' },
  { title: 'Sockpuppet: Account Network', time: '2 hours ago', type: 'orange' },
  { title: 'Manipulated Pattern', time: '7 hours ago', type: 'orange' },
];

export default function App() {
  const [liveReviews, setLiveReviews] = useState(initialLiveReviews);
  const [analyzeText, setAnalyzeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Real vs Deceptive Ratio State
  const [ratioData, setRatioData] = useState([
    { name: 'Real', value: 82, color: '#34D399' },
    { name: 'Deceptive', value: 18, color: '#F97316' },
  ]);

  const handleAnalyze = async () => {
    if (!analyzeText.trim()) return;
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: analyzeText }),
      });
      
      if (response.ok) {
        const data = await response.json();
        const newReview = {
          id: Date.now(),
          source: 'Live Input',
          sourceIcon: 'L',
          rating: data.isFake ? 5 : 4, // Mock rating based on fake status
          content: analyzeText.length > 30 ? analyzeText.substring(0, 30) + '...' : analyzeText,
          confidence: Math.round(data.score),
          type: data.isFake ? 'Heuristic Flag' : 'Verified Authentic',
          isFake: data.isFake
        };
        
        setLiveReviews(prev => [newReview, ...prev].slice(0, 5));
        
        // Update Ratio chart dynamically
        if (data.isFake) {
          setRatioData(prev => [
            { name: 'Real', value: prev[0].value - 1, color: '#34D399' },
            { name: 'Deceptive', value: prev[1].value + 1, color: '#F97316' },
          ]);
        }
        
        setAnalyzeText('');
        toast.success(`Analysis Complete: ${data.isFake ? 'Threat Detected' : 'Authentic'}`);
      }
    } catch (error) {
      console.error("Backend unreachable", error);
      // Fallback mock if backend is down
      const mockReview = {
        id: Date.now(),
        source: 'Live Input',
        sourceIcon: 'L',
        rating: 1,
        content: analyzeText.substring(0, 20) + '...',
        confidence: 99,
        type: 'Backend Error (Mock)',
        isFake: true
      };
      setLiveReviews(prev => [mockReview, ...prev].slice(0, 5));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const exportToCSV = () => {
    if (liveReviews.length === 0) {
      toast.error("No reviews to export!");
      return;
    }
    const headers = "Source,Star Rating,Flagged Content,Confidence,Detection Type,Is Fake\n";
    const csvContent = "data:text/csv;charset=utf-8," + headers + liveReviews.map(r => {
      const safeContent = r.content.replace(/"/g, '""');
      return `"${r.source}",${r.rating},"${safeContent}",${r.confidence}%,"${r.type}",${r.isFake}`;
    }).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "deception_report.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success("Threat Report Exported Successfully!");
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <svg key={i} className={cn("w-3 h-3", i < rating ? "text-yellow-500" : "text-gray-600")} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="min-h-screen dashboard-bg text-slate-200 p-4 sm:p-6 lg:p-8 font-sans">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#0D1120',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
          },
        }} 
      />
      
      {/* Main Dashboard Container */}
      <div className="max-w-[1600px] mx-auto glass-panel rounded-3xl overflow-hidden p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Top Navigation */}
        <header className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <BrainCircuit className="w-7 h-7 text-[#4E93FF]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">DECODING DECEPTION</h1>
              <p className="text-sm text-slate-400 font-medium tracking-wide">NLP Fake Review Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5 text-slate-300" />
            </button>
            <button className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <User className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </header>

        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Analyze Input Card */}
          <div className="glass-card rounded-2xl p-5 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Analyze Reviews</h3>
            <div className="flex bg-[#0D1120] rounded-lg border border-white/10 overflow-hidden focus-within:border-blue-500/50 transition-colors">
              <input 
                type="text" 
                value={analyzeText}
                onChange={(e) => setAnalyzeText(e.target.value)}
                placeholder="[Paste URL or Text]" 
                className="bg-transparent text-sm px-4 py-2.5 outline-none flex-1 placeholder:text-slate-600"
                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
              />
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="bg-[#4E93FF] hover:bg-[#3B82F6] text-white px-5 py-2.5 text-sm font-semibold transition-colors flex items-center disabled:opacity-50"
              >
                {isAnalyzing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Analyze'}
              </button>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-slate-400 mb-1">Total Reviews Processed</h3>
            <p className="text-3xl font-bold text-white tracking-tight">1,854,210</p>
          </div>

          <div className="glass-card rounded-2xl p-5 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-slate-400 mb-1">Accuracy Rate</h3>
            <p className="text-3xl font-bold text-white tracking-tight">98.6%</p>
          </div>

          <div className="glass-card rounded-2xl p-5 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-slate-400 mb-1">Active Users</h3>
            <p className="text-3xl font-bold text-white tracking-tight">124,530</p>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Main Column (Charts & Stream) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Chart Panel */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-white">Review Sentiment & Authenticity</h2>
                <MoreHorizontalIcon />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Donut Chart */}
                <div className="col-span-1 border-r border-white/5 pr-4 flex flex-col items-center justify-center">
                  <h3 className="text-sm font-medium text-slate-300 mb-2 w-full text-left">Real vs. Deceptive Ratio</h3>
                  <div className="relative w-40 h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ratioData}
                          innerRadius={55}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {ratioData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}80)` }} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-2xl font-bold text-white">{ratioData[0].value}%</span>
                      <span className="text-[10px] text-slate-400">Real</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-2 text-xs">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_5px_#34D399]" /> {ratioData[0].value}% Real</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#F97316] shadow-[0_0_5px_#F97316]" /> {ratioData[1].value}% Deceptive</span>
                  </div>
                </div>

                {/* Timeline Area Chart */}
                <div className="col-span-2 pl-2">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-medium text-slate-300 flex items-center gap-1">Deception Indicators <InfoIcon /></h3>
                    <select className="bg-white/5 border border-white/10 rounded-md text-xs px-2 py-1 outline-none">
                      <option>Timeline</option>
                    </select>
                  </div>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={timelineData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4E93FF" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#4E93FF" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#0D1120', borderColor: '#ffffff1a', borderRadius: '8px' }} />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#4E93FF" 
                          strokeWidth={2}
                          fillOpacity={1} 
                          fill="url(#colorValue)" 
                          activeDot={{ r: 6, fill: '#4E93FF', stroke: '#fff', strokeWidth: 2 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Review Stream Table */}
            <div className="glass-card rounded-2xl p-6 flex-1">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold text-white">Live Review Stream (Detected Deceptions)</h2>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={exportToCSV}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-medium text-slate-300 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Export Report
                  </button>
                  <MoreHorizontalIcon />
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-400 uppercase border-b border-white/10">
                    <tr>
                      <th className="px-4 py-3 font-medium">Source</th>
                      <th className="px-4 py-3 font-medium">Star Rating</th>
                      <th className="px-4 py-3 font-medium">Flagged Content</th>
                      <th className="px-4 py-3 font-medium">Confidence</th>
                      <th className="px-4 py-3 font-medium">Detection Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {liveReviews.map((review) => (
                        <motion.tr 
                          key={review.id}
                          initial={{ opacity: 0, y: -10, backgroundColor: 'rgba(255,255,255,0.1)' }}
                          animate={{ opacity: 1, y: 0, backgroundColor: 'transparent' }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="data-grid-row"
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-black uppercase">
                                {review.sourceIcon}
                              </div>
                              <span className="font-medium text-slate-200">{review.source}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-0.5">{renderStars(review.rating)}</div>
                          </td>
                          <td className="px-4 py-4">
                            {review.isFake && <span className="text-red-400 text-xs block mb-0.5 font-medium">Flagged</span>}
                            <span className="text-slate-300">{review.content}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-[#F97316] font-medium">{review.confidence}%</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-300">
                              {review.type}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Threat Alert Log */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-5">Threat Alert Log</h2>
              <div className="space-y-4">
                {threatAlerts.map((alert, i) => (
                  <div key={i} className="flex gap-3 relative pl-3 group">
                    <div className={cn(
                      "absolute left-0 top-0 bottom-0 w-0.5 rounded-full",
                      alert.type === 'red' ? 'bg-red-500 shadow-[0_0_8px_#EF4444]' : 'bg-orange-500 shadow-[0_0_8px_#F97316]'
                    )} />
                    <div className="flex-1 bg-white/[0.02] border border-white/[0.05] rounded-lg p-3 group-hover:bg-white/[0.05] transition-colors">
                      <h4 className="text-sm font-medium text-slate-200 mb-1">{alert.title}</h4>
                      <p className="text-xs text-slate-500">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Analytics */}
            <div className="glass-card rounded-2xl p-6 flex-1 flex flex-col">
              <h2 className="text-lg font-semibold text-white mb-5">Project Analytics</h2>
              <div className="flex-1 min-h-[200px] -ml-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={miniAnalyticsData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0D1120', borderColor: '#ffffff1a', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="val" stroke="#4E93FF" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

// Utility Icons
const MoreHorizontalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 hover:text-slate-300 cursor-pointer transition-colors"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
);
const InfoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
);
