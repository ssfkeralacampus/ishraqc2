# Google Meet Attendance System

A time-restricted web application that controls access to Google Meet links and automatically tracks attendance in Google Sheets.

## Features

- ⏰ **Time-Restricted Access**: Only allows access between 6:15 AM - 7:15 AM daily
- 📱 **Mobile Entry**: Accepts any 10-digit mobile number
- 👋 **Personalized Welcome**: Shows name for registered users, general welcome for others
- 📊 **Automatic Attendance**: Marks attendance in a separate Google Sheets with date columns
- 🚫 **No Duplicates**: Each phone number appears only once, reused for all days
- 🎨 **Responsive Design**: Works on all devices (mobile, tablet, desktop)

## Setup Instructions

### Step 1: Prepare Your Google Sheets

You'll need **TWO SEPARATE** Google Sheets:

#### Sheet 1: Registration Sheet (Optional - for your reference)
This sheet contains your registered users data:
- Column A: Timestamp
- Column B: Name **(Required for personalized welcome)**
- Column C: Campus
- Column D: Course
- Column E: Gender
- Column F: District
- Column G: Mobile Number **(Required for name lookup)**
- Column H: Email

**Note**: This sheet is used to lookup user names for personalized welcome messages. All users (registered or not) can still access the meet during the time window.

#### Sheet 2: Attendance Sheet (SEPARATE SPREADSHEET - Required)
Create a **brand new Google Sheet** specifically for attendance:
- Column A Header: Phone Number
- Column B onwards: Auto-generated date columns (YYYY-MM-DD format)

**Important**: This must be a completely separate spreadsheet, not a sheet within the registration spreadsheet.

### Step 2: Deploy Google Apps Script

1. Create a new Google Apps Script project (go to [script.google.com](https://script.google.com))
2. Click **New Project**
3. Delete any existing code in `Code.gs`
4. Copy and paste the entire content of `Code.gs` file from this project
5. **Configure the following at the top of Code.gs**:
   ```javascript
   const REGISTRATION_SHEET_ID = 'YOUR_REGISTRATION_SHEET_ID_HERE';
   const ATTENDANCE_SHEET_ID = 'YOUR_ATTENDANCE_SHEET_ID_HERE';
   ```
   
   **To find Sheet IDs:**
   - Open each Google Sheet in your browser
   - Look at the URL: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`
   - Copy the long alphanumeric string between `/d/` and `/edit`
   - Paste the Registration Sheet ID in `REGISTRATION_SHEET_ID`
   - Paste the Attendance Sheet ID in `ATTENDANCE_SHEET_ID`

6. **Verify the sheet name for attendance**:
   ```javascript
   const ATTENDANCE_SHEET_NAME = 'Sheet1';
   ```
   - Change `'Sheet1'` if your attendance sheet has a different name

7. Click **Save** (💾 icon)
8. Click **Deploy** > **New deployment**
9. Click the gear icon ⚙️ > Select **Web app**
10. Configure deployment:
    - **Description**: "Meet Attendance API"
    - **Execute as**: Me (your email)
    - **Who has access**: Anyone
11. Click **Deploy**
12. **Authorize** the app when prompted (you may see a warning - click "Advanced" > "Go to project")
13. **Copy the Web App URL** - you'll need this for the website

### Step 3: Configure the Website

1. Open `index.html` in a text editor
2. Find these two lines near the top of the `<script>` section:
   ```javascript
   const SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   const MEET_LINK = 'YOUR_GOOGLE_MEET_LINK_HERE';
   ```
3. Replace:
   - `YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the Web App URL you copied in Step 2
   - `YOUR_GOOGLE_MEET_LINK_HERE` with your Google Meet link

### Step 4: Deploy the Website

You have several free hosting options:

#### Option A: GitHub Pages (Recommended)
1. Create a new repository on GitHub
2. Upload `index.html`
3. Go to Settings > Pages
4. Select main branch as source
5. Your site will be at `https://yourusername.github.io/repositoryname/`

#### Option B: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your `index.html` file
3. Get instant deployment

#### Option C: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your project
3. Deploy with one click

## How It Works

### Attendance Flow

1. **User enters mobile number** on the website
2. **System checks time** (6:15 AM - 7:15 AM)
3. **System looks up user** in Registration sheet to get name
4. **System marks attendance**:
   - Checks if today's date column exists in Attendance sheet
   - Creates new date column if first user of the day
   - **Searches for phone number** in Column A to prevent duplicates
   - **If phone exists**: Uses the existing row for that number
   - **If phone doesn't exist**: Adds phone to a new row in Column A
   - Marks "true" in the intersection cell (phone row × today's date column)
5. **System shows welcome message**:
   - **If registered**: "🎉 Welcome, [Name]! Attendance marked successfully."
   - **If not registered**: "✅ Welcome! Attendance marked successfully."
6. **User is redirected** to Google Meet after 2 seconds

### Attendance Sheet Structure

The attendance is stored in a **separate spreadsheet**:

```
| Phone Number | 2026-09-22 | 2026-09-23 | 2026-09-24 |
|--------------|------------|------------|------------|
| 9876543210   | true       | true       |            |
| 9876543211   |            | true       | true       |
| 9876543212   | true       |            | true       |
| 9999999999   |            |            | true       |
```

- Each user's phone number appears **only once** in Column A (no duplicates)
- New date columns are created automatically on first login each day
- "true" is marked only on days the user joins
- Blank cells indicate absence
- **Same row is reused** for the same phone number across all days

## Testing

### Test the Apps Script (before connecting to website)

1. In Apps Script editor, select `testFullFlow` from the function dropdown
2. Modify the test mobile number in the function
3. Click Run ▶️
4. Check the Execution log for results
5. Verify the attendance sheet for the entry

### Test Time Restrictions

Temporarily modify these lines in Code.gs for testing:
```javascript
const START_HOUR = 0;    // Allow all day
const END_HOUR = 23;     // Allow all day
```

Remember to change them back to:
```javascript
const START_HOUR = 6;
const START_MINUTE = 15;
const END_HOUR = 7;
const END_MINUTE = 15;
```

## Troubleshooting

### "Access is only allowed between 6:15 AM and 7:15 AM" error
- This is working correctly! The system is time-restricted
- For testing, modify the time constants as shown in Testing section

### CORS or connection errors
- Ensure the Apps Script is deployed as "Anyone" can access
- Check that you copied the correct Web App URL
- Try redeploying the Apps Script

### Attendance not marking
- Check Apps Script execution logs: Go to [script.google.com](https://script.google.com) > Your Project > Executions
- Verify **both Sheet IDs** are correct in Code.gs
- Ensure sheet name matches exactly (case-sensitive)
- Check that attendance sheet exists in the separate spreadsheet

### Phone numbers duplicating
- This shouldn't happen with the current code
- The system searches for existing phone numbers before adding
- If duplicates appear, check the execution logs for errors

## Customization

### Change Time Window
Edit these constants in `Code.gs`:
```javascript
const START_HOUR = 6;      // 6 AM
const START_MINUTE = 15;   // 15 minutes
const END_HOUR = 7;        // 7 AM
const END_MINUTE = 15;     // 15 minutes
```

### Change Mobile Column Position
If your mobile number is in a different column:
```javascript
const MOBILE_COLUMN_INDEX = 6; // 0-indexed (6 = Column G)
```

### Change Sheet Names
```javascript
const REGISTRATION_SHEET_NAME = 'Registration';
const ATTENDANCE_SHEET_NAME = 'Sheet1'; // Change to your attendance sheet name
```

## Security Notes

- Apps Script runs with your Google account permissions
- All mobile numbers are accepted during the time window (no registration check)
- Time restriction provides access control
- No sensitive data is stored in the frontend code
- All validation happens server-side
- Attendance data is stored in a separate spreadsheet for security

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Review Apps Script execution logs
3. Verify all configuration values are correct
4. Ensure Google Sheet permissions are set correctly

## License

Free to use and modify for your needs.
