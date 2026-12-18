import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import App from '../App';
import { LoadingScreen } from '../components/LoadingScreen';
import { FALLBACK_PORTFOLIO } from '../data/fallbackPortfolio';
import {
  countRoleExperienceMonths,
  countTotalExperienceMonths,
} from '../utils/experienceCounter';

vi.mock('hls.js', () => {
  return {
    default: class MockHls {
      static isSupported() {
        return false;
      }
      loadSource() {}
      attachMedia() {}
      destroy() {}
    },
  };
});

describe('Praful Sonwane React + Vite + GSAP + Framer Motion Portfolio', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url, init) => {
        if (url.includes('/api/portfolio/')) {
          return { ok: true, json: async () => FALLBACK_PORTFOLIO };
        }
        if (url.includes('/api/projects/ai-create/')) {
          const body = JSON.parse(String(init?.body || '{}'));
          const blueprint = {
            title: 'AI Smart Leave Portal',
            slug: 'ai-smart-leave-portal',
            summary: 'AI synthesized HRMS leave & analytics system.',
            tech_stack: ['Django', 'React.js', 'JWT Auth'],
            architecture_highlights: ['Adapted from Employee Leave Management System'],
            source_projects: [
              {
                slug: 'employee-leave-management-system',
                title: 'Employee Leave Management System',
              },
            ],
            is_ai_generated: true,
          };
          return {
            ok: true,
            text: async () =>
              JSON.stringify({
                engine: 'local-nlp-synthesis',
                saved: Boolean(body.save),
                blueprint,
                project: body.save ? { id: 99, ...blueprint } : undefined,
              }),
          };
        }
        if (url.includes('/api/projects/ai-assistant/')) {
          return {
            ok: true,
            text: async () =>
              JSON.stringify({
                engine: 'local-nlp-assistant',
                answer: 'Praful Sonwane built JWT & RBAC APIs using Django.',
                matched_projects: [
                  {
                    slug: 'employee-leave-management-system',
                    title: 'Employee Leave Management System',
                    tech_stack: ['React.js', 'Django', 'JWT'],
                    match_score: 95,
                  },
                ],
                suggested_ai_project_prompt: 'Build an HRMS portal using Django & React',
              }),
          };
        }
        if (url.includes('/api/creators/reels/') && init?.method === 'POST') {
          const body = JSON.parse(String(init?.body || '{}'));
          return {
            ok: true,
            text: async () =>
              JSON.stringify({
                id: 501,
                channel_handle: body.channel_handle || 'tech_with_praful',
                title: body.title || 'Django Reel',
                reel_url: body.reel_url,
                topic: body.topic || 'Backend',
                summary: body.summary || 'Reel summary',
                tags: body.tags || ['Django'],
                featured: true,
                display_order: 0,
              }),
          };
        }
        if (url.includes('/api/contact/')) {
          return {
            ok: true,
            text: async () =>
              JSON.stringify({
                status: 'received',
                message: 'Thanks for reaching out.',
                inquiry: { id: 1, created_at: '2026-12-18T05:00:00Z' },
              }),
          };
        }
        return { ok: true, json: async () => [] };
      })
    );
  });

  it('renders LoadingScreen with Portfolio label, rotating words, and tabular counter', () => {
    const onComplete = vi.fn();
    render(<LoadingScreen onComplete={onComplete} />);
    expect(screen.getByText('Portfolio')).toBeInTheDocument();
    expect(screen.getByText('Design')).toBeInTheDocument();
    expect(screen.getByText('000')).toBeInTheDocument();
  });

  it('renders all 7 dark portfolio sections with Praful Sonwane resume content', async () => {
    window.history.pushState({}, '', '/');
    render(<App skipLoading />);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Praful Sonwane' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText("COLLECTION '26")).toBeInTheDocument();
    expect(screen.getByText(/lives in Pithampur, M\.P\., India/i)).toBeInTheDocument();
    expect(screen.getByText('See Works')).toBeInTheDocument();
    expect(screen.getByText('Reach out...')).toBeInTheDocument();
    expect(screen.getAllByText('Employee Leave Management System').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Cake E-Commerce Platform').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Virtual Classroom Application').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Beauty Parlour E-Commerce Site').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Prime Staffing Services').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('primestaffingservice.com')).toBeInTheDocument();
    expect(screen.getByText(/Creator & Reels/i)).toBeInTheDocument();
    expect(screen.getAllByText(/@tech_with_praful/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/@otc_yuvraj_sonwane/).length).toBeGreaterThanOrEqual(1);
    expect(document.querySelectorAll('img[src="/praful-profile.jpg"]').length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByRole('link', { name: '3D' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Creator' })).toBeInTheDocument();

    fireEvent.click(screen.getAllByText('Prime Staffing Services')[0]);
    expect(await screen.findByText('Visit Site')).toBeInTheDocument();
    expect(screen.queryByText(/AI Create From This Project/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Close project dialog'));
    expect(screen.getAllByText(/Zsyio Technology/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Oct 2025 – Present/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Experience' })).toBeInTheDocument();
    expect(screen.getAllByText(/8\.07/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Available for projects')).toBeInTheDocument();
  });

  it('navigates to /work, runs AI Project Creator & Assistant, and navigates to /resume', async () => {
    window.history.pushState({}, '', '/');
    render(<App skipLoading />);

    fireEvent.click(screen.getByRole('link', { name: 'Creator' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Instagram Creator Hub/i })
    ).toBeInTheDocument();
    expect(
      document.querySelector('a[href="https://www.instagram.com/tech_with_praful/"]')
    ).not.toBeNull();
    expect(
      document.querySelector('a[href="https://www.instagram.com/otc_yuvraj_sonwane/"]')
    ).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Add Reel URL/i }));
    fireEvent.change(
      screen.getByPlaceholderText(/Django API Deployment Guide/i),
      { target: { value: 'Django Render Launch Reel' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/https:\/\/www\.instagram\.com\/reel/i),
      { target: { value: 'https://www.instagram.com/reel/C9DEMO123/' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Short overview of what viewers/i),
      { target: { value: 'Full walkthrough of backend deployment on Render.' } }
    );
    fireEvent.click(screen.getByRole('button', { name: /Save Reel URL/i }));
    expect(await screen.findByText('Django Render Launch Reel')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Case Studies/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText('Prime Staffing Services').length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('link', { name: 'Experience' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Experience &/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Technical playground/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Evostra Venture/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Zsyio Technology/).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(await screen.findByText('AI Project Creator (Use My Projects)')).toBeInTheDocument();
    const primeRepoLink = document.querySelector('a[href="https://github.com/Praful8763s/Prime_STAFFING_Services.git"]');
    const beautyRepoLink = document.querySelector('a[href="https://github.com/Praful8763s/Beauty-Palor-Sites.git"]');
    const primeSiteLink = document.querySelector('a[href="https://primestaffingservice.com"]');
    expect(primeRepoLink).not.toBeNull();
    expect(beautyRepoLink).not.toBeNull();
    expect(primeSiteLink).not.toBeNull();

    fireEvent.change(
      screen.getByPlaceholderText(/Describe what you want AI to build/i),
      { target: { value: 'Build an AI attendance portal' } }
    );
    fireEvent.click(screen.getByRole('button', { name: /Create & Save to Portfolio/i }));

    const matches = await screen.findAllByText('AI Smart Leave Portal');
    expect(matches.length).toBeGreaterThanOrEqual(1);

    fireEvent.change(
      screen.getByPlaceholderText(/Looking for Python Django/i),
      { target: { value: 'Who built Django JWT APIs?' } }
    );
    fireEvent.click(screen.getByRole('button', { name: /Ask AI Assistant/i }));
    expect(await screen.findByText(/95% match/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Resume' }));
    expect(await screen.findByText('Professional Experience')).toBeInTheDocument();
    expect(screen.getByText(/Shivajirao Kadam Institute/i)).toBeInTheDocument();
  });

  it('opens Say hi contact dialog and submits inquiry to Django API', async () => {
    window.history.pushState({}, '', '/');
    render(<App skipLoading />);

    fireEvent.click(screen.getByRole('button', { name: /Say hi/i }));
    expect(await screen.findByText('Schedule a conversation')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Your name'), {
      target: { value: 'Hiring Lead' },
    });
    fireEvent.change(screen.getByPlaceholderText('you@company.com'), {
      target: { value: 'lead@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Tell Praful about your project/i), {
      target: { value: 'Interested in hiring you for Django + React.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    expect(await screen.findByText('Thanks for reaching out.')).toBeInTheDocument();
  });

  it('continuously increments Zsyio Technology and total experience every month when opened', () => {
    const founderRole = FALLBACK_PORTFOLIO.experiences[0];
    expect(founderRole.company).toBe('Zsyio Technology');
    expect(founderRole.is_current).toBe(true);

    const dec2026 = countRoleExperienceMonths(founderRole, new Date(2026, 11, 18));
    const jan2027 = countRoleExperienceMonths(founderRole, new Date(2027, 0, 2));
    const feb2027 = countRoleExperienceMonths(founderRole, new Date(2027, 1, 10));

    expect(dec2026.months).toBe(15);
    expect(dec2026.label).toBe('1 yr 3 mos');
    expect(jan2027.months).toBe(16);
    expect(jan2027.label).toBe('1 yr 4 mos');
    expect(feb2027.months).toBe(17);
    expect(feb2027.label).toBe('1 yr 5 mos');

    const totalDec = countTotalExperienceMonths(
      FALLBACK_PORTFOLIO.experiences,
      new Date(2026, 11, 18)
    );
    const totalJan = countTotalExperienceMonths(
      FALLBACK_PORTFOLIO.experiences,
      new Date(2027, 0, 2)
    );
    expect(totalJan.totalMonths).toBe(totalDec.totalMonths + 1);
  });
});
