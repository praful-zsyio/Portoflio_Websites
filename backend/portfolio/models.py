"""Database models for Praful Sonwane's full-stack portfolio."""

from django.db import models
from django.utils import timezone


class Profile(models.Model):
    """Singleton-style developer profile and landing-page metadata."""

    slug = models.SlugField(unique=True, default='primary')
    first_name = models.CharField(max_length=80)
    last_name = models.CharField(max_length=80)
    role_line_one = models.CharField(max_length=80)
    role_line_two = models.CharField(max_length=80)
    title = models.CharField(max_length=120)
    brand_blurb = models.TextField()
    what_i_do = models.TextField()
    services = models.JSONField(default=list)
    objective = models.TextField()
    phone = models.CharField(max_length=40)
    email = models.EmailField()
    location = models.CharField(max_length=120)
    linkedin_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    avatar_url = models.CharField(max_length=500, blank=True, default='/praful-profile.jpg')
    availability_text = models.CharField(max_length=160)
    languages = models.JSONField(default=list)
    strengths = models.JSONField(default=list)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Developer Profile'
        verbose_name_plural = 'Developer Profiles'

    def __str__(self) -> str:
        return f'{self.first_name} {self.last_name} — {self.title}'


class Experience(models.Model):
    """Internship and professional experience entries."""

    role = models.CharField(max_length=140)
    company = models.CharField(max_length=160)
    period = models.CharField(max_length=80)
    category = models.CharField(max_length=60)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    highlights = models.JSONField(default=list)
    tech_tags = models.JSONField(default=list)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ('display_order', 'id')

    def __str__(self) -> str:
        return f'{self.role} @ {self.company}'


class Project(models.Model):
    """Portfolio projects synced from resume and GitHub."""

    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    tech_stack = models.JSONField(default=list)
    architecture_highlights = models.JSONField(default=list)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    image_url = models.CharField(max_length=500, blank=True)
    featured = models.BooleanField(default=True)
    is_ai_generated = models.BooleanField(default=False)
    ai_prompt = models.TextField(blank=True)
    source_projects = models.JSONField(default=list)
    created_at = models.DateTimeField(default=timezone.now)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ('display_order', 'id')

    def __str__(self) -> str:
        return self.title


class SkillCategory(models.Model):
    """Grouped technical skills from the resume."""

    name = models.CharField(max_length=80, unique=True)
    items = models.JSONField(default=list)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ('display_order', 'id')
        verbose_name = 'Skill Category'
        verbose_name_plural = 'Skill Categories'

    def __str__(self) -> str:
        return self.name


class Education(models.Model):
    """Academic degrees and schooling."""

    degree = models.CharField(max_length=160)
    institution = models.CharField(max_length=200)
    graduation_date = models.CharField(max_length=60)
    score_label = models.CharField(max_length=80)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ('display_order', 'id')
        verbose_name_plural = 'Education'

    def __str__(self) -> str:
        return f'{self.degree} — {self.institution}'


class ContactInquiry(models.Model):
    """Call scheduling and project inquiry submissions."""

    INQUIRY_CHOICES = (
        ('freelance', 'Freelance'),
        ('contract', 'Contract'),
        ('full_time', 'Full-Time'),
        ('collaboration', 'Collaboration'),
    )

    name = models.CharField(max_length=120)
    email = models.EmailField()
    company = models.CharField(max_length=120, blank=True)
    inquiry_type = models.CharField(
        max_length=24,
        choices=INQUIRY_CHOICES,
        default='full_time',
    )
    preferred_date = models.CharField(max_length=60, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_reviewed = models.BooleanField(default=False)

    class Meta:
        ordering = ('-created_at',)
        verbose_name = 'Contact Inquiry'
        verbose_name_plural = 'Contact Inquiries'

    def __str__(self) -> str:
        return f'{self.name} ({self.inquiry_type}) — {self.email}'


class CreatorChannel(models.Model):
    """Instagram / social creator profiles featured on the portfolio."""

    handle = models.CharField(max_length=80, unique=True)
    display_name = models.CharField(max_length=120)
    platform = models.CharField(max_length=40, default='Instagram')
    profile_url = models.URLField()
    reels_tab_url = models.URLField()
    category = models.CharField(max_length=80)
    bio_summary = models.TextField()
    content_pillars = models.JSONField(default=list)
    avatar_url = models.CharField(max_length=500, blank=True, default='/praful-profile.jpg')
    featured = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ('display_order', 'id')
        verbose_name = 'Creator Channel'
        verbose_name_plural = 'Creator Channels'

    def __str__(self) -> str:
        return f'@{self.handle} ({self.platform})'


class CreatorReel(models.Model):
    """Verified Instagram Reel / video links attached to a CreatorChannel."""

    channel = models.ForeignKey(
        CreatorChannel,
        on_delete=models.CASCADE,
        related_name='reels',
    )
    title = models.CharField(max_length=160)
    reel_url = models.URLField(unique=True)
    topic = models.CharField(max_length=80, default='Tech & Engineering')
    summary = models.TextField()
    tags = models.JSONField(default=list)
    featured = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ('display_order', '-created_at', 'id')
        verbose_name = 'Creator Reel'
        verbose_name_plural = 'Creator Reels'

    def __str__(self) -> str:
        return f'{self.title} (@{self.channel.handle})'
