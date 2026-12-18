"""URL routing for the portfolio REST API."""

from django.urls import path

from .views import (
    AIAssistantView,
    AIProjectCreateView,
    ContactInquiryCreateView,
    CreatorChannelListView,
    CreatorReelCreateView,
    CreatorReelDeleteView,
    EducationListView,
    ExperienceListView,
    HealthCheckView,
    PortfolioOverviewView,
    ProjectDeleteView,
    ProjectListView,
    ResumeDownloadView,
    SkillCategoryListView,
)

app_name = 'portfolio'

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='health'),
    path('portfolio/', PortfolioOverviewView.as_view(), name='overview'),
    path('experiences/', ExperienceListView.as_view(), name='experiences'),
    path('projects/', ProjectListView.as_view(), name='projects'),
    path('projects/ai-create/', AIProjectCreateView.as_view(), name='projects-ai-create'),
    path('projects/ai-assistant/', AIAssistantView.as_view(), name='projects-ai-assistant'),
    path('projects/<slug:slug>/', ProjectDeleteView.as_view(), name='projects-delete'),
    path('skills/', SkillCategoryListView.as_view(), name='skills'),
    path('education/', EducationListView.as_view(), name='education'),
    path('creators/', CreatorChannelListView.as_view(), name='creators'),
    path('creators/reels/', CreatorReelCreateView.as_view(), name='creator-reels-create'),
    path('creators/reels/<int:pk>/', CreatorReelDeleteView.as_view(), name='creator-reels-delete'),
    path('contact/', ContactInquiryCreateView.as_view(), name='contact'),
    path('resume/', ResumeDownloadView.as_view(), name='resume'),
]
