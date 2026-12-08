import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, Code, Terminal, Network, Cpu, Monitor, Lock, Layout, Palette,
  FileCode, GitBranch, Box, Sparkles, FileText, User, Briefcase, Award,
  GraduationCap, Mail, Phone, ExternalLink, Github, Linkedin, Send,
  Menu, X, Sun, Moon, Settings, CheckCircle2, ChevronRight, Download,
  MessageSquare, Bot, ArrowUp, LockKeyhole, RefreshCw, Eye, EyeOff, Trash2, Plus,
  Check, AlertCircle, Compass, Globe, Server, Database, Activity, Star, GitFork, RefreshCcw, History, FileCheck
} from 'lucide-react';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(true);
  
  // App data state
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Intro animation state (first time vs returning)
  const [showIntro, setShowIntro] = useState(true);
  const [isReturningVisitor, setIsReturningVisitor] = useState(false);

  // GitHub repos state
  const [githubRepos, setGithubRepos] = useState<any[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Admin Modal & Auth state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminTab, setAdminTab] = useState('profile');

  // Resume Modal state
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Project Detail Modal state
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // AMIR AI 2.0 Agent Chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [historySidebarOpen, setHistorySidebarOpen] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);
  const [currentConvId, setCurrentConvId] = useState<string>('conv-' + Date.now());
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'msg-init-1',
      role: 'model',
      text: "Hello! Welcome to Amir Hussain's digital portfolio. I'm AMIR AI 2.0, his personal AI assistant and professional digital representative. I can help you explore his cybersecurity journey, technical skills, projects, and even generate professional profile documents for you. What would you like to know?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState<{ url: string; format: string } | null>(null);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactStatus, setContactStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [contactSubmitting, setContactSubmitting] = useState(false);

  // Canvas background ref
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fetch portfolio data and conversations on mount
  useEffect(() => {
    fetchPortfolio();
    fetchGitHubRepos();
    fetchConversations();

    const returning = localStorage.getItem('amir_portfolio_visited');
    if (returning) {
      setIsReturningVisitor(true);
      const timer = setTimeout(() => setShowIntro(false), 1200);
      return () => clearTimeout(timer);
    } else {
      localStorage.setItem('amir_portfolio_visited', 'true');
      const timer = setTimeout(() => setShowIntro(false), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const fetchGitHubRepos = async () => {
    try {
      const res = await fetch('https://api.github.com/users/amirhussain-sec/repos?sort=updated&per_page=6');
      if (res.ok) {
        const repos = await res.json();
        if (Array.isArray(repos) && repos.length > 0) {
          setGithubRepos(repos);
        }
      }
    } catch (e) {
      console.error("Could not fetch live GitHub repos, using fallback", e);
    } finally {
      setGithubLoading(false);
    }
  };

  const getApiUrl = (path: string) => {
    const customApi = import.meta.env.VITE_API_URL;
    if (customApi) return `${customApi}${path}`;
    if (window.location.hostname.includes('netlify.app')) {
      return `https://ais-dev-5twp74rn4wecp55k2axqjq-797562125546.asia-northeast1.run.app${path}`;
    }
    return path;
  };

  const fetchPortfolio = async () => {
    try {
      const res = await fetch(getApiUrl('/api/portfolio'));
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error("Failed to fetch portfolio data", e);
    } finally {
      setLoading(false);
    }
  };

  const fetchConversations = async () => {
    try {
      const res = await fetch(getApiUrl('/api/conversations'));
      if (res.ok) {
        const convs = await res.json();
        if (Array.isArray(convs) && convs.length > 0) {
          setConversations(convs);
        }
      }
    } catch (e) {
      console.error("Failed to fetch conversations", e);
    }
  };

  // Toggle theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Interactive Background Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];
    const particleCount = Math.min(Math.floor((width * height) / 15000), 75);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 1.5 + 0.5
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = darkMode ? 'rgba(6, 182, 212, 0.4)' : 'rgba(14, 116, 144, 0.3)';
      ctx.strokeStyle = darkMode ? 'rgba(6, 182, 212, 0.12)' : 'rgba(14, 116, 144, 0.1)';
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatOpen) {
      chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen]);

  // Handle admin login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError('');
    try {
      const res = await fetch(getApiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPasswordInput })
      });
      const json = await res.json();
      if (json.success) {
        setAdminLoggedIn(true);
        setAdminPasswordInput('');
      } else {
        setAdminLoginError('Invalid password. Please check your credentials and try again.');
      }
    } catch (e) {
      setAdminLoginError('Authentication failed. Server error.');
    }
  };

  // Save updated data to backend
  const handleSaveData = async (newData: any) => {
    try {
      const res = await fetch(getApiUrl('/api/portfolio'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData)
      });
      const json = await res.json();
      if (json.success) {
        setData(json.data);
        alert('Changes saved successfully to database!');
      } else {
        alert('Failed to save changes.');
      }
    } catch (e) {
      alert('Error saving data.');
    }
  };

  // Send message to AMIR AI 2.0 Agent
  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMsg = textToSend.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsgId = 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);

    const currentHistory = chatMessages.map(m => ({ role: m.role, text: m.text }));

    if (!customText) setChatInput('');
    const updatedMessages = [...chatMessages, { id: userMsgId, role: 'user', text: userMsg, timestamp: timeNow }];
    setChatMessages(updatedMessages);
    setChatLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000); // 35s timeout

    try {
      const res = await fetch(getApiUrl('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: currentHistory
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const json = await res.json();
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const botMsgId = 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);

      const finalMessages = [...updatedMessages, {
        id: botMsgId,
        role: 'model',
        text: json.reply || json.error || "I'm here to help you learn about Amir's cybersecurity background and projects.",
        timestamp: replyTime
      }];
      setChatMessages(finalMessages);

      // Save conversation to backend
      await fetch(getApiUrl(`/api/conversations/${currentConvId}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: userMsg.slice(0, 32) + (userMsg.length > 32 ? '...' : ''),
          messages: finalMessages
        })
      });
      fetchConversations();

    } catch (err: any) {
      clearTimeout(timeoutId);
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const errMsgId = 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);

      const errText = err.name === 'AbortError'
        ? "The request timed out while connecting to the AI service. Please try again."
        : "I encountered a temporary connection issue while processing your request. Please try asking your question again.";

      setChatMessages(prev => [...prev, {
        id: errMsgId,
        role: 'model',
        text: errText,
        timestamp: replyTime
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  // AMIR AI New Conversation
  const handleNewChat = async () => {
    const newId = 'conv-' + Date.now();
    setCurrentConvId(newId);
    const initialMsgs = [
      {
        id: 'msg-init-' + Date.now(),
        role: 'model',
        text: "Hello! Welcome to Amir Hussain's digital portfolio. I'm AMIR AI 2.0, his personal AI assistant and professional digital representative. I can help you explore his cybersecurity journey, technical skills, projects, and even generate professional profile documents for you. What would you like to know?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
    setChatMessages(initialMsgs);
    setGeneratedDoc(null);

    await fetch(getApiUrl('/api/conversations'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: newId, title: "New Conversation", messages: initialMsgs })
    });
    fetchConversations();
  };

  // Request document generation
  const handleGenerateDocument = async (docType: string) => {
    setChatLoading(true);
    try {
      const res = await fetch(getApiUrl('/api/generate-doc'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docType })
      });
      const json = await res.json();
      if (json.success) {
        setGeneratedDoc({ url: json.downloadUrl, format: json.format });
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setChatMessages(prev => [...prev, {
          id: 'doc-' + Date.now(),
          role: 'model',
          text: `I have successfully generated your requested ${json.format} document! You can download it below.`,
          timestamp: timeNow
        }]);
      }
    } catch (e) {
      console.error("Document generation failed", e);
    } finally {
      setChatLoading(false);
    }
  };

  // Handle contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactStatus({ success: false, message: 'Please fill in all required fields.' });
      return;
    }
    setContactSubmitting(true);
    setContactStatus(null);

    try {
      const res = await fetch(getApiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const json = await res.json();
      if (json.success) {
        setContactStatus({ success: true, message: 'Message sent successfully! Amir will get back to you soon.' });
        setContactForm({ name: '', email: '', subject: '', message: '' });
        fetchPortfolio();
      } else {
        setContactStatus({ success: false, message: 'Failed to send message. Please try again.' });
      }
    } catch (e) {
      setContactStatus({ success: false, message: 'Network error. Please try emailing directly.' });
    } finally {
      setContactSubmitting(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-slate-950 text-cyan-400 flex flex-col items-center justify-center font-mono">
        <div className="relative w-20 h-20 mb-6">
          <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full animate-ping"></div>
          <div className="absolute inset-0 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <Shield className="absolute inset-0 m-auto w-8 h-8 text-cyan-400" />
        </div>
        <div className="text-xl tracking-widest uppercase font-bold animate-pulse">Initializing Secure Portfolio...</div>
        <div className="text-xs text-slate-500 mt-2">Amir Hussain // BS Cyber Security</div>
      </div>
    );
  }

  const { profile, skills, projects, certificates, achievements, education, knowledgeBase, messages } = data;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Background Canvas Animation */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-60" />

      {/* Intro Welcome Animation Overlay */}
      {showIntro && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center transition-opacity duration-700 p-4 text-center">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-3xl border-2 border-cyan-500/40 absolute -inset-3 animate-spin duration-1000"></div>
            <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-cyan-400 shadow-2xl shadow-cyan-500/50 bg-slate-900 flex items-center justify-center">
              {profile.logoUrl ? (
                <img src={profile.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <span className="font-mono font-black text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">AH</span>
              )}
            </div>
          </div>
          <span className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-2">
            {isReturningVisitor ? "WELCOME BACK TO SEC-OPS PORTFOLIO" : "WELCOME TO MY DIGITAL WORLD"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-wider text-white font-mono">
            {profile.name}
          </h1>
          <p className="text-cyan-300/80 font-mono text-sm sm:text-base mt-3 tracking-widest uppercase">
            Cybersecurity Student | Developer | Technology Enthusiast
          </p>
          <div className="w-48 h-1 bg-slate-800 rounded-full mt-8 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-[pulse_1s_infinite] w-full"></div>
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative z-10">
          
          {/* Professional Brand Logo — Left Side */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden border border-cyan-500/40">
                {profile.logoUrl ? (
                  <img src={profile.logoUrl} alt="AH Logo" className="w-full h-full object-cover" />
                ) : (
                  <span className="font-mono font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">AH</span>
                )}
              </div>
            </div>
            <div>
              <span className="font-mono font-bold text-base sm:text-lg tracking-wider text-white group-hover:text-cyan-400 transition-colors block">{profile.name}</span>
              <span className="text-[10px] text-cyan-400/80 font-mono tracking-widest block">BS CYBER SECURITY</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 font-medium text-sm">
            <a href="#" className="text-slate-300 hover:text-cyan-400 transition-colors">Home</a>
            <a href="#about" className="text-slate-300 hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="text-slate-300 hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="text-slate-300 hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#education" className="text-slate-300 hover:text-cyan-400 transition-colors">Education</a>
            <a href="#certificates" className="text-slate-300 hover:text-cyan-400 transition-colors">Certificates</a>
            <a href="#connect" className="text-slate-300 hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 hover:bg-slate-800 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setAdminModalOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-mono font-bold tracking-wider transition-all"
            >
              <Settings className="w-3.5 h-3.5" /> ADMIN
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/95 border-b border-cyan-500/20 px-6 py-4 flex flex-col gap-4 font-mono text-sm relative z-20">
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">About Me</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Technical Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Projects Showcase</a>
            <a href="#education" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Education</a>
            <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Certificates</a>
            <a href="#connect" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">Contact & Socials</a>
            <button
              onClick={() => { setMobileMenuOpen(false); setAdminModalOpen(true); }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold"
            >
              <Settings className="w-4 h-4" /> Admin Dashboard
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                BS CYBER SECURITY &bull; SUPERIOR UNIVERSITY LAHORE
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">{profile.name}</span>
              </h1>

              <div className="text-lg sm:text-xl text-cyan-300/90 font-mono font-medium">
                {profile.title}
              </div>

              <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                {profile.shortBio}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold font-mono tracking-wider hover:opacity-90 transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2"
                >
                  Explore My Work <ChevronRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setResumeModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 font-bold font-mono tracking-wider transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download My CV
                </button>

                <a
                  href="#connect"
                  className="px-5 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 font-bold font-mono tracking-wider transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" /> Let's Connect
                </a>
              </div>
            </div>

            {/* Profile Avatar / Hologram Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition duration-1000 animate-pulse"></div>
                
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-cyan-500/40 bg-slate-900 shadow-2xl">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-cyan-400 font-bold">STATUS: SECURE</div>
                      <div className="text-xs text-slate-300 font-mono">Superior University Lahore</div>
                    </div>
                    <Shield className="w-6 h-6 text-cyan-400 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Client Welcome Section */}
      <section className="py-16 border-t border-slate-900 bg-slate-950/80 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-950 border border-cyan-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-mono tracking-widest uppercase text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Welcome Visitor
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                "Welcome to my portfolio. I'm glad you're here."
              </h3>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                Explore my cybersecurity journey, technical projects, skills, and ideas. Whether you're a recruiter, developer, technology enthusiast, or potential collaborator, I'd love to connect with you.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs tracking-wider hover:bg-cyan-400 transition-colors flex items-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  Explore My Work <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="#connect"
                  className="px-6 py-3 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 font-bold font-mono text-xs tracking-wider transition-colors flex items-center gap-2"
                >
                  Let's Connect <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 border-t border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Professional Profile</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">About Me</h3>
            <p className="text-slate-400 mt-4">
              Get to know my educational background, professional interests, and learning journey in cybersecurity and technology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="p-8 rounded-2xl bg-slate-900/80 border border-cyan-500/20 backdrop-blur-sm relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>
                <h4 className="text-xl font-bold text-cyan-400 font-mono mb-4 flex items-center gap-2">
                  <User className="w-5 h-5" /> Professional Summary
                </h4>
                <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                  {profile.about}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 block">EDUCATION:</span>
                    <span className="text-cyan-300 font-bold">BS Cyber Security (Superior Univ.)</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">LOCATION:</span>
                    <span className="text-cyan-300 font-bold">{profile.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setResumeModalOpen(true)}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono tracking-wider hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Eye className="w-4 h-4" /> View Resume Document
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h4 className="text-xl font-bold text-white font-mono flex items-center gap-2 mb-6" id="education">
                <GraduationCap className="w-5 h-5 text-cyan-400" /> Educational & Professional Timeline
              </h4>

              <div className="space-y-4">
                {education.map((edu: any, index: number) => (
                  <div key={edu.id || index} className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400 font-mono font-bold">
                      0{index + 1}
                    </div>
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h5 className="font-bold text-white text-base">{edu.degree}</h5>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{edu.period}</span>
                      </div>
                      <div className="text-sm text-cyan-300/80 font-mono mt-1">{edu.institution}</div>
                      <p className="text-sm text-slate-400 mt-2">{edu.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="py-24 border-t border-slate-900 bg-slate-950/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Competency Matrix</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Technical & Digital Skills</h3>
            <p className="text-slate-400 mt-4">
              Honest representation of my programming languages, cybersecurity knowledge, and technical tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Programming Category */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Code className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-mono">Programming & Web</h4>
              </div>
              <div className="space-y-4">
                {skills.filter((s: any) => s.category === 'Programming').map((skill: any) => (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cybersecurity Category */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-mono">Cybersecurity</h4>
              </div>
              <div className="space-y-4">
                {skills.filter((s: any) => s.category === 'Cybersecurity').map((skill: any) => (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Category */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-mono">Tools & Technologies</h4>
              </div>
              <div className="space-y-4">
                {skills.filter((s: any) => s.category === 'Tools').map((skill: any) => (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="py-24 border-t border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Portfolio Works</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Featured Projects</h3>
            <p className="text-slate-400 mt-4">
              Explore practical projects developed as part of my cybersecurity studies and software engineering journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((proj: any) => (
              <div key={proj.id} className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden hover:border-cyan-500/40 transition-all group flex flex-col">
                <div className="relative h-56 overflow-hidden bg-slate-950">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                    {proj.status}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">{proj.category}</span>
                    <h4 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">{proj.name}</h4>
                    <p className="text-slate-400 text-sm mt-2 leading-relaxed">{proj.description}</p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.technologies?.map((tech: string, i: number) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-mono font-bold tracking-wider transition-colors flex items-center justify-center gap-2"
                      >
                        <Eye className="w-4 h-4" /> View Details
                      </button>
                      <a
                        href={proj.githubUrl || "https://github.com/amirhussain-sec"}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Integration Section */}
      <section id="github" className="py-24 border-t border-slate-900 bg-slate-950/60 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Open Source Activity</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">GitHub Repositories</h3>
            <p className="text-slate-400 mt-4">
              Explore my public repositories and source code directly from <a href="https://github.com/amirhussain-sec" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/amirhussain-sec</a>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {githubRepos.length > 0 ? (
              githubRepos.map((repo: any) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <GitBranch className="w-5 h-5" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <h4 className="font-bold text-white text-base font-mono group-hover:text-cyan-300 transition-colors">{repo.name}</h4>
                    <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">{repo.description || "No description provided."}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400"></span> {repo.language || "Code"}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stargazers_count}</span>
                      <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5" /> {repo.forks_count}</span>
                    </div>
                  </div>
                </a>
              ))
            ) : (
              [
                { name: "CyberShield AI", desc: "AI-powered cybersecurity threat intelligence & analysis assistant.", lang: "Python / React" },
                { name: "ARIX AI Coding Assistant", desc: "Intelligent developer coding assistant and secure workflow tool.", lang: "TypeScript" },
                { name: "Cybersecurity Portfolio", desc: "Personal professional portfolio website with live AMIR AI 2.0 agent.", lang: "React / TypeScript" }
              ].map((fallbackRepo, idx) => (
                <a
                  key={idx}
                  href="https://github.com/amirhussain-sec"
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <GitBranch className="w-5 h-5" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <h4 className="font-bold text-white text-base font-mono group-hover:text-cyan-300 transition-colors">{fallbackRepo.name}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{fallbackRepo.desc}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400"></span> {fallbackRepo.lang}
                    </span>
                    <span className="text-cyan-400 underline">View on GitHub</span>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Certificates & Achievements Section */}
      <section id="certificates" className="py-24 border-t border-slate-900 bg-slate-950/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Validation & Milestones</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Certificates & Achievements</h3>
            <p className="text-slate-400 mt-4">
              Formal qualifications, diplomas, and milestones earned during my learning journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" /> Certificates & Diplomas
              </h4>
              <div className="space-y-4">
                {certificates.map((cert: any) => (
                  <div key={cert.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-cyan-400">{cert.date}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">{cert.issuer}</span>
                      </div>
                      <h5 className="font-bold text-white text-lg">{cert.title}</h5>
                      <p className="text-slate-400 text-sm mt-2">{cert.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" /> University & Professional Achievements
              </h4>
              <div className="space-y-4">
                {achievements.map((ach: any) => (
                  <div key={ach.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-cyan-400">{ach.date}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">{ach.organization}</span>
                      </div>
                      <h5 className="font-bold text-white text-lg">{ach.title}</h5>
                      <p className="text-slate-400 text-sm mt-2">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect With Me Section */}
      <section id="connect" className="py-24 border-t border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono tracking-widest uppercase text-cyan-400 mb-3">Get In Touch</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Let's Connect</h3>
            <p className="text-slate-400 mt-4">
              Explore my professional social profiles or send me a direct secure message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-6">
              {/* LinkedIn Interactive Card */}
              <a
                href="https://linkedin.com/in/amir-hussain-947a72434/"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex items-center justify-between group block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">PROFESSIONAL NETWORK</span>
                    <h5 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">LinkedIn Profile</h5>
                    <p className="text-xs text-slate-400 mt-0.5">Connect with Amir on LinkedIn</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </a>

              {/* GitHub Interactive Card */}
              <a
                href="https://github.com/amirhussain-sec"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex items-center justify-between group block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">SOURCE REPOSITORIES</span>
                    <h5 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">GitHub Profile</h5>
                    <p className="text-xs text-slate-400 mt-0.5">github.com/amirhussain-sec</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </a>

              {/* Email Contact Card */}
              <a
                href={`mailto:${profile.email}`}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex items-center justify-between group block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">DIRECT EMAIL</span>
                    <h5 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">{profile.email}</h5>
                    <p className="text-xs text-slate-400 mt-0.5">Send an email message</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
                <h4 className="text-xl font-bold text-white font-mono">Send a Secure Message</h4>

                {contactStatus && (
                  <div className={`p-4 rounded-xl border text-sm font-mono flex items-center gap-3 ${contactStatus.success ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                    {contactStatus.success ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                    <span>{contactStatus.message}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400">YOUR NAME *</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400">YOUR EMAIL *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400">SUBJECT</label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Collaboration / Security Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400">MESSAGE *</label>
                  <textarea
                    rows={5}
                    value={contactForm.message}
                    onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold font-mono tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25"
                >
                  {contactSubmitting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4" /> Send Secure Message</>}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Floating AMIR AI 2.0 Agent Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="group relative flex items-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold font-mono shadow-2xl shadow-cyan-500/40 hover:scale-105 transition-all"
          >
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-ping"></div>
            <Bot className="w-6 h-6 text-slate-950" />
            <span className="hidden sm:inline">Ask AMIR AI 2.0</span>
          </button>
        ) : (
          <div className="w-80 sm:w-96 h-[620px] rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl relative">
            
            {/* Chat History Sidebar Drawer */}
            {historySidebarOpen && (
              <div className="absolute inset-0 z-30 bg-slate-950/95 p-4 flex flex-col space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="font-bold text-cyan-400 flex items-center gap-2">
                    <History className="w-4 h-4" /> Conversation History
                  </span>
                  <button onClick={() => setHistorySidebarOpen(false)} className="p-1 rounded text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2">
                  {conversations.length === 0 ? (
                    <div className="text-slate-500 text-center py-6">No previous conversations.</div>
                  ) : (
                    conversations.map((conv: any) => (
                      <button
                        key={conv.id}
                        onClick={() => {
                          setCurrentConvId(conv.id);
                          setChatMessages(conv.messages || []);
                          setHistorySidebarOpen(false);
                        }}
                        className={`w-full text-left p-3 rounded-xl border transition-all ${conv.id === currentConvId ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                      >
                        <div className="truncate font-sans font-medium text-sm">{conv.title || "Conversation"}</div>
                        <div className="text-[10px] text-slate-500 mt-1">{new Date(conv.updatedAt || Date.now()).toLocaleTimeString()}</div>
                      </button>
                    ))
                  )}
                </div>
                <button
                  onClick={() => { handleNewChat(); setHistorySidebarOpen(false); }}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> New Conversation
                </button>
              </div>
            )}

            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-slate-950 border-b border-cyan-500/20 flex items-center justify-between z-20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm font-mono">AMIR AI 2.0</h5>
                  <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Intelligent Agent
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setHistorySidebarOpen(true)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
                  title="Chat History"
                >
                  <History className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNewChat}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
                  title="New Conversation"
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Document Generation Quick Bar */}
            <div className="px-3 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Export Report:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleGenerateDocument('pdf')}
                  className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 flex items-center gap-1"
                >
                  <FileText className="w-3 h-3" /> PDF
                </button>
                <button
                  onClick={() => handleGenerateDocument('csv')}
                  className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 flex items-center gap-1"
                >
                  <FileCheck className="w-3 h-3" /> CSV
                </button>
              </div>
            </div>

            {/* Generated Document Download Card */}
            {generatedDoc && (
              <div className="mx-3 mt-2 p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold truncate">Report Ready ({generatedDoc.format})</span>
                <a
                  href={generatedDoc.url}
                  download
                  className="px-3 py-1 rounded bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>
              </div>
            )}

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${msg.role === 'user' ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-none' : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-bl-none font-sans'}`}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono mt-1 px-1">{msg.timestamp}</span>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700 text-slate-400 px-4 py-3 rounded-2xl rounded-bl-none text-xs font-mono flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" /> AMIR AI is generating response...
                  </div>
                </div>
              )}
              <div ref={chatMessagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 bg-slate-950/60 border-t border-slate-800 flex gap-2 overflow-x-auto text-xs font-mono">
              <button
                onClick={() => handleSendMessage(undefined, "Who is Amir?")}
                className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 border border-slate-700 shrink-0"
              >
                Who is Amir?
              </button>
              <button
                onClick={() => handleSendMessage(undefined, "What are his technical skills?")}
                className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 border border-slate-700 shrink-0"
              >
                Skills Matrix
              </button>
              <button
                onClick={() => handleSendMessage(undefined, "Explain CyberShield AI project.")}
                className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 border border-slate-700 shrink-0"
              >
                CyberShield AI
              </button>
              <button
                onClick={() => handleSendMessage(undefined, "How can I contact Amir?")}
                className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 border border-slate-700 shrink-0"
              >
                Contact
              </button>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder={chatLoading ? "Please wait..." : "Ask AMIR AI anything..."}
                disabled={chatLoading}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="p-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* BOTTOM CLOSE BUTTON — Clearly visible full-width button at the bottom */}
            <button
              onClick={() => setChatOpen(false)}
              className="w-full py-3 bg-slate-950 border-t border-slate-800 text-cyan-400 hover:bg-slate-900 font-mono text-xs font-bold tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" /> Close Assistant
            </button>
          </div>
        )}
      </div>

      {/* Resume Modal */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-cyan-500/40 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-slate-950 border-b border-cyan-500/20 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" /> Amir Hussain — Official CV / Resume
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={profile.resume}
                  download="Amir_Hussain_CV.jpeg"
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs hover:bg-cyan-400 transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>
                <button
                  onClick={() => setResumeModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto flex-1 flex justify-center bg-slate-950">
              <img src={profile.resume} alt="Amir Hussain Resume" className="max-w-full rounded-xl shadow-2xl border border-slate-800" />
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-cyan-500/40 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="relative h-64 bg-slate-950">
              <img src={selectedProject.image} alt={selectedProject.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">{selectedProject.category}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedProject.name}</h3>
                <p className="text-slate-300 mt-3 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies?.map((tech: string, i: number) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 text-xs font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <a
                  href={selectedProject.githubUrl || profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors"
                >
                  <Github className="w-4 h-4" /> View GitHub Repository
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="py-3 px-6 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white font-mono text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Dashboard Modal with AI Knowledge Base Tab */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-lg flex items-center justify-center p-4">
          <div className="w-full max-w-5xl h-[90vh] bg-slate-900 border border-cyan-500/40 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            
            {/* Admin Header */}
            <div className="px-6 py-4 bg-slate-950 border-b border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base font-mono">Admin Control Center</h3>
                  <span className="text-xs text-cyan-400 font-mono">Full Portfolio Management & AI Knowledge Base</span>
                </div>
              </div>
              <button
                onClick={() => setAdminModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!adminLoggedIn ? (
              <div className="flex-1 flex items-center justify-center p-8">
                <form onSubmit={handleAdminLogin} className="w-full max-w-md p-8 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
                  <div className="text-center space-y-2">
                    <LockKeyhole className="w-12 h-12 text-cyan-400 mx-auto" />
                    <h4 className="text-xl font-bold text-white font-mono">Restricted Access</h4>
                    <p className="text-xs text-slate-400 font-mono">Enter admin password to manage portfolio content.</p>
                  </div>

                  {adminLoginError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
                      {adminLoginError}
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono text-slate-400">ADMIN PASSWORD</label>
                      <button
                        type="button"
                        onClick={() => alert("Password Recovery: Please check your backend environment configuration or secure server storage to retrieve your administrator credentials.")}
                        className="text-[10px] font-mono text-cyan-400 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showAdminPassword ? "text" : "password"}
                        value={adminPasswordInput}
                        onChange={e => setAdminPasswordInput(e.target.value)}
                        placeholder="Enter password..."
                        className="w-full px-4 py-3 pr-12 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none text-sm font-mono"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                      >
                        {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs tracking-wider hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
                  >
                    Authenticate Admin
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-1 flex overflow-hidden">
                {/* Admin Sidebar */}
                <div className="w-64 bg-slate-950 border-r border-slate-800 p-4 space-y-2 font-mono text-xs">
                  <button
                    onClick={() => setAdminTab('profile')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${adminTab === 'profile' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                  >
                    <User className="w-4 h-4" /> Profile & Logo
                  </button>
                  <button
                    onClick={() => setAdminTab('skills')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${adminTab === 'skills' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                  >
                    <Cpu className="w-4 h-4" /> Skills & Levels
                  </button>
                  <button
                    onClick={() => setAdminTab('projects')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${adminTab === 'projects' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                  >
                    <Briefcase className="w-4 h-4" /> Projects Showcase
                  </button>
                  <button
                    onClick={() => setAdminTab('knowledge')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${adminTab === 'knowledge' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                  >
                    <Bot className="w-4 h-4" /> AMIR AI Knowledge Base
                  </button>
                  <button
                    onClick={() => setAdminTab('messages')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${adminTab === 'messages' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                  >
                    <MessageSquare className="w-4 h-4" /> Contact Submissions ({messages.length})
                  </button>
                  <div className="pt-4 border-t border-slate-900">
                    <button
                      onClick={() => setAdminLoggedIn(false)}
                      className="w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-rose-400 hover:bg-rose-500/10 transition-colors"
                    >
                      <X className="w-4 h-4" /> Logout Admin
                    </button>
                  </div>
                </div>

                {/* Admin Main Content Area */}
                <div className="flex-1 p-8 overflow-y-auto bg-slate-900/50">
                  {adminTab === 'profile' && (
                    <div className="max-w-2xl space-y-6">
                      <h4 className="text-xl font-bold text-white font-mono">Edit Profile & Logo URL</h4>
                      
                      <div className="space-y-4 font-mono text-xs">
                        <div className="space-y-1">
                          <label className="text-slate-400">Full Name</label>
                          <input
                            type="text"
                            value={data.profile.name}
                            onChange={e => setData({ ...data, profile: { ...data.profile, name: e.target.value } })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-400">Professional Brand Logo Image URL (Optional)</label>
                          <input
                            type="text"
                            value={data.profile.logoUrl || ''}
                            onChange={e => setData({ ...data, profile: { ...data.profile, logoUrl: e.target.value } })}
                            placeholder="/public/assets/... or https://..."
                            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-400">Professional Title</label>
                          <input
                            type="text"
                            value={data.profile.title}
                            onChange={e => setData({ ...data, profile: { ...data.profile, title: e.target.value } })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-400">Short Bio</label>
                          <textarea
                            rows={3}
                            value={data.profile.shortBio}
                            onChange={e => setData({ ...data, profile: { ...data.profile, shortBio: e.target.value } })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans resize-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-400">About Me Description</label>
                          <textarea
                            rows={5}
                            value={data.profile.about}
                            onChange={e => setData({ ...data, profile: { ...data.profile, about: e.target.value } })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-slate-400">Email</label>
                            <input
                              type="email"
                              value={data.profile.email}
                              onChange={e => setData({ ...data, profile: { ...data.profile, email: e.target.value } })}
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400">Phone</label>
                            <input
                              type="text"
                              value={data.profile.phone}
                              onChange={e => setData({ ...data, profile: { ...data.profile, phone: e.target.value } })}
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-slate-400">GitHub URL</label>
                            <input
                              type="text"
                              value={data.profile.github}
                              onChange={e => setData({ ...data, profile: { ...data.profile, github: e.target.value } })}
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400">LinkedIn URL</label>
                            <input
                              type="text"
                              value={data.profile.linkedin}
                              onChange={e => setData({ ...data, profile: { ...data.profile, linkedin: e.target.value } })}
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-sans"
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => handleSaveData(data)}
                          className="py-3.5 px-6 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" /> Save Profile Changes
                        </button>
                      </div>
                    </div>
                  )}

                  {adminTab === 'skills' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xl font-bold text-white font-mono">Manage Skills & Levels</h4>
                        <button
                          onClick={() => {
                            const newSkill = { id: Date.now().toString(), name: "New Skill", category: "Programming", level: 50 };
                            setData({ ...data, skills: [...data.skills, newSkill] });
                          }}
                          className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-mono font-bold flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" /> Add Skill
                        </button>
                      </div>

                      <div className="space-y-3 font-mono text-xs">
                        {data.skills.map((skill: any, idx: number) => (
                          <div key={skill.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                            <input
                              type="text"
                              value={skill.name}
                              onChange={e => {
                                const updated = [...data.skills];
                                updated[idx].name = e.target.value;
                                setData({ ...data, skills: updated });
                              }}
                              className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm font-sans"
                            />
                            <select
                              value={skill.category}
                              onChange={e => {
                                const updated = [...data.skills];
                                updated[idx].category = e.target.value;
                                setData({ ...data, skills: updated });
                              }}
                              className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400"
                            >
                              <option value="Programming">Programming</option>
                              <option value="Cybersecurity">Cybersecurity</option>
                              <option value="Tools">Tools</option>
                            </select>
                            <div className="flex items-center gap-2 w-36">
                              <input
                                type="range"
                                min="10"
                                max="100"
                                value={skill.level}
                                onChange={e => {
                                  const updated = [...data.skills];
                                  updated[idx].level = parseInt(e.target.value);
                                  setData({ ...data, skills: updated });
                                }}
                                className="w-full accent-cyan-500"
                              />
                              <span className="text-cyan-400 font-bold">{skill.level}%</span>
                            </div>
                            <button
                              onClick={() => {
                                const updated = data.skills.filter((s: any) => s.id !== skill.id);
                                setData({ ...data, skills: updated });
                              }}
                              className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => handleSaveData(data)}
                        className="py-3.5 px-6 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs hover:bg-cyan-400 shadow-lg shadow-cyan-500/20"
                      >
                        Save All Skills
                      </button>
                    </div>
                  )}

                  {adminTab === 'projects' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xl font-bold text-white font-mono">Manage Projects Showcase</h4>
                        <button
                          onClick={() => {
                            const newProj = {
                              id: Date.now().toString(),
                              name: "New Project",
                              description: "Project description...",
                              category: "Cybersecurity",
                              technologies: ["Python", "React"],
                              image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
                              githubUrl: "https://github.com/amirhussain-sec",
                              status: "Active"
                            };
                            setData({ ...data, projects: [...data.projects, newProj] });
                          }}
                          className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-mono font-bold flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" /> Add Project
                        </button>
                      </div>

                      <div className="space-y-4 font-mono text-xs">
                        {data.projects.map((proj: any, idx: number) => (
                          <div key={proj.id} className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                            <div className="flex gap-4">
                              <input
                                type="text"
                                value={proj.name}
                                onChange={e => {
                                  const updated = [...data.projects];
                                  updated[idx].name = e.target.value;
                                  setData({ ...data, projects: updated });
                                }}
                                className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white font-bold text-sm font-sans"
                              />
                              <input
                                type="text"
                                value={proj.category}
                                onChange={e => {
                                  const updated = [...data.projects];
                                  updated[idx].category = e.target.value;
                                  setData({ ...data, projects: updated });
                                }}
                                className="w-48 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400"
                              />
                              <button
                                onClick={() => {
                                  const updated = data.projects.filter((p: any) => p.id !== proj.id);
                                  setData({ ...data, projects: updated });
                                }}
                                className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={proj.description}
                              onChange={e => {
                                const updated = [...data.projects];
                                updated[idx].description = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-sans text-sm resize-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => handleSaveData(data)}
                        className="py-3.5 px-6 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs hover:bg-cyan-400 shadow-lg shadow-cyan-500/20"
                      >
                        Save All Projects
                      </button>
                    </div>
                  )}

                  {adminTab === 'knowledge' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xl font-bold text-white font-mono">AMIR AI Knowledge Base & FAQs</h4>
                          <p className="text-xs text-slate-400 font-mono mt-1">Configure Q&A pairs that AMIR AI uses to answer visitor questions.</p>
                        </div>
                        <button
                          onClick={() => {
                            const newKb = { id: Date.now().toString(), question: "New Question?", answer: "Answer here..." };
                            const kbList = data.knowledgeBase || [];
                            setData({ ...data, knowledgeBase: [...kbList, newKb] });
                          }}
                          className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-mono font-bold flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" /> Add Knowledge Item
                        </button>
                      </div>

                      <div className="space-y-4 font-mono text-xs">
                        {(data.knowledgeBase || []).map((kb: any, idx: number) => (
                          <div key={kb.id || idx} className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                            <div className="flex gap-4">
                              <input
                                type="text"
                                value={kb.question}
                                onChange={e => {
                                  const updated = [...(data.knowledgeBase || [])];
                                  updated[idx].question = e.target.value;
                                  setData({ ...data, knowledgeBase: updated });
                                }}
                                className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 font-bold font-sans text-sm"
                              />
                              <button
                                onClick={() => {
                                  const updated = (data.knowledgeBase || []).filter((k: any, i: number) => i !== idx);
                                  setData({ ...data, knowledgeBase: updated });
                                }}
                                className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <textarea
                              rows={3}
                              value={kb.answer}
                              onChange={e => {
                                const updated = [...(data.knowledgeBase || [])];
                                updated[idx].answer = e.target.value;
                                setData({ ...data, knowledgeBase: updated });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-sans text-sm resize-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => handleSaveData(data)}
                        className="py-3.5 px-6 rounded-xl bg-cyan-500 text-slate-950 font-bold font-mono text-xs hover:bg-cyan-400 shadow-lg shadow-cyan-500/20"
                      >
                        Save Knowledge Base
                      </button>
                    </div>
                  )}

                  {adminTab === 'messages' && (
                    <div className="space-y-6">
                      <h4 className="text-xl font-bold text-white font-mono">Contact Form Submissions</h4>
                      {messages.length === 0 ? (
                        <p className="text-slate-400 font-mono text-xs">No messages received yet.</p>
                      ) : (
                        <div className="space-y-4 font-mono text-xs">
                          {messages.map((msg: any) => (
                            <div key={msg.id} className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                              <div className="flex items-center justify-between text-cyan-400">
                                <span className="font-bold">{msg.name} ({msg.email})</span>
                                <span className="text-slate-500">{new Date(msg.date).toLocaleString()}</span>
                              </div>
                              <div className="text-white font-bold">{msg.subject}</div>
                              <p className="text-slate-300 font-sans text-sm">{msg.message}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 bg-slate-950 text-center font-mono text-xs text-slate-500 space-y-4 relative z-10">
        <div className="flex items-center justify-center gap-3">
          <Shield className="w-5 h-5 text-cyan-400" />
          <span className="text-cyan-400 font-bold tracking-widest uppercase">Amir Hussain &bull; Cyber Security Portfolio</span>
        </div>
        <div className="flex justify-center gap-4 pt-2">
          <a href="https://linkedin.com/in/amir-hussain-947a72434/" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all" title="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="https://github.com/amirhussain-sec" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all" title="GitHub">
            <Github className="w-4 h-4" />
          </a>
          <a href={`mailto:${profile.email}`} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all" title="Email">
            <Mail className="w-4 h-4" />
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} Amir Hussain. BS Cyber Security, Superior University Lahore, Pakistan. All rights reserved.</p>
        <div className="flex justify-center gap-6 text-slate-400">
          <a href="#" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#connect" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
      </footer>

    </div>
  );
}
