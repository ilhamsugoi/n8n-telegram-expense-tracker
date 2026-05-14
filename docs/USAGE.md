# Usage Guide

After setup, use Telegram as the input interface for your expense tracker.

## Text Expenses

Send a simple message:

```text
makan siang 35rb di warteg bahari
```

```text
grab ke kantor 78k
```

```text
kopi 28rb di fore
```

```text
internet rumah 450rb tagihan
```

The workflow asks Gemini to extract:

- Date
- Amount
- Category
- Description
- Store or merchant

## Receipt Photos

Send a receipt photo to the bot. The workflow will:

1. Get the Telegram file path.
2. Download the photo.
3. Send the image to Gemini OCR.
4. Parse the response into expense JSON.
5. Save the result to Google Sheets.

If the category is `Tagihan` or `Kesehatan`, the workflow can also upload the photo to Google Drive.

## Amount Shortcuts

Supported shorthand examples:

```text
35rb = 35000
35k = 35000
1.2jt = 1200000
```

## Expected Bot Replies

For text:

```text
Pengeluaran dicatat!
Makan
Rp 35.000
Makan siang
Warteg Bahari
2026-04-03
```

For receipt:

```text
Struk berhasil dibaca!
Belanja
Rp 182.500
Groceries bulanan
Superindo
2026-04-03
```

## Recommended Commands

You can extend the workflow to support command-style messages:

```text
/help
/summary today
/summary month
/categories
```

These commands are not required for the base workflow, but they are useful improvements.

## Tips for Better Parsing

- Include the amount clearly.
- Include the merchant if you know it.
- Mention the category if the expense may be ambiguous.
- Use clear receipt photos with the total visible.
- Avoid sending multiple unrelated expenses in one message unless your prompt supports line-item extraction.

