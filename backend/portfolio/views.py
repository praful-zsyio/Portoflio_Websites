"""REST API views for Praful Sonwane's portfolio."""

from pathlib import Path

from django.conf import settings
from django.http import FileResponse, Http404
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .ai_engine import ask_ai_assistant, generate_ai_project
from .experience_counter import count_total_experience_months
from .models import (
    CreatorChannel,
    CreatorReel,
    Education,
    Experience,
    Profile,
    Project,
    SkillCategory,
)
from .serializers import (
    AIAssistantSerializer,
    AICreateProjectSerializer,
    ContactInquirySerializer,
    CreatorChannelSerializer,
    CreatorReelSerializer,
    EducationSerializer,
    ExperienceSerializer,
    ProfileSerializer,
    ProjectSerializer,
    SkillCategorySerializer,
)


class HealthCheckView(APIView):
    """Lightweight liveness probe for the Django API."""

    def get(self, request: Request) -> Response:
        data: dict[str, object] = {
            'status': 'ok',
            'service': 'praful-sonwane-portfolio-api',
            'env_connected': True,
        }
        if settings.DEBUG:
            data['cors_allowed_origins'] = settings.CORS_ALLOWED_ORIGINS
        return Response(data)


class PortfolioOverviewView(APIView):
    """Aggregated portfolio endpoint returning all resume data in one call."""

    def get(self, request: Request) -> Response:
        profile = Profile.objects.filter(slug='primary').first()
        experiences = Experience.objects.all()
        projects = Project.objects.all()
        skill_categories = SkillCategory.objects.all()
        education = Education.objects.all()
        creator_channels = CreatorChannel.objects.prefetch_related('reels').all()
        exp_summary = count_total_experience_months(experiences)

        return Response(
            {
                'profile': ProfileSerializer(profile).data if profile else None,
                'experiences': ExperienceSerializer(experiences, many=True).data,
                'projects': ProjectSerializer(projects, many=True).data,
                'skill_categories': SkillCategorySerializer(
                    skill_categories, many=True
                ).data,
                'education': EducationSerializer(education, many=True).data,
                'creator_channels': CreatorChannelSerializer(
                    creator_channels, many=True
                ).data,
                'metrics': {
                    'internships_count': experiences.filter(is_current=False).count(),
                    'roles_count': experiences.count(),
                    'total_experience_months': exp_summary['total_months'],
                    'total_experience_label': exp_summary['formatted'],
                    'experience_as_of': exp_summary['as_of'],
                    'projects_count': projects.count(),
                    'skill_domains_count': skill_categories.count(),
                    'gpa': '8.07',
                },
            }
        )


class ExperienceListView(generics.ListAPIView):
    """Returns ordered professional/internship experience entries."""

    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


class ProjectListView(generics.ListAPIView):
    """Returns portfolio projects, optionally filtered by tech stack tag."""

    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.all()
        tech = self.request.query_params.get('tech')
        if tech:
            tech_lower = tech.strip().lower()
            matching_ids = [
                proj.id
                for proj in queryset
                if any(tech_lower in item.lower() for item in proj.tech_stack)
            ]
            return queryset.filter(id__in=matching_ids)
        return queryset


class SkillCategoryListView(generics.ListAPIView):
    """Returns grouped technical skills."""

    queryset = SkillCategory.objects.all()
    serializer_class = SkillCategorySerializer


class EducationListView(generics.ListAPIView):
    """Returns educational background entries."""

    queryset = Education.objects.all()
    serializer_class = EducationSerializer


class ContactInquiryCreateView(generics.CreateAPIView):
    """Persists a new Schedule-a-Call or contact message."""

    serializer_class = ContactInquirySerializer

    def create(self, request: Request, *args, **kwargs) -> Response:
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        inquiry = serializer.save()
        return Response(
            {
                'status': 'received',
                'message': (
                    'Thanks for reaching out. Your message has been logged '
                    'and Praful will respond shortly.'
                ),
                'inquiry': ContactInquirySerializer(inquiry).data,
            },
            status=status.HTTP_201_CREATED,
        )


class ResumeDownloadView(APIView):
    """Serves Praful Sonwane's source PDF resume inline or as download."""

    def get(self, request: Request) -> FileResponse:
        candidates = [
            Path(settings.RESUME_PDF_PATH),
            Path(__file__).resolve().parent / 'assets' / 'Praful_Sonwane_Resume.pdf',
            settings.BASE_DIR.parent / 'full stack developer resume praful.pdf',
        ]
        pdf_path = next((p for p in candidates if p.exists()), None)
        if pdf_path is None:
            raise Http404('Resume PDF not found.')

        as_attachment = request.query_params.get('download') == '1'
        return FileResponse(
            pdf_path.open('rb'),
            as_attachment=as_attachment,
            filename='Praful_Sonwane_Full_Stack_Developer_Resume.pdf',
            content_type='application/pdf',
        )


class AIProjectCreateView(APIView):
    """Generates (and optionally persists) an AI project blueprint using existing projects."""

    def post(self, request: Request) -> Response:
        serializer = AICreateProjectSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        payload = serializer.validated_data

        result = generate_ai_project(
            prompt=payload['prompt'],
            base_projects=payload.get('base_projects', []),
            preferred_stack=payload.get('preferred_stack', []),
            save=payload.get('save', False),
        )
        saved_project = result.pop('project')
        if saved_project is not None:
            result['project'] = ProjectSerializer(saved_project).data
            return Response(result, status=status.HTTP_201_CREATED)

        return Response(result, status=status.HTTP_200_OK)


class AIAssistantView(APIView):
    """Answers recruiter/visitor questions against Praful's seeded resume records."""

    def post(self, request: Request) -> Response:
        serializer = AIAssistantSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        result = ask_ai_assistant(serializer.validated_data['question'])
        return Response(result, status=status.HTTP_200_OK)


class ProjectDeleteView(APIView):
    """Deletes an AI-generated project while protecting core seeded resume projects."""

    def delete(self, request: Request, slug: str) -> Response:
        project = get_object_or_404(Project, slug=slug)
        if not project.is_ai_generated:
            return Response(
                {'detail': 'Core seeded resume projects cannot be deleted.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        project.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class CreatorChannelListView(generics.ListAPIView):
    """Returns featured Creator Instagram channels and their nested reels."""

    queryset = CreatorChannel.objects.prefetch_related('reels').all()
    serializer_class = CreatorChannelSerializer


class CreatorReelCreateView(generics.CreateAPIView):
    """Persists a verified Instagram Reel URL linked to one of the creator channels."""

    serializer_class = CreatorReelSerializer


class CreatorReelDeleteView(generics.DestroyAPIView):
    """Removes a CreatorReel entry by primary key."""

    queryset = CreatorReel.objects.all()
    serializer_class = CreatorReelSerializer
