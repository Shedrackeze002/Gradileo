# Tutor voice recordings

The AI tutor's recorded voice for lessons recorded since December 2026, one folder per course:
`<lessonId>.json` (the manifest) and `<lessonId>.<hash>.mp3`. The Cloudflare build copies every
file into the site at /tutor/ after the older recordings in the tutor-voice-<course> releases.
Made by video/tools/tutor-voice-store.sh on the main branch; see docs/SETUP.md 3.4 there.
This branch shares no history with main and is never merged.
