# n8n Workflow Template

Import this file into n8n:

```text
telegram-expense-tracker.template.json
```

## What Was Sanitized

- Telegram bot token was replaced with `TELEGRAM_BOT_TOKEN`.
- Gemini API key was replaced with `GEMINI_API_KEY`.
- Google Sheets document ID was replaced with `GOOGLE_SHEETS_DOCUMENT_ID`.
- Google Drive folder ID was replaced with `GOOGLE_DRIVE_FOLDER_ID`.
- Google credential IDs were removed so you can reconnect your own n8n credentials.
- Telegram chat IDs were replaced with `REPLACE_CHAT_ID_1` and `REPLACE_CHAT_ID_2`.

## After Import

1. Open the workflow in n8n.
2. Reconnect Google Sheets and Google Drive credentials.
3. Set environment variables or replace the placeholders manually.
4. Check the `Extract Message` code node and update user labels if needed.
5. Activate the workflow.
6. Register the Telegram webhook with your bot token.

The template reads environment variables through n8n's `$env` helper. If environment access is disabled on your n8n instance, replace those placeholders manually in your private workflow.

## Important

Do not commit workflow exports that include live credentials. If you edit this template in n8n and export it again, inspect the JSON before publishing.
