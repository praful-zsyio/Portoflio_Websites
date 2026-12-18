import { useEffect, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';

import { askAIAssistant, createAIProject } from '../api/portfolioApi';

const STACK_OPTIONS = [
  'Django',
  'React.js',
  'DRF',
  'FastAPI',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
  'JWT Auth',
  'RBAC',
  'NLP / ML',
  'Tailwind CSS',
];

const QUICK_PROMPTS = [
  'Build an AI Attendance & Payroll SaaS portal combining HRMS RBAC and dashboards',
  'Create an AI Study Recommender + Live Classroom analytics system',
  'Design an Automated E-Commerce Order & Salon Booking Intelligence portal',
];

const QUICK_QUESTIONS = [
  'How does Praful use Python, Django, JWT, and RBAC across his projects?',
  'Summarize Praful’s e-commerce and database experience',
  'What Machine Learning, NLP, and Data Science skills does Praful have?',
];

export function AIStudioPanel({ projects, initialBaseSlug, onProjectCreated }) {
  const [baseSlugs, setBaseSlugs] = useState(
    initialBaseSlug ? [initialBaseSlug] : []
  );
  const [preferredStack, setPreferredStack] = useState([
    'Django',
    'React.js',
    'REST APIs',
    'JWT Auth',
  ]);
  const [prompt, setPrompt] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [createResult, setCreateResult] = useState(null);

  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [askError, setAskError] = useState(null);
  const [assistantResult, setAssistantResult] = useState(null);

  useEffect(() => {
    if (initialBaseSlug) {
      setBaseSlugs([initialBaseSlug]);
    }
  }, [initialBaseSlug]);

  const toggleBase = (slug) => {
    setBaseSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleStack = (tech) => {
    setPreferredStack((prev) =>
      prev.includes(tech) ? prev.filter((s) => s !== tech) : [...prev, tech]
    );
  };

  const handleGenerate = async (save) => {
    const cleaned = prompt.trim();
    if (cleaned.length < 4) {
      setCreateError('Describe the project goal in at least 4 characters.');
      return;
    }
    setCreating(true);
    setCreateError(null);
    try {
      const res = await createAIProject({
        prompt: cleaned,
        base_projects: baseSlugs,
        preferred_stack: preferredStack,
        save,
      });
      setCreateResult(res);
      if (save && res.project) {
        onProjectCreated(res.project);
      }
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : 'Unable to generate project.'
      );
    } finally {
      setCreating(false);
    }
  };

  const handleAsk = async () => {
    const cleaned = question.trim();
    if (cleaned.length < 3) {
      setAskError('Enter a question or paste a job description.');
      return;
    }
    setAsking(true);
    setAskError(null);
    try {
      const res = await askAIAssistant(cleaned);
      setAssistantResult(res);
    } catch (err) {
      setAskError(
        err instanceof Error ? err.message : 'Unable to reach AI assistant.'
      );
    } finally {
      setAsking(false);
    }
  };

  return (
    <div id="ai-studio" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. AI Project Creator */}
      <div className="rounded-3xl bg-surface border border-stroke p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles size={17} className="text-[#89AACC]" />
            <h3 className="text-xl font-display italic text-text-primary">
              AI Project Creator (Use My Projects)
            </h3>
          </div>
          <span className="text-[11px] uppercase tracking-widest text-muted border border-stroke rounded-full px-3 py-1">
            Django AI
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted uppercase tracking-wider">
            Base Projects to Remix / Combine
          </p>
          <div className="flex flex-wrap gap-2">
            {projects.map((proj) => {
              const active = baseSlugs.includes(proj.slug);
              return (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => toggleBase(proj.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-text-primary text-bg border-text-primary font-medium'
                      : 'bg-bg text-muted border-stroke hover:text-text-primary'
                  }`}
                >
                  {proj.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted uppercase tracking-wider">
            Target Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {STACK_OPTIONS.map((tech) => {
              const active = preferredStack.includes(tech);
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => toggleStack(tech)}
                  className={`px-2.5 py-1 rounded-full text-[11px] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#89AACC] text-text-primary bg-[#4E85BF]/20'
                      : 'border-stroke text-muted bg-bg hover:text-text-primary'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">
            Project Goal / Prompt *
          </span>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want AI to build using Praful's existing architectures..."
            className="w-full rounded-2xl bg-bg border border-stroke px-4 py-3 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => setPrompt(qp)}
              className="text-[11px] px-3 py-1.5 rounded-full bg-bg border border-stroke text-muted hover:text-text-primary transition-colors cursor-pointer text-left"
            >
              {qp.slice(0, 42)}...
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={creating}
            onClick={() => handleGenerate(false)}
            className="rounded-full border border-stroke bg-bg px-5 py-2.5 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] disabled:opacity-50 cursor-pointer"
          >
            {creating ? 'Generating...' : 'Preview Blueprint'}
          </button>
          <button
            type="button"
            disabled={creating}
            onClick={() => handleGenerate(true)}
            className="rounded-full accent-gradient px-5 py-2.5 text-xs uppercase tracking-wider font-medium text-bg hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {creating ? 'Saving...' : 'Create & Save to Portfolio'}
          </button>
        </div>

        {createError && (
          <p className="text-xs text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl px-3 py-2">
            {createError}
          </p>
        )}

        {createResult && (
          <div className="rounded-2xl bg-bg border border-stroke p-5 space-y-3">
            {createResult.blueprint.image_url && (
              <div className="h-36 rounded-xl overflow-hidden border border-stroke">
                <img
                  src={createResult.blueprint.image_url}
                  alt={createResult.blueprint.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-lg font-display italic text-text-primary">
                {createResult.blueprint.title}
              </h4>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#89AACC]/50 text-[#89AACC]">
                {createResult.engine}
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              {createResult.blueprint.summary}
            </p>
            <ul className="space-y-1 text-xs text-text-primary/85">
              {createResult.blueprint.architecture_highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-[#89AACC]">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {createResult.blueprint.tech_stack.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full bg-surface border border-stroke text-[11px] text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. AI Recruiter & Project Assistant */}
      <div className="rounded-3xl bg-surface border border-stroke p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <Bot size={17} className="text-[#89AACC]" />
          <h3 className="text-xl font-display italic text-text-primary">
            AI Recruiter &amp; Project Assistant
          </h3>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">
            Ask a Question or Paste a Job Description
          </span>
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Looking for Python Django + JWT + React experience..."
            className="w-full rounded-2xl bg-bg border border-stroke px-4 py-3 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((qq) => (
            <button
              key={qq}
              type="button"
              onClick={() => setQuestion(qq)}
              className="text-[11px] px-3 py-1.5 rounded-full bg-bg border border-stroke text-muted hover:text-text-primary transition-colors cursor-pointer text-left"
            >
              {qq}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={asking}
          onClick={handleAsk}
          className="rounded-full bg-text-primary text-bg px-6 py-2.5 text-xs uppercase tracking-wider font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
        >
          {asking ? 'Analyzing...' : 'Ask AI Assistant'}
        </button>

        {askError && (
          <p className="text-xs text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl px-3 py-2">
            {askError}
          </p>
        )}

        {assistantResult && (
          <div className="rounded-2xl bg-bg border border-stroke p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider text-muted">
                Analysis
              </span>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#89AACC]/50 text-[#89AACC]">
                {assistantResult.engine}
              </span>
            </div>
            <p className="text-sm text-text-primary/90 leading-relaxed">
              {assistantResult.answer}
            </p>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-muted">
                Matched Projects
              </p>
              {assistantResult.matched_projects.map((mp) => (
                <div
                  key={mp.slug}
                  className="flex items-center justify-between gap-3 py-2 border-b border-stroke/60 text-xs"
                >
                  <span className="text-text-primary font-medium">{mp.title}</span>
                  <span className="text-[#89AACC] tabular-nums">
                    {mp.match_score}% match
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPrompt(assistantResult.suggested_ai_project_prompt)}
              className="rounded-full border border-stroke bg-surface px-4 py-2 text-xs text-text-primary hover:border-[#89AACC] cursor-pointer"
            >
              Use Suggested Prompt in Creator ↑
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
