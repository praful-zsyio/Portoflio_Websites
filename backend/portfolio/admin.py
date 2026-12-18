"""Django Admin configuration for portfolio content and inquiries."""

from typing import ClassVar

from django.contrib import admin

from .models import (
    ContactInquiry,
    CreatorChannel,
    CreatorReel,
    Education,
    Experience,
    Profile,
    Project,
    SkillCategory,
)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'title', 'email', 'location', 'updated_at')


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'role', 'company', 'period', 'category')
    list_display_links = ('role',)
    ordering = ('display_order',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'title', 'featured', 'is_ai_generated', 'github_url')
    list_display_links = ('title',)
    list_filter = ('featured', 'is_ai_generated')
    prepopulated_fields: ClassVar[dict[str, tuple[str, ...]]] = {'slug': ('title',)}
    ordering = ('display_order',)


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'name')
    list_display_links = ('name',)
    ordering = ('display_order',)


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'degree', 'institution', 'graduation_date', 'score_label')
    list_display_links = ('degree',)
    ordering = ('display_order',)


@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'inquiry_type', 'company', 'is_reviewed', 'created_at')
    list_filter = ('inquiry_type', 'is_reviewed', 'created_at')
    search_fields = ('name', 'email', 'company', 'message')
    readonly_fields = ('created_at',)


class CreatorReelInline(admin.TabularInline):
    model = CreatorReel
    extra = 0


@admin.register(CreatorChannel)
class CreatorChannelAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'handle', 'display_name', 'platform', 'category', 'featured')
    list_display_links = ('handle',)
    ordering = ('display_order',)
    inlines = (CreatorReelInline,)


@admin.register(CreatorReel)
class CreatorReelAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'title', 'channel', 'topic', 'reel_url', 'featured')
    list_filter = ('channel', 'featured')
    search_fields = ('title', 'summary', 'reel_url')
