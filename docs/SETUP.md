# Setup Guide

This guide explains how to set up the Telegram Expense Tracker workflow in n8n.

## 1. Create a Telegram Bot

1. Open Telegram.
2. Search for `@BotFather`.
3. Send:

   ```text
   /newbot
   ```

4. Follow the prompts.
5. Copy the bot token.

Store it as:

```text
TELEGRAM_BOT_TOKEN
```

## 2. Get Your Telegram Chat ID

Send a message to your bot, then open:

```text
https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getUpdates
```

Find:

```json
"chat": {
  "id": 123456789
}
```

Add that ID to:

```text
ALLOWED_CHAT_IDS=123456789
```

For multiple users:

```text
ALLOWED_CHAT_IDS=123456789,987654321
```

## 3. Create the Google Sheet

Create a spreadsheet with a tab named:

```text
Sheet1
```

Add the required header row:

```text
Tanggal | Nominal | Kategori | Deskripsi | Toko | Sumber | Oleh | Chat ID | Foto Struk
```

Copy the spreadsheet ID from the URL:

```text
https://docs.google.com/spreadsheets/d/<GOOGLE_SHEETS_DOCUMENT_ID>/edit
```

## 4. Create a Google Drive Folder

Create a folder for receipt photos. Copy the folder ID from the URL:

```text
https://drive.google.com/drive/folders/<GOOGLE_DRIVE_FOLDER_ID>
```

## 5. Configure Google Credentials in n8n

In n8n, create credentials for:

- Google Sheets OAuth2 API
- Google Drive OAuth2 API

Required scopes depend on your n8n setup, but the workflow needs permission to append rows to Sheets and upload files to Drive.

## 6. Configure Gemini

Create a Gemini API key in Google AI Studio and store it as:

```text
GEMINI_API_KEY
```

Recommended model:

```text
gemini-1.5-flash
```

## 7. Import the n8n Workflow

In n8n:

1. Go to **Workflows**.
2. Click **Import from File**.
3. Select the sanitized workflow JSON.
4. Reconnect Google credentials.
5. Replace any placeholder values with environment variables or credentials.

Do not import a workflow file that still contains real tokens if you plan to commit it publicly.

The template uses n8n's `$env` variable access in expressions and Code nodes. If your n8n instance blocks environment access in nodes, either allow the needed variables or replace the placeholders manually in your private workflow.

## 8. Activate the Workflow

Activate the workflow in n8n. Copy the production webhook URL for the Telegram Webhook node.

The path should look like:

```text
/webhook/tg-expense
```

## 9. Register the Telegram Webhook

Run:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook?url=<N8N_PRODUCTION_WEBHOOK_URL>"
```

Check webhook status:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getWebhookInfo"
```

## 10. Test the Bot

Send:

```text
makan 35rb di warteg
```

Expected result:

- n8n execution starts
- Gemini returns structured JSON
- Google Sheets receives a new row
- Telegram bot sends a confirmation message
