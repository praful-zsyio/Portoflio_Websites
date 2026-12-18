"""Continuous month-by-month experience counting functions."""

from datetime import date
from typing import Any

from django.utils import timezone


def format_experience_duration(total_months: int) -> str:
    """Format an integer month count as e.g. '1 yr 3 mos' or '8 mos'."""
    months = max(1, int(total_months))
    years, rem = divmod(months, 12)
    parts: list[str] = []
    if years:
        parts.append(f"{years} {'yr' if years == 1 else 'yrs'}")
    if rem or not parts:
        parts.append(f"{rem} {'mo' if rem == 1 else 'mos'}")
    return ' '.join(parts)


def count_role_months(
    start_date: date | None,
    end_date: date | None = None,
    is_current: bool = False,
    reference_date: date | None = None,
) -> dict[str, Any]:
    """Compute inclusive calendar months elapsed for a role up to end_date or today."""
    if start_date is None:
        return {'months': 0, 'label': '', 'as_of': None}

    today = reference_date or timezone.localdate()
    effective_end = today if (is_current or end_date is None) else end_date
    if effective_end < start_date:
        months = 1
    else:
        months = (
            (effective_end.year - start_date.year) * 12
            + (effective_end.month - start_date.month)
            + 1
        )

    return {
        'months': months,
        'label': format_experience_duration(months),
        'as_of': today.strftime('%b %Y'),
    }


def count_total_experience_months(
    experiences: Any,
    reference_date: date | None = None,
) -> dict[str, Any]:
    """Count unique active months across roles (merges overlapping periods automatically)."""
    today = reference_date or timezone.localdate()
    active_year_months: set[tuple[int, int]] = set()

    for exp in experiences:
        start = getattr(exp, 'start_date', None)
        end = getattr(exp, 'end_date', None)
        is_current = bool(getattr(exp, 'is_current', False))
        if start is None:
            continue

        effective_end = today if (is_current or end is None) else end
        if effective_end < start:
            active_year_months.add((start.year, start.month))
            continue

        total_m = (
            (effective_end.year - start.year) * 12
            + (effective_end.month - start.month)
            + 1
        )
        for offset in range(total_m):
            ym_index = start.year * 12 + (start.month - 1) + offset
            year, month_zero = divmod(ym_index, 12)
            active_year_months.add((year, month_zero + 1))

    total_months = len(active_year_months)
    return {
        'total_months': total_months,
        'formatted': format_experience_duration(total_months) if total_months else '0 mos',
        'as_of': today.strftime('%b %Y'),
    }
