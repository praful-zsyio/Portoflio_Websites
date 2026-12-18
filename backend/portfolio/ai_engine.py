"""AI project synthesis and portfolio Q&A engine backed by Django database records.

Uses an optional Gemini or OpenAI API key if configured in the environment, and
always falls back cleanly to a deterministic local Python NLP matching and
architecture-synthesis engine grounded in Praful Sonwane's resume data.
"""

from __future__ import annotations

import json
import math
import os
import re
import urllib.error
import urllib.request
from collections import Counter
from dataclasses import dataclass
from typing import Any

from django.utils.text import slugify

from .models import Education, Experience, Profile, Project, SkillCategory

STOP_WORDS = frozenset({
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'build', 'by', 'create', 'for',
    'from', 'how', 'i', 'in', 'into', 'is', 'it', 'me', 'my', 'of', 'on', 'or',
    'project', 'show', 'tell', 'that', 'the', 'this', 'to', 'use', 'using', 'what',
    'with', 'you', 'your',
})

TOKEN_ALIASES = {
    'reactjs': 'react',
    'react.js': 'react',
    'nextjs': 'next',
    'drf': 'django',
    'rest': 'api',
    'restful': 'api',
    'apis': 'api',
    'ecommerce': 'commerce',
    'e-commerce': 'commerce',
    'auth': 'jwt',
    'authentication': 'jwt',
    'authorization': 'rbac',
    'role': 'rbac',
    'roles': 'rbac',
    'hr': 'hrms',
    'leave': 'hrms',
    'lms': 'classroom',
    'learning': 'classroom',
    'teaching': 'classroom',
    'salon': 'beauty',
    'booking': 'appointment',
    'ml': 'machine',
    'ai': 'nlp',
    'postgres': 'postgresql',
    'html5': 'html',
    'css3': 'css',
}


def tokenize(text: str) -> list[str]:
    """Extract normalized technical and domain tokens from free text."""
    raw = re.findall(r'[a-z0-9][a-z0-9.+#-]*', text.lower())
    tokens: list[str] = []
    for word in raw:
        cleaned = word.strip('.-')
        if not cleaned or cleaned in STOP_WORDS:
            continue
        mapped = TOKEN_ALIASES.get(cleaned, cleaned)
        tokens.append(mapped)
        if '.' in cleaned:
            tokens.append(cleaned.split('.')[0])
    return tokens


def _cosine_score(query_tokens: list[str], doc_tokens: list[str], idf: dict[str, float]) -> tuple[float, list[str]]:
    if not query_tokens or not doc_tokens:
        return 0.0, []
    q_counts = Counter(query_tokens)
    d_counts = Counter(doc_tokens)
    common = sorted(set(q_counts) & set(d_counts))
    if not common:
        return 0.0, []

    dot = sum(q_counts[t] * d_counts[t] * (idf.get(t, 1.0) ** 2) for t in common)
    q_norm = math.sqrt(sum((c * idf.get(t, 1.0)) ** 2 for t, c in q_counts.items()))
    d_norm = math.sqrt(sum((c * idf.get(t, 1.0)) ** 2 for t, c in d_counts.items()))
    if q_norm == 0 or d_norm == 0:
        return 0.0, []
    return dot / (q_norm * d_norm), common


@dataclass
class PortfolioContext:
    profile: Profile | None
    projects: list[Project]
    experiences: list[Experience]
    skills: list[SkillCategory]
    education: list[Education]


def load_context() -> PortfolioContext:
    return PortfolioContext(
        profile=Profile.objects.filter(slug='primary').first(),
        projects=list(Project.objects.all()),
        experiences=list(Experience.objects.all()),
        skills=list(SkillCategory.objects.all()),
        education=list(Education.objects.all()),
    )


def _rank_records(query: str, ctx: PortfolioContext) -> dict[str, Any]:
    q_tokens = tokenize(query)
    docs: list[tuple[str, Any, list[str]]] = []

    for proj in ctx.projects:
        doc_text = ' '.join([
            proj.title,
            proj.summary,
            ' '.join(proj.tech_stack or []),
            ' '.join(proj.architecture_highlights or []),
        ])
        docs.append(('project', proj, tokenize(doc_text)))

    for exp in ctx.experiences:
        doc_text = ' '.join([
            exp.role,
            exp.company,
            exp.category,
            ' '.join(exp.highlights or []),
            ' '.join(exp.tech_tags or []),
        ])
        docs.append(('experience', exp, tokenize(doc_text)))

    for cat in ctx.skills:
        doc_text = f"{cat.name} {' '.join(cat.items or [])}"
        docs.append(('skill', cat, tokenize(doc_text)))

    df: Counter[str] = Counter()
    for _, _, tokens in docs:
        df.update(set(tokens))
    total_docs = max(len(docs), 1)
    idf = {tok: 1.0 + math.log((1 + total_docs) / (1 + freq)) for tok, freq in df.items()}

    scored_projects = []
    scored_experiences = []
    scored_skills = []

    for kind, obj, doc_tokens in docs:
        score, matched = _cosine_score(q_tokens, doc_tokens, idf)
        pct = min(99, round(score * 145)) if score > 0 else 0
        if kind == 'project':
            scored_projects.append((score, pct, matched, obj))
        elif kind == 'experience':
            scored_experiences.append((score, pct, matched, obj))
        else:
            scored_skills.append((score, pct, matched, obj))

    scored_projects.sort(key=lambda item: (-item[0], item[3].display_order))
    scored_experiences.sort(key=lambda item: (-item[0], item[3].display_order))
    scored_skills.sort(key=lambda item: (-item[0], item[3].display_order))

    return {
        'projects': scored_projects,
        'experiences': scored_experiences,
        'skills': scored_skills,
    }


def _call_external_llm(system_prompt: str, user_prompt: str) -> tuple[str | None, dict[str, Any] | None]:
    """Call Gemini or OpenAI REST API if keys are configured; return (engine, json_dict)."""
    gemini_key = os.environ.get('GEMINI_API_KEY', '').strip()
    if gemini_key:
        url = (
            'https://generativelanguage.googleapis.com/v1beta/models/'
            f'gemini-2.0-flash:generateContent?key={gemini_key}'
        )
        payload = {
            'contents': [{'parts': [{'text': f'{system_prompt}\n\n{user_prompt}'}]}],
            'generationConfig': {'responseMimeType': 'application/json', 'temperature': 0.5},
        }
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode('utf-8'),
            headers={'Content-Type': 'application/json'},
        )
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                body = json.loads(resp.read().decode('utf-8'))
                raw_text = body['candidates'][0]['content']['parts'][0]['text']
                return 'gemini-2.0-flash', json.loads(raw_text)
        except (urllib.error.URLError, KeyError, IndexError, json.JSONDecodeError, TimeoutError):
            pass

    openai_key = os.environ.get('OPENAI_API_KEY', '').strip()
    if openai_key:
        payload = {
            'model': os.environ.get('OPENAI_MODEL', 'gpt-4o-mini'),
            'response_format': {'type': 'json_object'},
            'messages': [
                {'role': 'system', 'content': system_prompt},
                {'role': 'user', 'content': user_prompt},
            ],
            'temperature': 0.5,
        }
        req = urllib.request.Request(
            'https://api.openai.com/v1/chat/completions',
            data=json.dumps(payload).encode('utf-8'),
            headers={
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {openai_key}',
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                body = json.loads(resp.read().decode('utf-8'))
                raw_text = body['choices'][0]['message']['content']
                return 'openai', json.loads(raw_text)
        except (urllib.error.URLError, KeyError, IndexError, json.JSONDecodeError, TimeoutError):
            pass

    return None, None


def _unique_slug(title: str) -> str:
    base = slugify(title)[:140] or 'ai-project'
    candidate = base
    idx = 2
    while Project.objects.filter(slug=candidate).exists():
        candidate = f'{base}-{idx}'
        idx += 1
    return candidate


def _local_generate_project(
    prompt: str,
    sources: list[Project],
    preferred_stack: list[str],
    ctx: PortfolioContext,
) -> dict[str, Any]:
    clean_prompt = re.sub(r'\s+', ' ', prompt).strip()
    words = [w for w in re.findall(r'[A-Za-z0-9]+', clean_prompt) if w.lower() not in STOP_WORDS]
    title_words = [w.capitalize() for w in words[:4]] or ['Full', 'Stack', 'Platform']
    title = ' '.join(title_words)
    if len(title_words) <= 2 and 'platform' not in title.lower() and 'system' not in title.lower():
        title = f'{title} Platform'

    allowed_skills = [item for cat in ctx.skills for item in (cat.items or [])]
    stack: list[str] = []
    for item in preferred_stack:
        if item and item not in stack:
            stack.append(item)
    for src in sources:
        for item in src.tech_stack or []:
            if item not in stack and len(stack) < 6:
                stack.append(item)
    for fallback in ('Django', 'React.js', 'REST APIs', 'PostgreSQL', 'JWT Auth'):
        if fallback in allowed_skills and fallback not in stack and len(stack) < 5:
            stack.append(fallback)

    source_titles = [src.title for src in sources]
    basis_clause = (
        f"synthesizing patterns from {' and '.join(source_titles)}"
        if source_titles
        else "built on Praful Sonwane's Django & React architecture"
    )
    summary = (
        f"{title} tailored for \"{clean_prompt}\" — {basis_clause} "
        f"using {', '.join(stack[:4])}."
    )

    highlights: list[str] = []
    for src in sources[:2]:
        src_highlights = src.architecture_highlights or []
        if src_highlights:
            highlights.append(f"Adapted from {src.title}: {src_highlights[0]}")
    if any('jwt' in s.lower() or 'rbac' in s.lower() for s in stack):
        highlights.append(
            'Stateless JWT authentication and role-based access control across REST API endpoints'
        )
    if any('ml' in s.lower() or 'nlp' in s.lower() or 'scikit' in s.lower() for s in stack) or any(
        tok in {'ml', 'nlp', 'analytics', 'predict', 'recommend'} for tok in tokenize(clean_prompt)
    ):
        highlights.append(
            'Python data-science & Scikit-learn/NLP scoring pipeline integrated into Django REST services'
        )
    if len(highlights) < 3:
        highlights.append(
            'Modular React.js UI with responsive layout, form validation, and CI/CD test coverage'
        )

    return {
        'title': title,
        'summary': summary,
        'tech_stack': stack[:6],
        'architecture_highlights': highlights[:4],
    }


def generate_ai_project(
    prompt: str,
    base_projects: list[str] | None = None,
    preferred_stack: list[str] | None = None,
    save: bool = False,
) -> dict[str, Any]:
    """Generate a new project blueprint grounded in Praful's existing projects and skills."""
    ctx = load_context()
    base_projects = base_projects or []
    preferred_stack = preferred_stack or []

    # Resolve explicit base projects by slug or title; otherwise rank top 2 by NLP similarity
    explicit = [
        p for p in ctx.projects
        if p.slug in base_projects or p.title.lower() in {b.lower() for b in base_projects}
    ]
    if explicit:
        sources = explicit[:3]
    else:
        ranked = _rank_records(f"{prompt} {' '.join(preferred_stack)}", ctx)
        sources = [item[3] for item in ranked['projects'][:2]]
        if not sources:
            sources = ctx.projects[:2]

    source_refs = [{'slug': s.slug, 'title': s.title} for s in sources]

    system_prompt = (
        "You are an expert software architect designing a portfolio project for Praful Sonwane "
        "(Python, Django, DRF, FastAPI, React.js, Tailwind CSS, MySQL, MongoDB, PostgreSQL, ML/NLP). "
        "Return strict JSON with keys: title (string), summary (string), tech_stack (list of 4-6 strings), "
        "architecture_highlights (list of 3 concise technical strings)."
    )
    user_prompt = json.dumps({
        'user_goal': prompt,
        'preferred_stack': preferred_stack,
        'inspire_from_existing_projects': [
            {
                'title': s.title,
                'summary': s.summary,
                'tech_stack': s.tech_stack,
                'architecture_highlights': s.architecture_highlights,
            }
            for s in sources
        ],
    })

    engine, llm_data = _call_external_llm(system_prompt, user_prompt)
    if llm_data and isinstance(llm_data.get('title'), str) and isinstance(llm_data.get('summary'), str):
        blueprint = {
            'title': llm_data['title'][:150],
            'summary': llm_data['summary'],
            'tech_stack': list(llm_data.get('tech_stack') or preferred_stack or ['Django', 'React.js'])[:6],
            'architecture_highlights': list(llm_data.get('architecture_highlights') or [])[:4],
        }
    else:
        engine = 'local-nlp-synthesis'
        blueprint = _local_generate_project(prompt, sources, preferred_stack, ctx)

    slug = _unique_slug(blueprint['title'])
    inherited_image = next(
        (s.image_url for s in sources if s.image_url),
        '/projects/employee-leave-management-system.jpg',
    )
    saved_project = None
    if save:
        max_order = max((p.display_order for p in ctx.projects), default=0)
        saved_project = Project.objects.create(
            title=blueprint['title'],
            slug=slug,
            summary=blueprint['summary'],
            tech_stack=blueprint['tech_stack'],
            architecture_highlights=blueprint['architecture_highlights'],
            github_url=ctx.profile.github_url if ctx.profile else '',
            image_url=inherited_image,
            featured=True,
            is_ai_generated=True,
            ai_prompt=prompt.strip(),
            source_projects=source_refs,
            display_order=max_order + 1,
        )

    return {
        'engine': engine,
        'saved': save,
        'blueprint': {
            **blueprint,
            'slug': slug,
            'image_url': inherited_image,
            'ai_prompt': prompt.strip(),
            'source_projects': source_refs,
            'is_ai_generated': True,
        },
        'project': saved_project,
    }


def ask_ai_assistant(question: str) -> dict[str, Any]:
    """Answer questions or analyze job descriptions against Praful's real resume records."""
    ctx = load_context()
    ranked = _rank_records(question, ctx)

    matched_projects = []
    for _score, pct, matched, proj in ranked['projects']:
        if pct > 0 or len(matched_projects) < 2:
            matched_projects.append({
                'slug': proj.slug,
                'title': proj.title,
                'summary': proj.summary,
                'tech_stack': proj.tech_stack,
                'github_url': proj.github_url,
                'match_score': pct if pct > 0 else 25,
                'matched_terms': matched,
            })

    matched_experiences = []
    for _score, pct, matched, exp in ranked['experiences']:
        if pct > 0 or len(matched_experiences) < 2:
            matched_experiences.append({
                'id': exp.id,
                'role': exp.role,
                'company': exp.company,
                'period': exp.period,
                'category': exp.category,
                'match_score': pct if pct > 0 else 25,
                'matched_terms': matched,
            })

    matched_skills = []
    for _score, pct, matched, cat in ranked['skills']:
        if pct > 0:
            matched_skills.append({
                'name': cat.name,
                'items': cat.items,
                'matched_terms': matched,
            })
    if not matched_skills:
        matched_skills = [{'name': c.name, 'items': c.items, 'matched_terms': []} for c in ctx.skills[:3]]

    top_proj_titles = [p['title'] for p in matched_projects[:2]]
    top_exp = matched_experiences[0] if matched_experiences else None

    system_prompt = (
        "You are Praful Sonwane's portfolio assistant. Answer strictly using the provided resume facts "
        "(do not invent metrics or employers). Return JSON with key: answer (concise 2-4 sentence summary)."
    )
    user_prompt = json.dumps({
        'question': question,
        'profile': {
            'name': f"{ctx.profile.first_name} {ctx.profile.last_name}" if ctx.profile else 'Praful Sonwane',
            'title': ctx.profile.title if ctx.profile else 'Full Stack Developer',
            'education': [f'{e.degree} ({e.score_label})' for e in ctx.education],
        },
        'top_projects': matched_projects[:3],
        'top_experiences': matched_experiences[:3],
        'matched_skills': matched_skills[:4],
    })

    engine, llm_data = _call_external_llm(system_prompt, user_prompt)
    if llm_data and isinstance(llm_data.get('answer'), str):
        answer = llm_data['answer']
    else:
        engine = 'local-nlp-assistant'
        exp_phrase = (
            f"backed by his {top_exp['role']} internship at {top_exp['company']} ({top_exp['period']})"
            if top_exp
            else 'backed by 4 full-stack and data science internships'
        )
        edu_phrase = (
            f"{ctx.education[0].degree} ({ctx.education[0].score_label})"
            if ctx.education
            else 'B.Tech Computer Science (8.07 GPA)'
        )
        answer = (
            f"Praful Sonwane aligns closely with this focus via {' and '.join(top_proj_titles)}, "
            f"{exp_phrase}, and a {edu_phrase}. "
            f"Core matching areas include {', '.join(s['name'] for s in matched_skills[:3])}."
        )

    suggested_prompt = (
        f"Build a scalable solution inspired by {' & '.join(top_proj_titles)} addressing: {question[:140]}"
    )

    return {
        'engine': engine,
        'answer': answer,
        'matched_projects': matched_projects[:4],
        'matched_experiences': matched_experiences[:4],
        'matched_skills': matched_skills[:5],
        'suggested_ai_project_prompt': suggested_prompt,
    }
