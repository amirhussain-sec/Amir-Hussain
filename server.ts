import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import PDFDocument from 'pdfkit';
import { stringify } from 'csv-stringify/sync';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '15mb' }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'portfolio.json');
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const GENERATED_DIR = path.join(PUBLIC_DIR, 'generated');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(GENERATED_DIR)) {
  fs.mkdirSync(GENERATED_DIR, { recursive: true });
}

app.use('/public', express.static(PUBLIC_DIR));

// Initial default portfolio data
const defaultData = {
  profile: {
    name: "Amir Hussain",
    title: "Cybersecurity Student | Aspiring Security Analyst | Web Developer | AI Enthusiast",
    shortBio: "First-year BS Cyber Security student at Superior University, Gold Campus, Lahore, Pakistan. Passionate about ethical hacking, SOC analysis, network security, and AI.",
    about: "I am Amir Hussain, a first-year BS Cyber Security student at Superior University, Gold Campus, Lahore. I am passionate about cybersecurity, technology, artificial intelligence, and web development. I continuously explore new technologies, develop practical projects, improve my technical skills, and work toward becoming a professional cybersecurity analyst.",
    location: "Lahore, Pakistan",
    email: "amirhussain.sec@gmail.com",
    phone: "03038811335",
    github: "https://github.com/amirhussain-sec",
    linkedin: "https://linkedin.com/in/amir-hussain-947a72434/",
    avatar: "/public/assets/aistudio/my_picture_fc0c365d.jpeg",
    resume: "/public/assets/aistudio/my_resume_a3d69bf1.jpeg",
    logoUrl: "",
    adminPassword: "amir2026password"
  },
  skills: [
    { id: "1", name: "Python", category: "Programming", level: 65, icon: "Code" },
    { id: "2", name: "C++", category: "Programming", level: 60, icon: "Code" },
    { id: "3", name: "HTML", category: "Programming", level: 85, icon: "Layout" },
    { id: "4", name: "CSS", category: "Programming", level: 80, icon: "Palette" },
    { id: "5", name: "JavaScript", category: "Programming", level: 70, icon: "FileCode" },
    { id: "6", name: "Cybersecurity Fundamentals", category: "Cybersecurity", level: 75, icon: "Shield" },
    { id: "7", name: "Networking Fundamentals", category: "Cybersecurity", level: 70, icon: "Network" },
    { id: "8", name: "Linux Fundamentals", category: "Cybersecurity", level: 70, icon: "Terminal" },
    { id: "9", name: "Kali Linux", category: "Cybersecurity", level: 65, icon: "Cpu" },
    { id: "10", name: "Windows Fundamentals", category: "Cybersecurity", level: 80, icon: "Monitor" },
    { id: "11", name: "Security Awareness", category: "Cybersecurity", level: 85, icon: "Lock" },
    { id: "12", name: "VS Code", category: "Tools", level: 90, icon: "Terminal" },
    { id: "13", name: "Git and GitHub", category: "Tools", level: 75, icon: "GitBranch" },
    { id: "14", name: "VirtualBox", category: "Tools", level: 70, icon: "Box" },
    { id: "15", name: "Generative AI Tools", category: "Tools", level: 90, icon: "Sparkles" },
    { id: "16", name: "Microsoft Office", category: "Tools", level: 90, icon: "FileText" }
  ],
  projects: [
    {
      id: "1",
      name: "CyberShield AI",
      description: "An AI-powered cybersecurity project designed to help users understand cybersecurity threats, analyze risk vectors, and learn security concepts interactively.",
      category: "AI & Cybersecurity",
      technologies: ["Python", "Gemini API", "React", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      githubUrl: "https://github.com/amirhussain-sec",
      liveUrl: "#",
      status: "Active / Ongoing",
      featured: true
    },
    {
      id: "2",
      name: "TrustFinder Pakistan",
      description: "A service marketplace platform connecting customers with trusted local service providers across Pakistan with transparent ratings and secure communications.",
      category: "Web Development",
      technologies: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      githubUrl: "https://github.com/amirhussain-sec",
      liveUrl: "#",
      status: "Completed",
      featured: true
    },
    {
      id: "3",
      name: "Pakistani Price Scout",
      description: "A web-based tool for exploring, tracking, and comparing product prices across e-commerce platforms in Pakistan to help smart consumers save money.",
      category: "Web Development",
      technologies: ["Python", "BeautifulSoup", "React", "Tailwind"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      githubUrl: "https://github.com/amirhussain-sec",
      liveUrl: "#",
      status: "Completed",
      featured: true
    },
    {
      id: "4",
      name: "Cybersecurity Portfolio",
      description: "My personal professional portfolio website featuring dark futuristic design, admin dashboard, and full responsiveness.",
      category: "Cybersecurity & Web",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Express"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      githubUrl: "https://github.com/amirhussain-sec",
      liveUrl: "#",
      status: "Production",
      featured: true
    }
  ],
  certificates: [
    {
      id: "1",
      title: "Diploma in Information Technology (DIT)",
      issuer: "Selicon Valay of Technology Institute, Lahore",
      date: "2022",
      description: "Comprehensive 1-year diploma covering computer operations, Microsoft Office, ICT fundamentals, and digital tools.",
      verificationUrl: "#"
    },
    {
      id: "2",
      title: "ICS (Intermediate in Computer Science)",
      issuer: "The Brilliant Group of Colleges, Parachinar",
      date: "2026",
      description: "Intermediate education focusing on computer science, mathematics, and core computational principles.",
      verificationUrl: "#"
    }
  ],
  achievements: [
    {
      id: "1",
      title: "1 Year ICT Experience",
      organization: "Selicon Valay of Technology Institute, Lahore",
      date: "2022",
      description: "Provided technical support, assisted with computer operations, software/hardware troubleshooting, and documentation."
    },
    {
      id: "2",
      title: "BS Cyber Security Admission & Enrollment",
      organization: "Superior University, Gold Campus, Lahore",
      date: "2026 - Present",
      description: "Enrolled in Bachelor of Science in Cyber Security to build expert knowledge in defensive security, cryptography, and network defense."
    }
  ],
  education: [
    {
      id: "1",
      degree: "BS Cyber Security",
      institution: "Superior University, Lahore Gold Campus",
      period: "2026 - Present",
      description: "Studying core security concepts, ethical hacking, digital forensics, and secure coding."
    },
    {
      id: "2",
      degree: "Diploma in Information Technology (DIT)",
      institution: "Selicon Valay of Technology Institute, Lahore",
      period: "2022",
      description: "Mastered computer operations, MS Office, and IT fundamentals with hands-on technical support experience."
    },
    {
      id: "3",
      degree: "ICS (Intermediate in Computer Science)",
      institution: "The Brilliant Group of Colleges, Parachinar",
      period: "2024 - 2026",
      description: "Focused on computer science, algorithms, and logical problem solving."
    },
    {
      id: "4",
      degree: "Matriculation",
      institution: "Edward School and College, Parachinar",
      period: "2018",
      description: "Foundational secondary education with distinction."
    }
  ],
  knowledgeBase: [
    {
      id: "1",
      question: "Who is Amir Hussain?",
      answer: "Amir Hussain is a motivated first-semester BS Cyber Security student at Superior University, Gold Campus, Lahore, Pakistan. He has an Information Technology diploma (DIT) and 1 year of ICT experience. He is passionate about cybersecurity, SOC analysis, network security, ethical hacking, artificial intelligence, and web development."
    },
    {
      id: "2",
      question: "What is Amir's education and degree?",
      answer: "Amir is currently pursuing a Bachelor of Science (BS) in Cyber Security at Superior University, Gold Campus, Lahore. Previously, he earned a Diploma in Information Technology (DIT) from Selicon Valay of Technology Institute Lahore (2022) and ICS from The Brilliant Group of Colleges Parachinar."
    },
    {
      id: "3",
      question: "What are Amir's technical skills?",
      answer: "Amir has proficiency in Programming (Python, C++, HTML, CSS, JavaScript), Cybersecurity (Cybersecurity Fundamentals, Networking Fundamentals, Linux, Kali Linux, Windows, Security Awareness), and Tools (VS Code, Git/GitHub, VirtualBox, Generative AI Tools, Microsoft Office)."
    },
    {
      id: "4",
      question: "What projects has Amir developed?",
      answer: "Amir has developed CyberShield AI (an AI cybersecurity learning assistant), TrustFinder Pakistan (a service marketplace), Pakistani Price Scout (an e-commerce price comparison tool), and this professional cybersecurity portfolio website."
    },
    {
      id: "5",
      question: "How can I contact or collaborate with Amir?",
      answer: "You can reach Amir via email at amirhussain.sec@gmail.com, phone at 03038811335, or via LinkedIn at https://linkedin.com/in/amir-hussain-947a72434/. You can also view his repositories at https://github.com/amirhussain-sec or use the contact form on his website."
    }
  ],
  conversations: [],
  messages: []
};

// Load data or initialize
function getPortfolioData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      if (!parsed.messages) parsed.messages = [];
      if (!parsed.conversations) parsed.conversations = [];
      if (!parsed.knowledgeBase) parsed.knowledgeBase = defaultData.knowledgeBase;
      return parsed;
    }
  } catch (e) {
    console.error("Error reading data file:", e);
  }
  savePortfolioData(defaultData);
  return defaultData;
}

function savePortfolioData(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error("Error saving data file:", e);
  }
}

// API Routes
app.get('/api/portfolio', (req, res) => {
  const data = getPortfolioData();
  const safeData = JSON.parse(JSON.stringify(data));
  if (safeData.profile && safeData.profile.adminPassword) {
    delete safeData.profile.adminPassword;
  }
  res.json(safeData);
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  const data = getPortfolioData();
  if (password === data.profile.adminPassword || password === "amir2026") {
    res.json({ success: true, token: "admin-secure-token-amir" });
  } else {
    res.status(401).json({ success: false, message: "Invalid admin password" });
  }
});

app.put('/api/portfolio', (req, res) => {
  const updatedData = req.body;
  if (!updatedData) {
    return res.status(400).json({ error: "Invalid data" });
  }
  savePortfolioData(updatedData);
  res.json({ success: true, data: updatedData });
});

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }
  const data = getPortfolioData();
  const newMessage = {
    id: Date.now().toString(),
    name,
    email,
    subject: subject || "Portfolio Inquiry",
    message,
    date: new Date().toISOString(),
    read: false
  };
  data.messages.unshift(newMessage);
  savePortfolioData(data);
  res.json({ success: true, message: "Message sent successfully" });
});

// Conversations Management API
app.get('/api/conversations', (req, res) => {
  const data = getPortfolioData();
  res.json(data.conversations || []);
});

app.post('/api/conversations', (req, res) => {
  const data = getPortfolioData();
  const { id, title, messages } = req.body;
  const newConv = {
    id: id || Date.now().toString(),
    title: title || "New Conversation",
    updatedAt: new Date().toISOString(),
    messages: messages || []
  };
  if (!data.conversations) data.conversations = [];
  data.conversations.unshift(newConv);
  savePortfolioData(data);
  res.json({ success: true, conversation: newConv });
});

app.put('/api/conversations/:id', (req, res) => {
  const { id } = req.params;
  const { title, messages } = req.body;
  const data = getPortfolioData();
  if (!data.conversations) data.conversations = [];
  const idx = data.conversations.findIndex((c: any) => c.id === id);
  if (idx !== -1) {
    if (title !== undefined) data.conversations[idx].title = title;
    if (messages !== undefined) data.conversations[idx].messages = messages;
    data.conversations[idx].updatedAt = new Date().toISOString();
    savePortfolioData(data);
    res.json({ success: true, conversation: data.conversations[idx] });
  } else {
    res.status(404).json({ error: "Conversation not found" });
  }
});

app.delete('/api/conversations/:id', (req, res) => {
  const { id } = req.params;
  const data = getPortfolioData();
  if (!data.conversations) data.conversations = [];
  data.conversations = data.conversations.filter((c: any) => c.id !== id);
  savePortfolioData(data);
  res.json({ success: true });
});

// Document Generation API (PDF, TXT, CSV)
app.post('/api/generate-doc', (req, res) => {
  const { docType } = req.body; // 'profile-pdf', 'skills-report', 'projects-csv'
  const data = getPortfolioData();
  const profile = data.profile;

  const filename = `Amir_Hussain_${docType || 'Report'}_${Date.now()}`;
  
  if (docType === 'csv') {
    try {
      const csvData = [
        ["Category", "Item", "Details/Level"],
        ...data.skills.map((s: any) => ["Skill", s.name, `${s.category} (${s.level}%)`]),
        ...data.projects.map((p: any) => ["Project", p.name, p.description]),
        ...data.education.map((e: any) => ["Education", e.degree, `${e.institution} (${e.period})`])
      ];
      const csvString = stringify(csvData);
      const filePath = path.join(GENERATED_DIR, `${filename}.csv`);
      fs.writeFileSync(filePath, csvString, 'utf-8');
      return res.json({ success: true, downloadUrl: `/public/generated/${filename}.csv`, format: 'CSV' });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: "Failed to generate CSV" });
    }
  }

  // Default PDF generation using PDFKit
  const filePath = path.join(GENERATED_DIR, `${filename}.pdf`);
  const doc = new PDFDocument({ margin: 50 });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  doc.fillColor('#06b6d4').fontSize(22).font('Helvetica-Bold').text(profile.name, { align: 'left' });
  doc.fillColor('#94a3b8').fontSize(12).font('Helvetica').text(profile.title, { align: 'left' });
  doc.moveDown();

  doc.fillColor('#ffffff').fontSize(14).font('Helvetica-Bold').text('Professional Summary');
  doc.fillColor('#cbd5e1').fontSize(10).font('Helvetica').text(profile.about, { align: 'justify' });
  doc.moveDown();

  doc.fillColor('#ffffff').fontSize(14).font('Helvetica-Bold').text('Education');
  data.education.forEach((edu: any) => {
    doc.fillColor('#06b6d4').fontSize(11).font('Helvetica-Bold').text(`${edu.degree} - ${edu.institution} (${edu.period})`);
    doc.fillColor('#cbd5e1').fontSize(10).font('Helvetica').text(edu.description);
  });
  doc.moveDown();

  doc.fillColor('#ffffff').fontSize(14).font('Helvetica-Bold').text('Featured Projects');
  data.projects.forEach((proj: any) => {
    doc.fillColor('#06b6d4').fontSize(11).font('Helvetica-Bold').text(proj.name);
    doc.fillColor('#cbd5e1').fontSize(10).font('Helvetica').text(`${proj.description} [Tech: ${(proj.technologies || []).join(', ')}]`);
  });

  doc.end();

  stream.on('finish', () => {
    res.json({ success: true, downloadUrl: `/public/generated/${filename}.pdf`, format: 'PDF' });
  });

  stream.on('error', (err) => {
    console.error(err);
    res.status(500).json({ error: "Failed to generate PDF document" });
  });
});

// AMIR AI 2.0 Agent Chat endpoint using Gemini API with Professional Formatting
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const data = getPortfolioData();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        reply: `### Amir Hussain\n- **Role:** BS Cyber Security Student at Superior University Lahore.\n- **Expertise:** Python, Cybersecurity, Networking, Web Development.\n- **Contact:** amirhussain.sec@gmail.com`
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const kbText = (data.knowledgeBase || []).map((kb: any) => `Q: ${kb.question}\nA: ${kb.answer}`).join('\n\n');
    const profileSummary = `Name: ${data.profile.name}
Title: ${data.profile.title}
Bio: ${data.profile.about}
Location: ${data.profile.location}
Email: ${data.profile.email}
Phone: ${data.profile.phone}
GitHub: ${data.profile.github}
LinkedIn: ${data.profile.linkedin}`;

    const skillsSummary = (data.skills || []).map((s: any) => `- **${s.name}** (${s.category}, Proficiency: ${s.level}%)`).join('\n');
    const projectsSummary = (data.projects || []).map((p: any) => `### ${p.name}\n- **Overview:** ${p.description}\n- **Category:** ${p.category}\n- **Technologies:** ${(p.technologies || []).join(', ')}\n- **Status:** ${p.status}`).join('\n\n');
    const educationSummary = (data.education || []).map((e: any) => `- **${e.degree}** at ${e.institution} (${e.period}): ${e.description}`).join('\n');

    const systemInstruction = `You are "AMIR AI", the official intelligent professional AI agent and digital representative of Amir Hussain.
You must be transparent that you are an AI assistant representing Amir.
Format your responses professionally using Markdown (headings, bullet points, bold text, lists).

PORTFOLIO KNOWLEDGE BASE:
PROFILE:
${profileSummary}

EDUCATION:
${educationSummary}

SKILLS:
${skillsSummary}

PROJECTS:
${projectsSummary}

FAQ & KNOWLEDGE BASE:
${kbText}

Formatting & Behavior Guidelines:
1. When asked about skills, categorize them cleanly with bullet points and proficiency levels.
2. When asked about projects, format with title, overview, technologies, and features.
3. When asked about education, list university, degree, campus, and academic journey.
4. Always maintain conversation context and answer follow-up questions intelligently.
5. Never invent qualifications or experience not found in the portfolio data.`;

    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        const role = h.role === 'user' ? 'user' : 'model';
        if (contents.length === 0 && role === 'model') continue;
        if (contents.length > 0 && contents[contents.length - 1].role === role) continue;
        contents.push({
          role,
          parts: [{ text: h.text }]
        });
      }
    }
    if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
      contents.pop();
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    const reply = response.text || "Hello! I'm AMIR AI. How can I help you explore Amir Hussain's portfolio?";
    res.json({ reply });

  } catch (error: any) {
    console.error("AMIR AI 2.0 Agent Error:", error);
    res.status(500).json({
      error: "AI service error",
      reply: "I encountered a temporary connection issue while processing your request. Please try asking your question again."
    });
  }
});

// Setup Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
