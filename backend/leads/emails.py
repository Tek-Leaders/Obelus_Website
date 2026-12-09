import logging
from datetime import timezone as dt_timezone

from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils import timezone
from django.utils.dateparse import parse_datetime

logger = logging.getLogger(__name__)

KIND_SUBJECTS = {
    'contact': 'Contact form',
    'demo': 'Demo request',
    'lead': 'Expert enquiry',
    'subscribe': 'Newsletter signup',
    'webinar': 'Webinar registration',
}


def _ics_escape(text):
    # RFC 5545 text values escape backslash, comma, semicolon and newline.
    return (
        str(text)
        .replace('\\', '\\\\')
        .replace(';', '\\;')
        .replace(',', '\\,')
        .replace('\n', '\\n')
    )


def _ics_utc(value):
    # ISO string (with offset) -> UTC stamp, e.g. 20261216T090000Z.
    dt = parse_datetime(value)
    if timezone.is_naive(dt):
        dt = timezone.make_aware(dt, timezone.get_current_timezone())
    return dt.astimezone(dt_timezone.utc).strftime('%Y%m%dT%H%M%SZ')


def build_webinar_ics(submission):
    """
    A METHOD:REQUEST calendar invite for the AI Guard webinar, addressed to the
    registrant. Mail clients that understand text/calendar show it as an
    invitation with Yes/No/Maybe; the rest let the recipient open the .ics.
    """
    join_url = settings.WEBINAR_JOIN_URL
    description_lines = [
        'Thank you for registering for the OBELUS AI Guard live demonstration.',
    ]
    if join_url:
        description_lines.append(f'Join here: {join_url}')
    description = '\n'.join(description_lines)

    attendee_name = submission.full_name or submission.email

    lines = [
        'BEGIN:VCALENDAR',
        'PRODID:-//OBELUS//AI Guard Webinar//EN',
        'VERSION:2.0',
        'CALSCALE:GREGORIAN',
        'METHOD:REQUEST',
        'BEGIN:VEVENT',
        f'UID:{settings.WEBINAR_EVENT_UID}',
        f'DTSTAMP:{timezone.now().strftime("%Y%m%dT%H%M%SZ")}',
        f'DTSTART:{_ics_utc(settings.WEBINAR_START)}',
        f'DTEND:{_ics_utc(settings.WEBINAR_END)}',
        f'SUMMARY:{_ics_escape(settings.WEBINAR_SUMMARY)}',
        f'DESCRIPTION:{_ics_escape(description)}',
        f'LOCATION:{_ics_escape(join_url or settings.WEBINAR_LOCATION)}',
        'STATUS:CONFIRMED',
        'SEQUENCE:0',
        f'ORGANIZER;CN=OBELUS:mailto:{settings.WEBINAR_ORGANIZER_EMAIL}',
        f'ATTENDEE;CN={_ics_escape(attendee_name)};RSVP=TRUE:mailto:{submission.email}',
    ]
    if join_url:
        lines.append(f'URL:{join_url}')
    lines += [
        'BEGIN:VALARM',
        'TRIGGER:-PT30M',
        'ACTION:DISPLAY',
        'DESCRIPTION:Reminder',
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR',
    ]
    # RFC 5545 wants CRLF line endings.
    return '\r\n'.join(lines) + '\r\n'


def _notification(submission):
    who = submission.full_name or submission.email
    company = f' - {submission.company}' if submission.company else ''
    subject = f'[OBELUS] {KIND_SUBJECTS.get(submission.kind, submission.kind)}: {who}{company}'

    # The From address is always our own domain. Putting the visitor's address
    # there would fail SPF/DMARC for their domain and get the mail dropped;
    # reply_to gives the same one-click reply without that.
    return EmailMultiAlternatives(
        subject=subject,
        body=render_to_string('leads/notification.txt', {'sub': submission}),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=settings.LEADS_NOTIFY_TO,
        reply_to=[submission.email],
    )


def _acknowledgement(submission):
    return EmailMultiAlternatives(
        subject='Thanks for contacting OBELUS',
        body=render_to_string('leads/acknowledgement.txt', {'sub': submission}),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[submission.email],
        reply_to=settings.LEADS_NOTIFY_TO,
    )


def _webinar_confirmation(submission):
    """
    Confirms the registrant's seat and carries the calendar invite. The two
    OBELUS hosts are CC'd (settings.WEBINAR_CC) so the registration lands on
    their calendars too.
    """
    context = {
        'sub': submission,
        'summary': settings.WEBINAR_SUMMARY,
        'start': parse_datetime(settings.WEBINAR_START),
        'end': parse_datetime(settings.WEBINAR_END),
        'join_url': settings.WEBINAR_JOIN_URL,
        'location': settings.WEBINAR_LOCATION,
    }
    message = EmailMultiAlternatives(
        subject=f'You are registered: {settings.WEBINAR_SUMMARY}',
        body=render_to_string('leads/webinar_confirmation.txt', context),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[submission.email],
        cc=list(settings.WEBINAR_CC),
        reply_to=settings.LEADS_NOTIFY_TO,
    )
    # text/calendar with METHOD=REQUEST makes clients treat it as an invite.
    # Also attached as a .ics file so any client can add it manually.
    ics = build_webinar_ics(submission)
    message.attach_alternative(ics, 'text/calendar; charset="utf-8"; method=REQUEST')
    message.attach('invite.ics', ics, 'text/calendar; method=REQUEST')
    return message


def send_submission_emails(submission):
    """
    Notify the team, then acknowledge to the visitor.

    Raises on failure so the caller can leave `notified_at` unset and let the
    retry command pick it up. The caller must have saved the submission
    first - a lead is never lost because mail was down.
    """
    _notification(submission).send(fail_silently=False)

    if submission.kind == 'webinar':
        # The calendar invite is the whole point of a webinar registration, so
        # a failure here must leave notified_at unset for the retry command -
        # hence no try/except around it.
        _webinar_confirmation(submission).send(fail_silently=False)
    elif settings.LEADS_SEND_ACKNOWLEDGEMENT and submission.kind != 'subscribe':
        try:
            _acknowledgement(submission).send(fail_silently=False)
        except Exception:
            # The team has the lead either way; don't retry the whole batch
            # just because the visitor's mail server bounced us.
            logger.exception('acknowledgement failed for submission %s', submission.pk)

    submission.notified_at = timezone.now()
    submission.save(update_fields=['notified_at'])
