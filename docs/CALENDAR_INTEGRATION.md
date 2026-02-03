# Calendar integration (later stages)

This doc describes assumptions for connecting **Google Calendar** and **Apple Calendar** so the app can show real events for each family member.

## Event model (current)

The app already uses a unified event shape that matches what we’ll map from external APIs:

- `id` – unique string
- `memberId` – which family member (e.g. `parent1`, `kid2`)
- `summary` – title
- `start` – Date or ISO string
- `end` – Date or ISO string
- `allDay` – boolean
- `description` – optional

Events are filtered by `memberId` and by date range in `getEventsInRange()` in `src/data/mockEvents.js`. Views (Daily, Weekly, Monthly, Annual) only depend on that interface.

## Google Calendar API

- **Auth:** OAuth 2.0 (e.g. `gapi` or Google Identity Services). Each family member would sign in and grant “See all your calendars” (or specific calendars).
- **Endpoint:** `GET https://www.googleapis.com/calendar/v3/calendars/{calendarId}/events` with `timeMin`, `timeMax`, `singleEvents=true`, `orderBy=startTime`.
- **Mapping:** Map each Google calendar to a `memberId` (e.g. “Me” → `parent1`, “Wife” → `parent2`, kids’ accounts → `kid1`–`kid4`). Map each event:
  - `id` → `event.id`
  - `summary` → `event.summary`
  - `start` → `event.start.dateTime` or `event.start.date` (all-day if only `date`)
  - `end` → `event.end.dateTime` or `event.end.date`
  - `allDay` → true if `start.date` is present
- **Display:** Show the same fields we use now (title, time, color by member). Optionally show `event.description` in a detail/tooltip. Recurring events come as expanded instances when using `singleEvents=true`.

## Apple Calendar (CalDAV / iCloud)

- **Auth:** CalDAV with app-specific password or OAuth where available. One CalDAV account per family member (or shared calendar URLs).
- **Protocol:** CalDAV (e.g. `DAVx⁵`-style or direct CalDAV). Fetch `VCALENDAR` / `VEVENT` in the requested date range.
- **Mapping:** Parse iCal `DTSTART`, `DTEND`, `SUMMARY`, `UID`. Map to our event shape:
  - `id` → `UID`
  - `summary` → `SUMMARY`
  - `start` / `end` → from `DTSTART` / `DTEND` (date or date-time)
  - `allDay` → true if value is date-only
- **Display:** Same as today: one color per member, show summary and time in daily/weekly/monthly/annual views.

## Suggested next steps in code

1. **Event source layer:** Add a small module (e.g. `src/services/calendarService.js`) that:
   - Accepts a date range and optional `memberIds`.
   - Returns a list of events in the current app format (same as `getEventsInRange`).
   - First implementation: keep using `getEventsInRange` from `mockEvents.js`.
2. **Google:** Add a Google Calendar client that:
   - Uses OAuth, then calls the Calendar API for each mapped calendar.
   - Normalizes responses into the same event shape and merges with other sources.
3. **Apple:** Add a CalDAV client (or use a small CalDAV library) that:
   - Fetches events in the range, parses iCal, normalizes to the same event shape.
4. **App:** Replace direct `getEventsInRange` usage in views with the new `calendarService` (e.g. `calendarService.getEvents(start, end, memberIds)`), so all views keep working with mock data first, then with Google/Apple once wired.

No UI changes are required for the four views; they already assume this event format and per-member colors.
