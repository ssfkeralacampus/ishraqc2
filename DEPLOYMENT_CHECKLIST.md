# Deployment Checklist

Use this checklist to ensure proper setup of your Google Meet Attendance System.

## ☑️ Pre-Deployment Checklist

### Google Sheet Setup
- [ ] Created TWO separate Google Sheets:
  - [ ] **Registration Sheet** (optional for your records):
    - Headers: Timestamp, Name, Campus, Course, Gender, District, Mobile Number, Email
  - [ ] **Attendance Sheet** (required - separate spreadsheet):
    - Column A Header: "Phone Number"
    - This will be auto-populated with phone numbers and dates
- [ ] Copied Registration Sheet ID from URL (between `/d/` and `/edit`)
- [ ] Copied Attendance Sheet ID from URL (between `/d/` and `/edit`)
- [ ] Noted the sheet name in the Attendance spreadsheet (default: "Sheet1")

### Apps Script Deployment
- [ ] Created new Apps Script project at script.google.com (NOT from Extensions menu)
- [ ] Pasted Code.gs content
- [ ] Updated configuration with BOTH Sheet IDs:
  - [ ] `REGISTRATION_SHEET_ID = 'your_registration_sheet_id'`
  - [ ] `ATTENDANCE_SHEET_ID = 'your_attendance_sheet_id'`
- [ ] Verified attendance sheet name matches:
  - [ ] `ATTENDANCE_SHEET_NAME = 'Sheet1'` (or your actual sheet name)
- [ ] Saved the script
- [ ] Deployed as Web App:
  - [ ] Description: "Meet Attendance API"
  - [ ] Execute as: Me
  - [ ] Who has access: Anyone
- [ ] Authorized the app (clicked through security warnings)
- [ ] Copied Web App URL

### Website Configuration
- [ ] Opened index.html
- [ ] Replaced `YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with actual Web App URL
- [ ] Replaced `YOUR_GOOGLE_MEET_LINK_HERE` with actual Google Meet link
- [ ] Saved the file

### Website Deployment
- [ ] Chosen hosting platform (GitHub Pages / Netlify / Vercel)
- [ ] Deployed index.html
- [ ] Noted the public URL

## ☑️ Testing Checklist

### Initial Testing (Apps Script)
- [ ] In Apps Script, ran `testMarkAttendance()` function
  - [ ] Updated test mobile number
  - [ ] Checked ATTENDANCE SHEET (separate spreadsheet) for new entry
  - [ ] Verified phone number added to Column A
  - [ ] Verified today's date created as column header
  - [ ] Verified "true" marked in correct cell
- [ ] Tested with a different phone number
  - [ ] Verified it was added to a new row (no duplicates)
- [ ] Tested with the SAME phone number again
  - [ ] Verified it used the SAME ROW (no duplicate phone numbers)

### Time Testing (Optional for Development)
- [ ] Temporarily changed time restrictions for testing:
  ```javascript
  const START_HOUR = 0;
  const END_HOUR = 23;
  ```
- [ ] Saved and redeployed
- [ ] Remember to restore correct times before production!

### End-to-End Testing
- [ ] Opened website URL in browser
- [ ] Entered any 10-digit mobile number
- [ ] Clicked "Join Meeting"
- [ ] Verified success message appeared
- [ ] Verified redirect to Google Meet occurred
- [ ] Checked ATTENDANCE SHEET (separate spreadsheet):
  - [ ] Phone number added/found in Column A
  - [ ] Today's date in header row
  - [ ] "true" marked in intersection
- [ ] Tested SAME number again:
  - [ ] Should use SAME ROW (no duplicate phone number)
  - [ ] Should still mark "true" for today
- [ ] Tested DIFFERENT number:
  - [ ] Should create NEW ROW
  - [ ] No duplicates in Column A

### Time Restriction Testing
- [ ] Restored correct time settings:
  ```javascript
  const START_HOUR = 6;
  const START_MINUTE = 15;
  const END_HOUR = 7;
  const END_MINUTE = 15;
  ```
- [ ] Redeployed Apps Script
- [ ] Tested access outside time window (should show time restriction message)

### Error Handling Testing
- [ ] Tested with invalid mobile number (less than 10 digits)
  - [ ] Should show validation error
- [ ] Tested with non-numeric characters
  - [ ] Should auto-remove non-numeric characters
- [ ] Verified no duplicate phone numbers in Attendance sheet Column A

## ☑️ Post-Deployment Checklist

### Documentation
- [ ] Shared website URL with users
- [ ] Shared access hours (6:15 AM - 7:15 AM)
- [ ] Provided registration link/form if needed
- [ ] Noted support contact for issues

### Monitoring
- [ ] Checked Apps Script executions log after first day
- [ ] Verified attendance data is being recorded in SEPARATE attendance spreadsheet
- [ ] Verified NO duplicate phone numbers in Attendance sheet Column A
- [ ] Verified same phone numbers use the same row across different days
- [ ] Verified dates are creating correctly (YYYY-MM-DD format)

### Security
- [ ] Confirmed Apps Script deployment is "Anyone" access
- [ ] Verified Web App URL is using HTTPS
- [ ] Ensured BOTH Sheet IDs are not exposed in frontend code (✓ already handled)
- [ ] Reviewed Apps Script permissions
- [ ] Confirmed attendance data is in SEPARATE spreadsheet

## 📝 Configuration Values Record

Fill this out for your reference:

```
Registration Sheet ID: _________________________________

Attendance Sheet ID: _________________________________

Web App URL: _________________________________

Website URL: _________________________________

Google Meet Link: _________________________________

Registration Sheet Name: Registration

Attendance Sheet Name: Sheet1 (or your custom name)

Mobile Column Index: 6 (Column G)

Access Hours: 6:15 AM - 7:15 AM
```

## 🔄 Regular Maintenance

### Daily
- [ ] Monitor attendance sheet for any anomalies
- [ ] Check for any error reports from users

### Weekly
- [ ] Review Apps Script execution logs
- [ ] Verify data integrity in sheets

### As Needed
- [ ] Update registration data
- [ ] Adjust time windows if needed
- [ ] Update Google Meet link
- [ ] Redeploy Apps Script if configuration changes

## 🆘 Emergency Procedures

### If users cannot access:
1. Check current time is within 6:15-7:15 AM
2. Verify Google Meet link is valid
3. Check Apps Script executions for errors
4. Verify Sheet ID is correct

### If attendance not marking:
1. Check Apps Script execution logs
2. Verify BOTH sheet IDs are correct (Registration and Attendance)
3. Ensure attendance sheet name is correct
4. Check that you're looking at the correct SEPARATE attendance spreadsheet
5. Verify sheet permissions

### Quick Fix - Redeploy Apps Script:
1. Make any minor change to Code.gs (add a comment)
2. Save
3. Deploy > Manage deployments
4. Click edit (pencil icon) on active deployment
5. Version: New version
6. Deploy

---

**Status**: [ ] Ready for Production [ ] In Testing [ ] Not Yet Configured

**Last Updated**: _________________

**Updated By**: _________________
