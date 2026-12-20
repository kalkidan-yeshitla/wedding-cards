import type { CalendarEventConfig } from '../types/invitation';

function toCalendarUtcStamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Builds a pre-filled Google Calendar event creation URL.
 */
export function buildGoogleCalendarUrl(event: CalendarEventConfig): string {
  const start = toCalendarUtcStamp(event.startIso);
  const end = toCalendarUtcStamp(event.endIso);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates and downloads an .ics calendar file for Apple Calendar / Outlook.
 */
export function downloadIcsFile(event: CalendarEventConfig, filename = 'wedding-save-the-date.ics'): void {
  const start = toCalendarUtcStamp(event.startIso);
  const end = toCalendarUtcStamp(event.endIso);
  const stamp = toCalendarUtcStamp(new Date().toISOString());
  const uid = `${start}-${encodeURIComponent(event.title)}@wedding-invite`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Digital Wedding Invitation//Save the Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
