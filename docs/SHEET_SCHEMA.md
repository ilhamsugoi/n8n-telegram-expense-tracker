# Google Sheets Schema

Create a Google Sheet with a tab named:

```text
Sheet1
```

Add this header row:

| Column | Type | Example | Description |
| --- | --- | --- | --- |
| Tanggal | Date | `2026-04-03` | Expense date in `YYYY-MM-DD` format |
| Nominal | Number | `35000` | Expense amount as an integer |
| Kategori | Text | `Makan` | Expense category |
| Deskripsi | Text | `Makan siang` | Short description |
| Toko | Text | `Warteg Bahari` | Store or merchant name |
| Sumber | Text | `teks` or `struk` | Input source |
| Oleh | Text | `Kamu` | User label mapped from Telegram chat ID |
| Chat ID | Text | `123456789` | Telegram chat ID |
| Foto Struk | URL | Google Drive link | Receipt archive link, if available |

## Default Categories

```text
Makan
Transportasi
Belanja
Tagihan
Kesehatan
Hiburan
Kafe
Lainnya
```

## Recommended Formatting

- Format `Tanggal` as date.
- Format `Nominal` as Indonesian Rupiah.
- Freeze the header row.
- Add filters to the header row.
- Create pivot tables or charts for monthly summaries.

## Optional Columns

You can add these columns if you want more reporting detail:

| Column | Description |
| --- | --- |
| Bulan | Month key, for example `2026-04` |
| Tahun | Year |
| Metode Bayar | Cash, debit, credit card, e-wallet |
| Catatan | Manual note |
| Confidence | AI parsing confidence if you add that to the prompt |

