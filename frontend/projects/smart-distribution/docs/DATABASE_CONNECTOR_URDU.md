# Database Connector - Quick Start Guide

## Kya Hai Ye Feature?

Ye feature aapko bina coding ke external databases ya Google Sheets ko app se connect karne deta hai.

## Kaise Use Karein?

### 1. Admin Panel Mein Jao
- Admin Panel kholo
- Left sidebar mein "Database Connector" par click karo

### 2. Connection Type Choose Karo

**Option 1: Neon Database**
- Agar aapke paas PostgreSQL database hai (Neon)
- Connection string paste karo
- Format: `postgresql://user:password@host/database`

**Option 2: Google Sheets**
- Agar aap Google Sheet use karna chahte ho
- Sheet ka URL paste karo
- Format: `https://docs.google.com/spreadsheets/d/...`

### 3. Google Sheets Setup (Important!)

**Step 1: Sheet Ko Public Karo**
1. Apni Google Sheet kholo
2. Top right corner mein "Share" button par click karo
3. "Anyone with the link" select karo
4. Permission: "Viewer" rakho
5. "Copy link" par click karo

**Step 2: Sheet Structure**
```
| Name          | Phone      | Address        |
|---------------|------------|----------------|
| Ali Shop      | 0300123456 | Karachi        |
| Ahmed Store   | 0321654321 | Lahore         |
```
- Pehli row mein column names (headers) honi chahiye
- Data second row se start hona chahiye

### 4. Connect Karo
1. URL paste karo
2. "Connect" button dabao
3. Wait karo (2-3 seconds)
4. Success message aayega

### 5. Data Import Karo (Optional)
- Connected sheet se data directly database mein import kar sakte ho
- API endpoint use karo: `/api/admin/sheets-data`

## Example Google Sheet

Agar aap shops ka data store karna chahte ho:

```
| Name              | Owner Name    | Phone       | Address           |
|-------------------|---------------|-------------|-------------------|
| Al-Madina Store   | Ahmed Ali     | 0300123456  | Karachi, Saddar   |
| City Mart         | Hassan Khan   | 0321654321  | Lahore, Gulberg   |
| Metro Cash        | Bilal Ahmed   | 0333987654  | Islamabad, F-7    |
```

## Troubleshooting

### "Could not access sheet" Error
✅ Check: Sheet public hai ya nahi?
✅ Check: URL complete hai?
✅ Check: Sheet mein data hai?

### "Invalid URL format" Error
✅ Full URL paste karo (browser se copy karo)
✅ URL aise hona chahiye: `https://docs.google.com/spreadsheets/d/...`

## Features

✅ Automatic column detection
✅ Multiple sheets support
✅ Real-time data reading
✅ Secure connection storage
✅ No coding required

## Next Steps

1. ✅ Connection setup karo
2. ✅ Data verify karo
3. ✅ Import functionality use karo (agar chahiye)
4. ✅ Regular updates ke liye sheet edit karte raho

## Support

Koi problem ho to admin se contact karo ya documentation dekho:
- Full docs: `docs/DATABASE_CONNECTOR.md`

---

**Note:** Ye feature abhi development phase mein hai. Production use ke liye proper testing zaruri hai.
