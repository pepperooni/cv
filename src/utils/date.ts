function formatMonthYear(date: Date, locale: string): string {
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'short' });
}

export function formatDateRange(
  startDate: Date,
  endDate: Date | null,
  locale: string,
  presentLabel: string
): string {
  const end = endDate ? formatMonthYear(endDate, locale) : presentLabel;
  return `${formatMonthYear(startDate, locale)} - ${end}`;
}
