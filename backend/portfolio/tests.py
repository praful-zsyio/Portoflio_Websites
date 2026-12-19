"""API and seeding tests for Praful Sonwane's portfolio backend."""

from datetime import date

import pytest
from django.core.management import call_command
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from portfolio.experience_counter import count_role_months, count_total_experience_months
from portfolio.models import ContactInquiry, Experience, Project


@pytest.fixture
def api_client() -> APIClient:
    return APIClient()


@pytest.fixture
def seeded_db(db) -> None:
    call_command('seed_portfolio')


@pytest.mark.django_db
class TestPortfolioAPI:
    def test_health_endpoint(self, api_client: APIClient) -> None:
        response = api_client.get(
            reverse('portfolio:health'),
            HTTP_ORIGIN='http://127.0.0.1:5173',
        )
        assert response.status_code == status.HTTP_200_OK
        assert response.json()['status'] == 'ok'
        assert response.json()['env_connected'] is True
        assert response['Access-Control-Allow-Origin'] == 'http://127.0.0.1:5173'

    def test_portfolio_overview_contains_seeded_resume_data(
        self, api_client: APIClient, seeded_db: None
    ) -> None:
        response = api_client.get(reverse('portfolio:overview'))
        assert response.status_code == status.HTTP_200_OK

        payload = response.json()
        assert payload['profile']['first_name'] == 'PRAFUL'
        assert payload['profile']['last_name'] == 'SONWANE'
        assert payload['profile']['email'] == 'prafulsonwane13@gmail.com'
        assert payload['profile']['avatar_url'] == '/praful-profile.jpg'
        assert len(payload['experiences']) == 5
        founder = payload['experiences'][0]
        assert founder['role'] == 'Founder'
        assert founder['company'] == 'Zsyio Technology'
        assert founder['is_current'] is True
        assert founder['live_months'] >= 15
        assert payload['metrics']['internships_count'] == 4
        assert payload['metrics']['roles_count'] == 5
        assert payload['metrics']['total_experience_months'] >= 26
        assert len(payload['projects']) == 5
        assert len(payload['skill_categories']) == 8
        assert len(payload['education']) == 2
        assert len(payload['creator_channels']) == 2
        assert {c['handle'] for c in payload['creator_channels']} == {
            'tech_with_praful',
            'otc_yuvraj_sonwane',
        }
        assert payload['metrics']['gpa'] == '8.07'

        prime = next(p for p in payload['projects'] if p['slug'] == 'prime-staffing-services')
        assert prime['live_url'] == 'https://primestaffingservice.com'
        assert prime['github_url'] == 'https://github.com/Praful8763s/Prime_STAFFING_Services.git'
        assert prime['image_url'] == '/projects/prime-staffing-services.jpg'

        beauty = next(p for p in payload['projects'] if p['slug'] == 'beauty-parlour-ecommerce-site')
        assert beauty['github_url'] == 'https://github.com/Praful8763s/Beauty-Palor-Sites.git'

    def test_project_tech_filter(
        self, api_client: APIClient, seeded_db: None
    ) -> None:
        response = api_client.get(f"{reverse('portfolio:projects')}?tech=MongoDB")
        assert response.status_code == status.HTTP_200_OK
        titles = {item['title'] for item in response.json()}
        assert titles == {
            'Employee Leave Management System',
            'Virtual Classroom Application',
        }

    def test_contact_inquiry_creation_persists_record(
        self, api_client: APIClient, db
    ) -> None:
        payload = {
            'name': 'Hiring Lead',
            'email': 'lead@example.com',
            'company': 'Acme Systems',
            'inquiry_type': 'full_time',
            'preferred_date': '2026-12-20',
            'message': 'Interested in discussing a Full Stack Django + React role.',
        }
        response = api_client.post(
            reverse('portfolio:contact'), data=payload, format='json'
        )
        assert response.status_code == status.HTTP_201_CREATED
        assert response.json()['status'] == 'received'
        assert ContactInquiry.objects.count() == 1
        assert ContactInquiry.objects.first().email == 'lead@example.com'

    def test_contact_inquiry_rejects_short_message(
        self, api_client: APIClient, db
    ) -> None:
        payload = {
            'name': 'Alex',
            'email': 'alex@example.com',
            'inquiry_type': 'freelance',
            'message': 'Hi',
        }
        response = api_client.post(
            reverse('portfolio:contact'), data=payload, format='json'
        )
        assert response.status_code == status.HTTP_400_BAD_REQUEST
        assert 'message' in response.json()

    def test_resume_pdf_endpoint_serves_pdf(self, api_client: APIClient) -> None:
        response = api_client.get(reverse('portfolio:resume'))
        assert response.status_code == status.HTTP_200_OK
        assert response['Content-Type'] == 'application/pdf'

    def test_ai_create_preview_and_save_and_delete(
        self, api_client: APIClient, seeded_db: None
    ) -> None:
        preview = api_client.post(
            reverse('portfolio:projects-ai-create'),
            data={
                'prompt': 'Build an AI attendance analytics portal with JWT and RBAC',
                'base_projects': ['employee-leave-management-system'],
                'preferred_stack': ['Django', 'React.js', 'JWT Auth'],
                'save': False,
            },
            format='json',
        )
        assert preview.status_code == status.HTTP_200_OK
        preview_data = preview.json()
        assert preview_data['saved'] is False
        assert preview_data['blueprint']['source_projects'][0]['slug'] == 'employee-leave-management-system'
        assert Project.objects.count() == 5

        created = api_client.post(
            reverse('portfolio:projects-ai-create'),
            data={
                'prompt': 'Build an AI attendance analytics portal with JWT and RBAC',
                'base_projects': ['employee-leave-management-system'],
                'preferred_stack': ['Django', 'React.js', 'JWT Auth'],
                'save': True,
            },
            format='json',
        )
        assert created.status_code == status.HTTP_201_CREATED
        created_data = created.json()
        assert created_data['saved'] is True
        slug = created_data['project']['slug']
        assert created_data['project']['is_ai_generated'] is True
        assert Project.objects.count() == 6

        # Deleting seeded project must be rejected
        forbid = api_client.delete(
            reverse('portfolio:projects-delete', kwargs={'slug': 'employee-leave-management-system'})
        )
        assert forbid.status_code == status.HTTP_403_FORBIDDEN

        # Deleting AI-generated project succeeds
        deleted = api_client.delete(
            reverse('portfolio:projects-delete', kwargs={'slug': slug})
        )
        assert deleted.status_code == status.HTTP_204_NO_CONTENT
        assert Project.objects.count() == 5

    def test_ai_assistant_matches_projects_and_skills(
        self, api_client: APIClient, seeded_db: None
    ) -> None:
        response = api_client.post(
            reverse('portfolio:projects-ai-assistant'),
            data={'question': 'Python Django developer with JWT authentication, RBAC, and MongoDB experience'},
            format='json',
        )
        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert len(data['matched_projects']) >= 2
        assert data['matched_projects'][0]['slug'] in {
            'employee-leave-management-system',
            'virtual-classroom-application',
        }
        assert 'Praful Sonwane' in data['answer']
        assert data['suggested_ai_project_prompt']

    def test_continuous_monthly_experience_counter_increments_monthly(
        self, seeded_db: None
    ) -> None:
        zsyio = Experience.objects.get(company='Zsyio Technology')
        dec_check = count_role_months(
            zsyio.start_date,
            zsyio.end_date,
            is_current=zsyio.is_current,
            reference_date=date(2026, 12, 18),
        )
        jan_check = count_role_months(
            zsyio.start_date,
            zsyio.end_date,
            is_current=zsyio.is_current,
            reference_date=date(2027, 1, 5),
        )
        assert dec_check['months'] == 15
        assert dec_check['label'] == '1 yr 3 mos'
        assert jan_check['months'] == 16
        assert jan_check['label'] == '1 yr 4 mos'

        all_exps = list(Experience.objects.all())
        total_dec = count_total_experience_months(all_exps, reference_date=date(2026, 12, 18))
        total_jan = count_total_experience_months(all_exps, reference_date=date(2027, 1, 5))
        assert total_jan['total_months'] == total_dec['total_months'] + 1

    def test_creator_channels_and_reel_lifecycle(
        self, api_client: APIClient, seeded_db: None
    ) -> None:
        list_res = api_client.get(reverse('portfolio:creators'))
        assert list_res.status_code == status.HTTP_200_OK
        channels = list_res.json()
        assert len(channels) == 2
        assert channels[0]['profile_url'] == 'https://www.instagram.com/tech_with_praful/'
        assert channels[1]['profile_url'] == 'https://www.instagram.com/otc_yuvraj_sonwane/'

        bad_res = api_client.post(
            reverse('portfolio:creator-reels-create'),
            data={
                'channel_handle': 'tech_with_praful',
                'title': 'Invalid Link',
                'reel_url': 'https://example.com/not-instagram',
                'topic': 'Tech',
                'summary': 'Must be rejected by Instagram validator.',
            },
            format='json',
        )
        assert bad_res.status_code == status.HTTP_400_BAD_REQUEST

        create_res = api_client.post(
            reverse('portfolio:creator-reels-create'),
            data={
                'channel_handle': 'tech_with_praful',
                'title': 'Django REST Deployment Walk-Through',
                'reel_url': 'https://www.instagram.com/reel/SAMPLE123/',
                'topic': 'Backend Engineering',
                'summary': 'Short reel covering Gunicorn and Django deployment setup.',
                'tags': ['Django', 'Render'],
            },
            format='json',
        )
        assert create_res.status_code == status.HTTP_201_CREATED
        reel_id = create_res.json()['id']

        updated = api_client.get(reverse('portfolio:creators')).json()
        tech_channel = next(c for c in updated if c['handle'] == 'tech_with_praful')
        assert len(tech_channel['reels']) == 1
        assert tech_channel['reels'][0]['reel_url'] == 'https://www.instagram.com/reel/SAMPLE123/'

        del_res = api_client.delete(
            reverse('portfolio:creator-reels-delete', kwargs={'pk': reel_id})
        )
        assert del_res.status_code == status.HTTP_204_NO_CONTENT

    def test_wsgi_compatibility_entrypoints_are_callable(self) -> None:
        from config.wsgi import application as config_app
        from your_application.wsgi import application as compat_app

        assert callable(config_app)
        assert compat_app is config_app
