import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Database,
  Search,
  BookOpen,
  Network,
  Cpu,
  Layers,
  FileCheck,
  CheckCircle,
  XCircle,
  HelpCircle,
  Github,
  ChevronDown,
  Building,
  GraduationCap,
  Scale,
  Activity,
  UserCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("nexusrag_token");
    setIsLoggedIn(!!token);
  }, []);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/app");
    } else {
      navigate("/login");
    }
  };

  const faqData = [
    {
      q: "What is Retrieval-Augmented Generation (RAG)?",
      a: "RAG is an architectural pattern that optimizes the output of a Large Language Model (LLM) by referencing an authoritative, external knowledge base before generating responses. This ensures responses are factual, grounded in your documents, and contain source citations.",
    },
    {
      q: "What document formats does NexusRAG support?",
      a: "NexusRAG supports PDF, DOCX, PPTX, TXT, MD, HTML, CSV, and JSON formats. Using Docling, it extracts text, tables, and images accurately.",
    },
    {
      q: "Is my enterprise data secure?",
      a: "Yes. NexusRAG runs completely in your infrastructure. Data is stored in your PostgreSQL database and local ChromaDB instance. There is no external data sharing, and all API calls are JWT-protected.",
    },
    {
      q: "Can local LLMs be used?",
      a: "Absolutely. NexusRAG supports local model providers like Ollama, allowing you to run Llama 3 or Mistral fully offline, in addition to cloud providers like Gemini and OpenAI.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07050e] text-slate-100 font-sans selection:bg-primary/30 relative overflow-x-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-primary/10 via-violet-600/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] left-[-200px] w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[1600px] right-[-200px] w-96 h-96 rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#07050e]/80 backdrop-blur-md border-b border-white/5 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-tr from-primary to-violet-500 text-white shadow-lg shadow-primary/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            NexusRAG
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400 font-medium">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
          >
            <Github className="h-4 w-4" />
          </a>
          <Button
            onClick={handleGetStarted}
            className="bg-white hover:bg-slate-100 text-slate-950 font-semibold rounded-lg text-xs px-4 py-2 transition-all shadow-lg shadow-white/5"
          >
            {isLoggedIn ? "Access Dashboard" : "Sign In"}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 text-center max-w-5xl mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-6 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" />
          Enterprise AI Platform Live
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Nexus<span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-violet-400 to-violet-600">RAG</span>
        </h1>
        <p className="text-xl md:text-2xl font-bold text-slate-200 mb-4 tracking-wide">
          Enterprise AI Knowledge Intelligence Platform
        </p>
        <p className="text-sm md:text-base text-slate-400 max-w-3xl leading-relaxed mb-8">
          NexusRAG transforms enterprise documents into an intelligent AI-powered knowledge system using Retrieval-Augmented Generation (RAG), Semantic Search, Vector Databases, Knowledge Graphs, and Large Language Models. Upload documents, search intelligently, and receive accurate answers with citations.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={handleGetStarted}
            className="bg-primary hover:bg-primary/95 text-white font-semibold rounded-lg text-sm px-6 py-3 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            {isLoggedIn ? "Enter Platform" : "Get Started"}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <a href="#demo">
            <Button variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white text-slate-300 font-semibold rounded-lg text-sm px-6 py-3 transition-all">
              Live Demo
            </Button>
          </a>
          <a href="#architecture">
            <Button variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white text-slate-300 font-semibold rounded-lg text-sm px-6 py-3 transition-all">
              View Architecture
            </Button>
          </a>
        </div>

        {/* Animated Moving Grid Background Design */}
        <div className="w-full max-w-4xl border border-white/5 bg-slate-900/30 rounded-xl mt-16 p-2 backdrop-blur-md relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-md pointer-events-none rounded-xl" />
          <div className="absolute -top-1 px-3 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-400 font-mono left-6 border border-white/5">
            PLATFORM INTERFACE PREVIEW
          </div>
          <img
            src="/static/doc-images/preview.png"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop";
            }}
            alt="NexusRAG Interface Preview"
            className="w-full rounded-lg object-cover shadow-2xl h-80 filter brightness-90 group-hover:brightness-100 transition-all duration-300"
          />
        </div>
      </section>

      {/* About NexusRAG */}
      <section id="about" className="py-20 border-t border-white/5 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-6">
              About NexusRAG
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              NexusRAG is built to address the critical gaps in enterprise search. In large organizations, up to 30% of employee time is spent seeking information buried inside PDFs, presentations, internal wikis, and technical disclaimers. 
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              We developed NexusRAG to combine the capabilities of a modern Vector Search index with a deep Semantic Knowledge Graph. This allows the AI assistant to perform multi-hop retrieval, connect abstract concepts, understand tabular metrics, and deliver comprehensive, grounded answers that link back to the source documents.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <span className="block text-2xl font-bold text-primary mb-1">0.1s</span>
                <span className="text-xs text-slate-400">Query Embedding Latency</span>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <span className="block text-2xl font-bold text-violet-400 mb-1">100%</span>
                <span className="text-xs text-slate-400">Verifiable Citations</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/5 bg-slate-900/20 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-primary tracking-wide uppercase">Core Philosophy</h3>
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <p><strong>Grounded Answers First:</strong> The platform explicitly limits generated output to parsed knowledge contexts to prevent LLM hallucinations.</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <p><strong>Knowledge Graphs:</strong> We extract entities (Organizations, Personen, Metrics) and model relationships (Works At, Regulated By) to answer multi-stage questions.</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <p><strong>Secure Infrastructure:</strong> Local SQLite/PostgreSQL storage coupled with native file upload protection guarantees zero third-party compliance leaks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built & Solutions */}
      <section className="py-20 border-t border-white/5 bg-[#0b0816]/30 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold tracking-tight text-center text-white mb-12">
            Why We Built NexusRAG
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl border border-rose-500/10 bg-rose-950/[0.02] space-y-4">
              <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-rose-500" />
                The Problems
              </h3>
              <ul className="space-y-3 text-xs text-slate-400 font-medium">
                <li className="flex gap-2"><span>•</span> Searching thousands of documents manually takes hours.</li>
                <li className="flex gap-2"><span>•</span> Duplicate files clutter vector space and degrade retriever performance.</li>
                <li className="flex gap-2"><span>•</span> Traditional keyword search fails on complex semantic meanings.</li>
                <li className="flex gap-2"><span>•</span> Standard LLM assistants hallucinate metrics without document backing.</li>
                <li className="flex gap-2"><span>•</span> Citations are often missing, leaving responses unverified.</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl border border-emerald-500/10 bg-emerald-950/[0.02] space-y-4">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                The Solutions
              </h3>
              <ul className="space-y-3 text-xs text-slate-400 font-medium">
                <li className="flex gap-2"><span>•</span> <strong>Hybrid Search:</strong> Combines semantic meaning with keyword constraints.</li>
                <li className="flex gap-2"><span>•</span> <strong>Interactive Deduplication:</strong> Identifies hashes prior to database writes.</li>
                <li className="flex gap-2"><span>•</span> <strong>Knowledge Graph:</strong> Understands connections across documents.</li>
                <li className="flex gap-2"><span>•</span> <strong>Cross-Encoder Reranking:</strong> Ranks document chunks by semantic match.</li>
                <li className="flex gap-2"><span>•</span> <strong>Grounded Answer Engine:</strong> Verifies every output sentence.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workflow Progress */}
      <section className="py-20 border-t border-white/5 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold tracking-tight text-center text-white mb-12">
          Grounded RAG Ingestion & Query Workflow
        </h2>
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 text-xs font-mono">
          {[
            "Upload Documents",
            "OCR & Docling Parse",
            "Table & Image Extraction",
            "Chunk Deduplication",
            "Generate Embeddings",
            "ChromaDB Indexing",
            "Knowledge Graph Ingest",
            "Hybrid Retrieval",
            "Cross-Encoder Rerank",
            "Grounded LLM Chat",
          ].map((step, idx) => (
            <div
              key={step}
              className="flex items-center gap-2 p-3 rounded-lg border border-white/5 bg-slate-900/30 text-slate-300"
            >
              <span className="text-primary font-bold">{idx + 1}</span>
              <span>{step}</span>
              {idx < 9 && <ArrowRight className="h-3 w-3 text-slate-600 hidden md:block" />}
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 border-t border-white/5 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold tracking-tight text-center text-white mb-12">
          Enterprise Feature Suite
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Sparkles,
              title: "AI Chat & Conversational Memory",
              desc: "Multi-turn context-aware conversation history saved directly to your PostgreSQL database.",
            },
            {
              icon: Search,
              title: "Hybrid Keyword & Semantic Search",
              desc: "Combines keyword metrics with dense vector search to capture exact terms and semantic meanings.",
            },
            {
              icon: Network,
              title: "Knowledge Graph Integration",
              desc: "Runs LightRAG graph networks. Links entities, subjects, and concepts dynamically.",
            },
            {
              icon: Layers,
              title: "Pre-Ingestion Deduplication",
              desc: "Checks file hashes (SHA256) and character similarity to block duplicate indexing.",
            },
            {
              icon: FileCheck,
              title: "Granular Source Citations",
              desc: "Lists the source documents, page numbers, and section headers backing every answer.",
            },
            {
              icon: Cpu,
              title: "Fast Local CPU Performance",
              desc: "Loads optimized 120MB embedding models locally. Low latency on standard CPUs.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="p-6 rounded-xl border border-white/5 bg-slate-950/40 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm text-white mb-2">{feat.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Who Can Use & Use Cases */}
      <section className="py-20 border-t border-white/5 bg-[#0b0816]/30 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">Who Can Use NexusRAG</h2>
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="p-3.5 rounded-lg border border-white/5 bg-slate-950/60 flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                <span>Enterprises</span>
              </div>
              <div className="p-3.5 rounded-lg border border-white/5 bg-slate-950/60 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-violet-400" />
                <span>Universities</span>
              </div>
              <div className="p-3.5 rounded-lg border border-white/5 bg-slate-950/60 flex items-center gap-2">
                <Scale className="h-4 w-4 text-primary" />
                <span>Legal Firms</span>
              </div>
              <div className="p-3.5 rounded-lg border border-white/5 bg-slate-950/60 flex items-center gap-2">
                <Activity className="h-4 w-4 text-violet-400" />
                <span>Healthcare</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">Target Use Cases</h2>
            <ul className="space-y-3.5 text-xs text-slate-400 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Internal Company Wikis & HR Policy Search</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Technical Documentation & Developer Copilots</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Academic Literature Reviews & Research Databases</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Financial Analysis & Compliance Disclaimers Lookups</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Technology Stack & Architecture */}
      <section id="architecture" className="py-20 border-t border-white/5 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold tracking-tight text-center text-white mb-12">
          Architecture & Technology Stack
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" />
              Technology Stack
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-400">
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <strong className="block text-white mb-1">Frontend</strong>
                React, TS, TailwindCSS, Vite
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <strong className="block text-white mb-1">Backend</strong>
                FastAPI, Uvicorn, Python
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <strong className="block text-white mb-1">Database</strong>
                PostgreSQL (SQLAlchemy async)
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40">
                <strong className="block text-white mb-1">Vector DB & AI</strong>
                ChromaDB, Gemini API, LightRAG
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/5 bg-slate-950/40 p-6 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-primary mb-4 tracking-wider uppercase">System Architecture Flow</h3>
            <div className="space-y-2 text-[10px] font-mono text-slate-400">
              <div className="flex items-center gap-2 bg-[#0c0a1a] p-2 rounded border border-white/5 text-slate-200">
                <UserCheck className="h-4 w-4 text-primary" />
                <span>USER &rarr; Frontend Route Guard (JWT verification)</span>
              </div>
              <div className="flex items-center gap-2 bg-[#0c0a1a] p-2 rounded border border-white/5">
                <Zap className="h-4 w-4 text-primary" />
                <span>API ROUTER &rarr; Upload / Query Router Endpoint</span>
              </div>
              <div className="flex items-center gap-2 bg-[#0c0a1a] p-2 rounded border border-white/5">
                <Layers className="h-4 w-4 text-primary" />
                <span>PARSER &rarr; Docling parsing + Pre-Ingestion Deduplication</span>
              </div>
              <div className="flex items-center gap-2 bg-[#0c0a1a] p-2 rounded border border-white/5">
                <Database className="h-4 w-4 text-primary" />
                <span>DATABASE &rarr; ChromaDB (Embeddings) + PostgreSQL (Metadata)</span>
              </div>
              <div className="flex items-center gap-2 bg-[#0c0a1a] p-2 rounded border border-white/5 text-slate-200">
                <Cpu className="h-4 w-4 text-primary" />
                <span>LLM CHAT &rarr; Hybrid Search &rarr; Cross Reranking &rarr; Answer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 border-t border-white/5 bg-[#0b0816]/30 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-center text-white mb-8">
            Traditional Search vs NexusRAG
          </h2>
          <div className="rounded-xl border border-white/5 overflow-hidden">
            <table className="w-full text-xs text-left text-slate-400">
              <thead className="bg-[#0b0816]/80 text-[10px] uppercase font-bold text-white tracking-wider border-b border-white/5">
                <tr>
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4">Traditional Search</th>
                  <th className="px-6 py-4 text-primary">NexusRAG Platform</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium">
                <tr>
                  <td className="px-6 py-4 text-white">Keyword Matching</td>
                  <td className="px-6 py-4">Basic matching</td>
                  <td className="px-6 py-4 text-emerald-400">Deep search indexing</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Semantic Search</td>
                  <td className="px-6 py-4">None / Regex-based</td>
                  <td className="px-6 py-4 text-emerald-400">Dense vector similarity</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Knowledge Graphs</td>
                  <td className="px-6 py-4">None</td>
                  <td className="px-6 py-4 text-emerald-400">Entity relation modeling</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">AI Citations</td>
                  <td className="px-6 py-4">None</td>
                  <td className="px-6 py-4 text-emerald-400">Verifiable document links</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Duplicate Check</td>
                  <td className="px-6 py-4">Duplicate filenames allowed</td>
                  <td className="px-6 py-4 text-emerald-400">SHA256 check on upload</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-t border-white/5 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-extrabold tracking-tight text-center text-white mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <div key={i} className="rounded-xl border border-white/5 bg-slate-950/40 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-semibold hover:bg-white/[0.02] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                  {faq.q}
                </span>
                <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${activeFaq === i ? "rotate-180" : ""}`} />
              </button>
              {activeFaq === i && (
                <div className="px-6 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 bg-[#090712]/30">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-tr from-primary/10 via-[#07050e]/50 to-violet-900/10 px-6 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Build Your Enterprise AI Knowledge Platform Today
          </h2>
          <p className="text-xs text-slate-400 mb-8 max-w-xl leading-relaxed">
            Harness semantic search, vector models, and knowledge graph mapping to eliminate silos. Secure, offline, and ready to scale.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={handleGetStarted}
              className="bg-primary hover:bg-primary/95 text-white font-semibold rounded-lg text-sm px-6 py-3 transition-all flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white/10 hover:bg-white/5 text-slate-300 font-semibold rounded-lg text-sm px-6 py-3 transition-all">
                GitHub Repository
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-12 text-slate-500 text-xs bg-[#040308]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-slate-300 mb-3 uppercase tracking-wider text-[10px]">Product</h4>
            <ul className="space-y-2 font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Architecture</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-300 mb-3 uppercase tracking-wider text-[10px]">Developer</h4>
            <ul className="space-y-2 font-medium">
              <li><a href="https://github.com" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-300 mb-3 uppercase tracking-wider text-[10px]">Company</h4>
            <ul className="space-y-2 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-slate-300 mb-3 uppercase tracking-wider text-[10px]">NexusRAG Engine</h4>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              Next-generation Retrieval-Augmented Generation platform built with sentence embeddings, cross-rerankers, and custom knowledge graph graphs.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} NexusRAG. All rights reserved.</p>
          <p className="font-mono text-[9px] text-slate-700">VERSION 1.2.0 (ENTERPRISE)</p>
        </div>
      </footer>
    </div>
  );
}
