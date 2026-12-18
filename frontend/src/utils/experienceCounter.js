/**
 * Continuous month-by-month experience counter evaluated whenever the website opens.
 * Automatically adds +1 month every calendar month for active ('Present') roles
 * and merges overlapping role ranges when calculating total career tenure.
 */

function parseYearMonth(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
    return null;
  }
  return { year: parts[0], month: parts[1] };
}

export function formatExperienceDuration(totalMonths) {
  const months = Math.max(1, Number(totalMonths) || 0);
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const parts = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  }
  if (rem > 0 || parts.length === 0) {
    parts.push(`${rem} ${rem === 1 ? 'mo' : 'mos'}`);
  }
  return parts.join(' ');
}

function resolveEndYearMonth(role, referenceDate = new Date()) {
  const refYear = referenceDate.getFullYear();
  const refMonth = referenceDate.getMonth() + 1;
  if (role?.is_current || !role?.end_date) {
    return { year: refYear, month: refMonth };
  }
  return parseYearMonth(role.end_date) || { year: refYear, month: refMonth };
}

export function countRoleExperienceMonths(role, referenceDate = new Date()) {
  const start = parseYearMonth(role?.start_date);
  if (!start) {
    return {
      months: role?.live_months || 0,
      label: role?.live_duration || '',
      asOf: referenceDate.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
    };
  }

  const end = resolveEndYearMonth(role, referenceDate);
  const rawDiff = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  const months = Math.max(1, rawDiff);

  return {
    months,
    label: formatExperienceDuration(months),
    asOf: referenceDate.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
  };
}

export function countTotalExperienceMonths(experiences = [], referenceDate = new Date()) {
  const activeSlots = new Set();

  experiences.forEach((role) => {
    const start = parseYearMonth(role?.start_date);
    if (!start) return;

    const end = resolveEndYearMonth(role, referenceDate);
    const total = Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1);

    for (let offset = 0; offset < total; offset += 1) {
      const ymIndex = start.year * 12 + (start.month - 1) + offset;
      const year = Math.floor(ymIndex / 12);
      const month = (ymIndex % 12) + 1;
      activeSlots.add(`${year}-${month}`);
    }
  });

  const totalMonths = activeSlots.size;
  return {
    totalMonths,
    formatted: totalMonths > 0 ? formatExperienceDuration(totalMonths) : '0 mos',
    asOf: referenceDate.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
  };
}
