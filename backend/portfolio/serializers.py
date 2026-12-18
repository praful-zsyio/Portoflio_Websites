"""DRF serializers for portfolio models and contact inquiries."""

from rest_framework import serializers

from .experience_counter import count_role_months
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


class ProfileSerializer(serializers.ModelSerializer):
    """Serializes the primary developer profile."""

    class Meta:
        model = Profile
        exclude = ('id', 'slug', 'updated_at')


class ExperienceSerializer(serializers.ModelSerializer):
    """Serializes work/founder experience items with live continuous monthly duration."""

    live_months = serializers.SerializerMethodField()
    live_duration = serializers.SerializerMethodField()

    class Meta:
        model = Experience
        fields = (
            'id',
            'role',
            'company',
            'period',
            'category',
            'start_date',
            'end_date',
            'is_current',
            'live_months',
            'live_duration',
            'highlights',
            'tech_tags',
            'display_order',
        )

    def get_live_months(self, obj: Experience) -> int:
        return count_role_months(
            obj.start_date,
            obj.end_date,
            is_current=obj.is_current,
        )['months']

    def get_live_duration(self, obj: Experience) -> str:
        return count_role_months(
            obj.start_date,
            obj.end_date,
            is_current=obj.is_current,
        )['label']


class ProjectSerializer(serializers.ModelSerializer):
    """Serializes portfolio project items."""

    class Meta:
        model = Project
        fields = (
            'id',
            'title',
            'slug',
            'summary',
            'tech_stack',
            'architecture_highlights',
            'github_url',
            'live_url',
            'image_url',
            'featured',
            'is_ai_generated',
            'ai_prompt',
            'source_projects',
            'created_at',
            'display_order',
        )


class AICreateProjectSerializer(serializers.Serializer):
    """Validates input for AI-powered project creation from existing portfolio projects."""

    prompt = serializers.CharField(min_length=4, max_length=600)
    base_projects = serializers.ListField(
        child=serializers.CharField(max_length=160),
        required=False,
        default=list,
    )
    preferred_stack = serializers.ListField(
        child=serializers.CharField(max_length=60),
        required=False,
        default=list,
    )
    save = serializers.BooleanField(required=False, default=False)


class AIAssistantSerializer(serializers.Serializer):
    """Validates natural-language questions or job descriptions for the AI assistant."""

    question = serializers.CharField(min_length=3, max_length=2000)


class SkillCategorySerializer(serializers.ModelSerializer):
    """Serializes grouped technical skill sets."""

    class Meta:
        model = SkillCategory
        fields = ('id', 'name', 'items', 'display_order')


class EducationSerializer(serializers.ModelSerializer):
    """Serializes education records."""

    class Meta:
        model = Education
        fields = (
            'id',
            'degree',
            'institution',
            'graduation_date',
            'score_label',
            'display_order',
        )


class ContactInquirySerializer(serializers.ModelSerializer):
    """Validates and creates incoming contact / call-booking inquiries."""

    class Meta:
        model = ContactInquiry
        fields = (
            'id',
            'name',
            'email',
            'company',
            'inquiry_type',
            'preferred_date',
            'message',
            'created_at',
        )
        read_only_fields = ('id', 'created_at')

    def validate_name(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Please enter your full name.')
        return cleaned

    def validate_message(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 10:
            raise serializers.ValidationError(
                'Please include a brief note (at least 10 characters).'
            )
        return cleaned


class CreatorReelSerializer(serializers.ModelSerializer):
    """Serializes verified Instagram Reel / video showcase links."""

    channel_handle = serializers.SlugRelatedField(
        slug_field='handle',
        queryset=CreatorChannel.objects.all(),
        source='channel',
    )

    class Meta:
        model = CreatorReel
        fields = (
            'id',
            'channel_handle',
            'title',
            'reel_url',
            'topic',
            'summary',
            'tags',
            'featured',
            'display_order',
            'created_at',
        )
        read_only_fields = ('id', 'created_at')

    def validate_reel_url(self, value: str) -> str:
        cleaned = value.strip()
        if 'instagram.com/' not in cleaned.lower():
            raise serializers.ValidationError(
                'Please provide a valid Instagram URL (e.g. https://www.instagram.com/reel/...).'
            )
        return cleaned


class CreatorChannelSerializer(serializers.ModelSerializer):
    """Serializes featured Creator Instagram handles with nested verified reels."""

    reels = CreatorReelSerializer(many=True, read_only=True)

    class Meta:
        model = CreatorChannel
        fields = (
            'id',
            'handle',
            'display_name',
            'platform',
            'profile_url',
            'reels_tab_url',
            'category',
            'bio_summary',
            'content_pillars',
            'avatar_url',
            'featured',
            'display_order',
            'reels',
        )
