# Security & Privacy Notes

- **No API keys, tokens, passwords, or private credentials** are stored anywhere in this repository.
- The portfolio runs as a **100% client-side static application** with no authenticated backend calls.
- `.env.example` contains placeholder strings only (`MY_GEMINI_API_KEY`, `MY_APP_URL`).
- `.gitignore` excludes `.env`, `.env.*`, `*.pem`, `*.key`, `*.crt`, `*.p12`, `*.secret`, `secrets/`, and `credentials.json`.
