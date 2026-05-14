# Telegram Expense Tracker

Telegram Expense Tracker is an n8n workflow that lets you record expenses from Telegram. Send a short text message or upload a receipt photo, and the workflow will parse the expense with Gemini, append it to Google Sheets, optionally save receipt photos to Google Drive, and reply back in Telegram with a confirmation.

Log expenses from everyday Telegram messages and receipt photos. The workflow handles parsing, categorization, sheet entry, receipt archiving, and confirmation replies, turning casual chat inputs into organized spending data for better decisions.

This repo also includes a static portfolio demo page, but the main purpose of this README is to help you set up and use the automation.

## Features

- Record expenses from Telegram text messages
- Read receipt photos with Gemini OCR
- Convert casual messages like `makan 35rb di warteg` into structured rows
- Append expenses to Google Sheets
- Upload selected receipt photos to Google Drive
- Restrict access with Telegram chat ID whitelist
- Reply to Telegram with a formatted confirmation
- Supports Indonesian-style amount shortcuts such as `rb`, `k`, and `jt`

## How It Works

```text
Telegram message/photo
        |
        v
n8n webhook
        |
        v
Whitelist check
        |
        v
Text parser or receipt OCR via Gemini
        |
        v
Google Sheets append
        |
        v
Optional Google Drive upload
        |
        v
Telegram confirmation reply
```

## Requirements

- n8n, cloud or self-hosted
- Telegram bot token from BotFather
- Gemini API key from Google AI Studio
- Google Sheets OAuth credential in n8n
- Google Drive OAuth credential in n8n
- A public n8n webhook URL, required by Telegram

## Installation

### 1. Clone or Download This Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

Or download the repository as a ZIP file and extract it.

### 2. Prepare Telegram, Gemini, and Google

Before importing the workflow, prepare:

- A Telegram bot token from `@BotFather`
- Your Telegram chat ID
- A Gemini API key
- A Google Sheet with the required columns
- A Google Drive folder for receipt photos
- Google Sheets and Google Drive credentials in n8n

### 3. Import the n8n Template

In n8n:

1. Open **Workflows**.
2. Click **Import from File**.
3. Select:

   ```text
   workflows/telegram-expense-tracker.template.json
   ```

4. Reconnect the Google Sheets and Google Drive credential nodes.

### 4. Configure Variables

Set these values in your n8n environment, or replace the placeholders manually in your private workflow:

```text
TELEGRAM_BOT_TOKEN
GEMINI_API_KEY
GEMINI_MODEL=gemini-1.5-flash
ALLOWED_CHAT_IDS
GOOGLE_SHEETS_DOCUMENT_ID
GOOGLE_SHEETS_SHEET_NAME=Sheet1
GOOGLE_DRIVE_FOLDER_ID
TIMEZONE=Asia/Jakarta
```

Use [.env.example](.env.example) as a reference.

### 5. Activate the Workflow

Activate the workflow in n8n and copy the production webhook URL from the Telegram Webhook node.

### 6. Register the Telegram Webhook

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook?url=<N8N_PRODUCTION_WEBHOOK_URL>"
```

Check webhook status:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getWebhookInfo"
```

### 7. Test the Bot

Send this message to your Telegram bot:

```text
makan 35rb di warteg
```

If everything is configured correctly, the workflow should append a row to Google Sheets and reply in Telegram.

For the detailed setup guide, see [docs/SETUP.md](docs/SETUP.md).

## n8n Workflow Template

Import this sanitized template into n8n:

```text
workflows/telegram-expense-tracker.template.json
```

The template does not include real API keys, Telegram tokens, Google credentials, or private chat IDs. After import, configure the placeholders and reconnect your Google credentials in n8n.

## Google Sheet Columns

Create a Google Sheet with a tab named `Sheet1`, then add this header row:

```text
Tanggal | Nominal | Kategori | Deskripsi | Toko | Sumber | Oleh | Chat ID | Foto Struk
```

See [docs/SHEET_SCHEMA.md](docs/SHEET_SCHEMA.md) for details.

## Environment Variables

Use n8n environment variables or n8n credentials. Do not hardcode secrets in workflow nodes.

Copy `.env.example` as a reference:

```bash
cp .env.example .env
```

Required values:

```text
TELEGRAM_BOT_TOKEN
GEMINI_API_KEY
ALLOWED_CHAT_IDS
GOOGLE_SHEETS_DOCUMENT_ID
GOOGLE_SHEETS_SHEET_NAME
GOOGLE_DRIVE_FOLDER_ID
TIMEZONE
```

## Setup

1. Create a Telegram bot with BotFather.
2. Get your Telegram chat ID.
3. Create a Google Sheet with the required columns.
4. Create a Google Drive folder for receipt photos.
5. Configure Google Sheets and Google Drive credentials in n8n.
6. Configure Gemini API access.
7. Import `workflows/telegram-expense-tracker.template.json` into n8n.
8. Configure the placeholders with n8n credentials or environment variables.
9. Activate the workflow.
10. Register the Telegram webhook.

Full setup guide: [docs/SETUP.md](docs/SETUP.md)

## Register Telegram Webhook

After your n8n workflow is active, register the Telegram webhook:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook?url=<N8N_PRODUCTION_WEBHOOK_URL>"
```

Example webhook path:

```text
https://your-n8n-domain.com/webhook/tg-expense
```

## Usage

Send text:

```text
makan siang 35rb di warteg bahari
```

```text
grab ke kantor 78k
```

```text
internet rumah 450rb tagihan
```

Send a receipt photo:

```text
Upload a receipt image to the bot.
```

Expected bot reply:

```text
Pengeluaran dicatat!
Makan
Rp 35.000
Makan siang
Warteg Bahari
2026-04-03
```

Detailed usage examples: [docs/USAGE.md](docs/USAGE.md)

## Screenshots

These screenshots show a real workflow run with sensitive fields redacted where needed.

### Telegram Receipt Reply

![Telegram receipt reply](assets/screenshots/telegram-receipt-reply.png)

### Google Sheets Ledger

![Google Sheets ledger](assets/screenshots/google-sheets-ledger-redacted.png)

### n8n Workflow Canvas

![n8n workflow canvas](assets/screenshots/n8n-workflow-canvas.png)

## Categories

Default categories:

- Makan
- Transportasi
- Belanja
- Tagihan
- Kesehatan
- Hiburan
- Kafe
- Lainnya

Receipt photos for `Tagihan` and `Kesehatan` can be uploaded to Google Drive for archive purposes.

## Security

Before publishing or sharing your workflow:

- Rotate any exposed Telegram or Gemini keys.
- Do not add API keys directly into HTTP Request node URLs.
- Use n8n credentials or environment variables.
- Keep private Google Sheet and Drive IDs out of public examples when possible.
- Do not commit real n8n workflow exports that contain credentials.

Security notes: [SECURITY.md](SECURITY.md)

## Troubleshooting

Common issues:

- Bot does not reply
- Telegram webhook is not registered
- n8n workflow is inactive
- Chat ID is not whitelisted
- Gemini response is not valid JSON
- Google Sheets append fails
- Drive upload fails because there is no receipt photo

Troubleshooting guide: [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)

## Portfolio Demo Page

This repo includes a static demo page:

- `index.html`
- `style.css`
- `script.js`

Open `index.html` in a browser to view the portfolio presentation. The demo page uses mock data only and does not call Telegram, Gemini, Google Sheets, Google Drive, or n8n.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
