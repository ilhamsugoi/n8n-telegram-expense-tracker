# Troubleshooting

## Bot Does Not Reply

Check:

- Workflow is active in n8n.
- Telegram webhook is registered.
- Production webhook URL is used, not the test URL.
- Bot token is correct.
- n8n is reachable from the internet.

Check webhook status:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getWebhookInfo"
```

## n8n Execution Does Not Start

Possible causes:

- Telegram webhook points to the wrong URL.
- The workflow is inactive.
- The webhook path does not match.
- n8n instance is behind a firewall or private network.

## User Is Blocked

The workflow checks Telegram chat ID.

Make sure your chat ID is included in:

```text
ALLOWED_CHAT_IDS
```

## Gemini Returns Invalid JSON

Improve the prompt:

- Ask for JSON only.
- Remove markdown.
- Define the exact schema.
- Define allowed categories.
- Add fallback behavior for missing date or store.

Recommended instruction:

```text
Return only valid JSON. Do not include markdown, comments, or explanation.
```

## Google Sheets Append Fails

Check:

- Google Sheets credential is connected.
- Spreadsheet ID is correct.
- Sheet tab name is correct.
- Header names match the workflow column mapping.
- Credential has access to the spreadsheet.

## Google Drive Upload Fails

Check:

- Google Drive credential is connected.
- Folder ID is correct.
- Credential has upload permission.
- The current item actually contains binary photo data.

Recommended workflow condition:

```text
sumber === "struk" AND kategori is Tagihan or Kesehatan
```

This avoids trying to upload a file for text-only expenses.

## Date Is Off by One Day

If the workflow uses JavaScript `toISOString()`, the date may follow UTC.

Use the intended timezone:

```text
Asia/Jakarta
```

In n8n, prefer timezone-aware formatting instead of raw UTC dates.

## Receipt Parsing Is Wrong

Common causes:

- Receipt photo is blurry.
- Total amount is cropped.
- Receipt has multiple totals.
- OCR prompt does not specify the expected output.

Improve by asking Gemini to return only:

```json
{
  "tanggal": "YYYY-MM-DD",
  "nominal": 0,
  "kategori": "Makan",
  "deskripsi": "",
  "toko": ""
}
```

