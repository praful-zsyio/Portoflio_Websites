"""Seed Praful Sonwane's resume details into the Django database."""

from datetime import date

from django.core.management.base import BaseCommand
from django.db import transaction

from portfolio.models import (
    CreatorChannel,
    Education,
    Experience,
    Profile,
    Project,
    SkillCategory,
)


class Command(BaseCommand):
    """Idempotent seed command populated from Praful Sonwane's resume PDF."""

    help = "Seed Praful Sonwane's portfolio profile, experience, projects, skills, and education."

    @transaction.atomic
    def handle(self, *args, **options) -> None:
        Profile.objects.update_or_create(
            slug='primary',
            defaults={
                'first_name': 'PRAFUL',
                'last_name': 'SONWANE',
                'role_line_one': 'FULL STACK',
                'role_line_two': 'ENGINEERING',
                'title': 'Full Stack Developer',
                'brand_blurb': (
                    'Full Stack Developer from\n'
                    'Pithampur, India - crafting\n'
                    'scalable Django & React\n'
                    'web applications.'
                ),
                'what_i_do': (
                    'I build production-grade full stack apps with '
                    'Python, Django & React.js'
                ),
                'services': [
                    'React.js & Tailwind UI',
                    'Python, Django & FastAPI',
                    'RESTful APIs & DRF',
                    'JWT Auth & RBAC Security',
                    'MySQL, MongoDB & PostgreSQL',
                    'Data Science, ML & CI/CD',
                ],
                'objective': (
                    'Passionate and detail-oriented Full Stack Developer seeking a '
                    'challenging role to leverage hands-on expertise in building '
                    'scalable, production-grade web applications using Python '
                    '(Django, Flask, FastAPI) and React.js. Committed to writing '
                    'clean, maintainable code and delivering high-performing '
                    'solutions through RESTful API development, JWT authentication, '
                    'and CI/CD best practices. Eager to contribute to dynamic '
                    'engineering teams and grow as a developer in an Agile environment.'
                ),
                'phone': '+91 93024 33799',
                'email': 'prafulsonwane13@gmail.com',
                'location': 'Pithampur, M.P., India',
                'linkedin_url': 'https://linkedin.com/in/praful-sonwane-2a1a2a222',
                'github_url': 'https://github.com/Praful8763s',
                'avatar_url': '/praful-profile.jpg',
                'availability_text': 'Open to freelance, contract or full-time.',
                'languages': [
                    {'name': 'Hindi', 'level': 'Native'},
                    {'name': 'English', 'level': 'Professional'},
                ],
                'strengths': [
                    'Strong problem-solving & engineering mindset',
                    'Clean code & test-driven development',
                    'Cross-functional team collaboration',
                    'RESTful API design & security',
                    'Scalable full-stack architecture',
                    'Quick learner in fast-paced environments',
                    'Agile/Scrum & CI/CD practices',
                    'Machine learning & data analysis',
                    'Attention to detail & code quality',
                ],
            },
        )

        experiences_data = [
            {
                'display_order': 1,
                'role': 'Founder',
                'company': 'Zsyio Technology',
                'period': 'Oct 2025 – Present',
                'category': 'Founder',
                'start_date': date(2025, 10, 1),
                'end_date': None,
                'is_current': True,
                'highlights': [
                    'Founded Zsyio Technology in October 2025, leading full-stack product architecture across Python Django, FastAPI, and React.js.',
                    'Engineered and deployed production client platforms including Prime Staffing Services (primestaffingservice.com), RESTful APIs, and AI-assisted web systems.',
                    'Overseeing client delivery, relational/NoSQL database modeling (MySQL, MongoDB, PostgreSQL), CI/CD pipelines, and UX execution.',
                ],
                'tech_tags': ['Founder', 'Python Django', 'React.js', 'REST APIs', 'AI Systems'],
            },
            {
                'display_order': 2,
                'role': 'Data Scientist Intern',
                'company': 'Evostra Venture',
                'period': 'Feb 2026 – Mar 2026',
                'category': 'Data Science',
                'start_date': date(2026, 2, 1),
                'end_date': date(2026, 3, 31),
                'is_current': False,
                'highlights': [
                    'Developed custom data-driven software solutions using modern frameworks and agile methodologies tailored to specific business needs.',
                    'Applied SAP ABAP development concepts for HANA environments; collaborated with cross-functional teams to translate requirements into technical specifications.',
                    'Contributed to continuous process improvement through problem-solving discussions, debugging, and team knowledge-sharing.',
                ],
                'tech_tags': ['Python', 'Data Science', 'SAP ABAP for HANA', 'Agile'],
            },
            {
                'display_order': 3,
                'role': 'ReactJS Developer Intern',
                'company': 'Young Decade IT Solutions',
                'period': 'Mar 2025 – Oct 2025',
                'category': 'Frontend',
                'start_date': date(2025, 3, 1),
                'end_date': date(2025, 10, 31),
                'is_current': False,
                'highlights': [
                    'Built modular, responsive UI components using React.js, HTML5 & CSS3 following reusable component architecture.',
                    'Integrated RESTful APIs and optimized rendering using React Hooks and Context API.',
                    'Gathered technical requirements from stakeholders; analyzed user feedback to improve application usability.',
                    'Participated in Agile/Scrum sprints and managed source code via Git/GitHub with branching strategies and code reviews.',
                ],
                'tech_tags': ['React.js', 'React Hooks', 'Context API', 'REST APIs', 'Git'],
            },
            {
                'display_order': 4,
                'role': 'Python Django Developer Intern',
                'company': 'Signimus Tech',
                'period': 'Jan 2025 – Jun 2025',
                'category': 'Backend',
                'start_date': date(2025, 1, 1),
                'end_date': date(2025, 6, 30),
                'is_current': False,
                'highlights': [
                    'Designed and built backend RESTful APIs using Django and Django REST Framework (DRF).',
                    'Implemented JWT authentication, RBAC, and input validation; wrote unit & integration tests to improve system stability.',
                    'Analyzed API performance data and system logs to identify bottlenecks; documented business logic and workflows for stakeholders.',
                ],
                'tech_tags': ['Python', 'Django', 'DRF', 'JWT Auth', 'RBAC'],
            },
            {
                'display_order': 5,
                'role': 'Web Developer Intern',
                'company': 'CodeAlpha',
                'period': 'Apr 2023 – May 2023',
                'category': 'Web UI',
                'start_date': date(2023, 4, 1),
                'end_date': date(2023, 5, 31),
                'is_current': False,
                'highlights': [
                    'Built cross-browser compatible UIs using HTML5, CSS3, and JavaScript.',
                    'Conducted QA testing, documented defects, and supported CI/CD deployment workflows.',
                    'Gathered requirements from stakeholders and collaborated across teams to ensure alignment with deliverables.',
                ],
                'tech_tags': ['HTML5', 'CSS3', 'JavaScript', 'QA Testing', 'CI/CD'],
            },
        ]

        Experience.objects.all().delete()
        for item in experiences_data:
            Experience.objects.create(**item)

        projects_data = [
            {
                'display_order': 1,
                'slug': 'employee-leave-management-system',
                'title': 'Employee Leave Management System',
                'summary': (
                    'Full-stack HRMS with leave workflows, manager dashboards, '
                    'CRUD operations, RBAC, and JWT-authenticated REST APIs.'
                ),
                'tech_stack': ['React.js', 'Django', 'MongoDB', 'REST APIs', 'JWT'],
                'architecture_highlights': [
                    'Role-based access control separating employee requests and manager approvals',
                    'Stateless JWT authentication securing CRUD REST endpoints',
                    'Responsive React dashboard for real-time leave balances and history',
                ],
                'github_url': 'https://github.com/Praful8763s/Employee_Leave_Management_System.git',
                'live_url': '',
                'image_url': '/projects/employee-leave-management-system.jpg',
                'featured': True,
            },
            {
                'display_order': 2,
                'slug': 'cake-ecommerce-platform',
                'title': 'Cake E-Commerce Platform',
                'summary': (
                    'Full-stack e-commerce app with product catalog, cart, checkout, '
                    'payment gateway, and order management dashboard.'
                ),
                'tech_stack': ['Django', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
                'architecture_highlights': [
                    'Relational MySQL catalog and order schema powered by Django ORM',
                    'Interactive cart, checkout flow, and integrated payment gateway',
                    'Admin order management dashboard for inventory and fulfillment tracking',
                ],
                'github_url': 'https://github.com/Praful8763s/Cake_WebSite-.git',
                'live_url': '',
                'image_url': '/projects/cake-ecommerce-platform.jpg',
                'featured': True,
            },
            {
                'display_order': 3,
                'slug': 'virtual-classroom-application',
                'title': 'Virtual Classroom Application',
                'summary': (
                    'Online learning platform with live sessions, commenting system, '
                    'and RBAC for enrolled users.'
                ),
                'tech_stack': ['Django', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
                'architecture_highlights': [
                    'Live classroom session management with structured discussion threads',
                    'Enrollment-gated RBAC policies for instructors and students',
                    'Tailwind CSS responsive layout backed by RESTful Django endpoints',
                ],
                'github_url': 'https://github.com/Praful8763s/Virtual_classroom_app.git',
                'live_url': '',
                'image_url': '/projects/virtual-classroom-application.jpg',
                'featured': True,
            },
            {
                'display_order': 4,
                'slug': 'beauty-parlour-ecommerce-site',
                'title': 'Beauty Parlour E-Commerce Site',
                'summary': (
                    'Full-stack e-commerce platform for a beauty parlour with product '
                    'catalog, service booking, and responsive design.'
                ),
                'tech_stack': ['Django', 'HTML5/CSS3', 'JavaScript', 'MySQL'],
                'architecture_highlights': [
                    'Dual product catalog and salon appointment booking engine in Django',
                    'MySQL persistence for products, customer profiles, and bookings',
                    'Cross-browser responsive frontend built with semantic HTML5, CSS3, and JS',
                ],
                'github_url': 'https://github.com/Praful8763s/Beauty-Palor-Sites.git',
                'live_url': '',
                'image_url': '/projects/beauty-parlour-ecommerce-site.jpg',
                'featured': True,
            },
            {
                'display_order': 5,
                'slug': 'prime-staffing-services',
                'title': 'Prime Staffing Services',
                'summary': (
                    'Full-stack staffing and recruitment platform connecting employers '
                    'and candidates with live job listings, talent pipelines, and responsive '
                    'enterprise service workflows.'
                ),
                'tech_stack': ['React.js', 'Django', 'REST APIs', 'Tailwind CSS', 'MySQL'],
                'architecture_highlights': [
                    'Employer staffing portal and multi-industry recruitment service directory',
                    'Candidate application workflow with RESTful backend validation and MySQL storage',
                    'Live production deployment accessible at primestaffingservice.com',
                ],
                'github_url': 'https://github.com/Praful8763s/Prime_STAFFING_Services.git',
                'live_url': 'https://primestaffingservice.com',
                'image_url': '/projects/prime-staffing-services.jpg',
                'featured': True,
            },
        ]

        for proj in projects_data:
            Project.objects.update_or_create(slug=proj['slug'], defaults=proj)

        skills_data = [
            (1, 'Languages', ['Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SQL', 'R']),
            (2, 'Frontend', ['React.js', 'Tailwind CSS', 'React Hooks', 'Context API', 'Responsive Design']),
            (3, 'Backend', ['Django', 'Flask', 'FastAPI', 'DRF', 'RESTful APIs']),
            (4, 'Data Science', ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter', 'EDA']),
            (5, 'ML / AI', ['Regression', 'Classification', 'Clustering', 'NLP (NLTK, spaCy)', 'Supervised & Unsupervised Learning']),
            (6, 'Databases', ['MySQL', 'MongoDB', 'PostgreSQL', 'Django ORM']),
            (7, 'Tools', ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Power BI', 'Excel (Pivot, VLOOKUP)']),
            (8, 'Concepts', ['JWT Auth', 'RBAC', 'Agile/Scrum', 'CI/CD', 'MVC/MVT', 'TDD', 'SAP ABAP for HANA']),
        ]

        for order, name, items in skills_data:
            SkillCategory.objects.update_or_create(
                name=name,
                defaults={'items': items, 'display_order': order},
            )

        education_data = [
            {
                'display_order': 1,
                'degree': 'B.Tech – Computer Science',
                'institution': 'Shivajirao Kadam Institute of Technology & Management, Indore',
                'graduation_date': 'Jun 2024',
                'score_label': 'GPA: 8.07 / 10.0',
            },
            {
                'display_order': 2,
                'degree': 'Higher Secondary (PCM)',
                'institution': 'Pithampur Public H.S School',
                'graduation_date': 'Jun 2020',
                'score_label': 'Score: 67.8%',
            },
        ]

        Education.objects.all().delete()
        for edu in education_data:
            Education.objects.create(**edu)

        creator_channels_data = [
            {
                'display_order': 1,
                'handle': 'tech_with_praful',
                'display_name': 'Tech With Praful',
                'platform': 'Instagram',
                'profile_url': 'https://www.instagram.com/tech_with_praful/',
                'reels_tab_url': 'https://www.instagram.com/tech_with_praful/reels/',
                'category': 'Tech & Full-Stack Engineering',
                'bio_summary': (
                    'Engineering creator page sharing Python, Django REST API workflows, '
                    'React.js frontends, cloud deployments (Render/Vercel), and Zsyio Technology builds.'
                ),
                'content_pillars': [
                    'Python & Django Architecture',
                    'React.js & Tailwind UI',
                    'Render / Vercel Deployment',
                    'AI Tools & Dev Workflows',
                ],
                'avatar_url': '/praful-profile.jpg',
                'featured': True,
            },
            {
                'display_order': 2,
                'handle': 'otc_yuvraj_sonwane',
                'display_name': 'Yuvraj Sonwane (@otc_yuvraj_sonwane)',
                'platform': 'Instagram',
                'profile_url': 'https://www.instagram.com/otc_yuvraj_sonwane/',
                'reels_tab_url': 'https://www.instagram.com/otc_yuvraj_sonwane/reels/',
                'category': 'Creator & Lifestyle Identity',
                'bio_summary': (
                    'Personal creator profile featuring short-form reels, founder studio moments, '
                    'creative visual stories, and community collaborations.'
                ),
                'content_pillars': [
                    'Short-Form Creator Reels',
                    'Founder Journey & Studio',
                    'Visual Storytelling',
                    'Community Highlights',
                ],
                'avatar_url': '/praful-profile.jpg',
                'featured': True,
            },
        ]

        for channel in creator_channels_data:
            CreatorChannel.objects.update_or_create(
                handle=channel['handle'],
                defaults=channel,
            )

        self.stdout.write(
            self.style.SUCCESS(
                f'Seeded Praful Sonwane portfolio: 1 profile, {len(experiences_data)} experiences, '
                f'{len(projects_data)} projects, {len(skills_data)} skill categories, '
                f'{len(creator_channels_data)} creator channels, and {len(education_data)} education entries.'
            )
        )
