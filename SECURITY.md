# Security Policy

Telegram Expense Tracker handles chat messages, receipt photos, and expense data. Treat all real workflow exports and production configuration as sensitive.

## Do Not Publish Secrets

Do not commit:

- Telegram bot tokens
- Gemini API keys
- Google OAuth credentials
- Google Sheets IDs for private ledgers
- Google Drive folder IDs for private receipts
- Raw n8n workflow exports that still include live credentials

## Rotate Exposed Credentials

If a token or API key was ever stored in a file that may be shared publicly:

1. Revoke or rotate the credential.
2. Replace it in n8n credentials or environment variables.
3. Re-export a sanitized workflow only after confirming the secret is gone.

## Recommended n8n Setup

Use n8n credentials or environment variables instead of hardcoded URLs:

```text
TELEGRAM_BOT_TOKEN
GEMINI_API_KEY
ALLOWED_CHAT_IDS
GOOGLE_SHEETS_DOCUMENT_ID
GOOGLE_DRIVE_FOLDER_ID
TIMEZONE
```

For HTTP Request nodes, reference credentials or environment values rather than placing keys directly in node parameters.

## Access Control

The workflow should process only approved Telegram chat IDs.

Recommended improvements:

- Keep the whitelist in an environment variable or config sheet.
- Log rejected chat IDs without storing message contents unnecessarily.
- Return a generic denial response for non-whitelisted users.

## Data Handling

Expense data can reveal personal habits, locations, health costs, and household routines.

Recommended safeguards:

- Store only the fields needed for reporting.
- Restrict Google Sheet and Drive folder sharing.
- Avoid uploading all receipts by default.
- Consider a manual confirmation flow when parsing confidence is low.

## Portfolio Safety

The included portfolio demo page uses mock transaction rows and simulated console output. It does not call Telegram, Gemini, Google Sheets, Google Drive, or n8n.

## Reporting Issues

If you find a security issue in your own deployment, immediately rotate affected credentials and check recent n8n executions. If this repository is public, do not open an issue containing live tokens, sheet IDs, Drive links, receipt photos, or private chat data.
