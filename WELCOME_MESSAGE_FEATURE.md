# Welcome Message Feature

## Overview

The system now displays personalized welcome messages based on whether the user is registered in your database.

## How It Works

### For Registered Users
1. User enters mobile number: `9876543210`
2. System finds this number in Registration sheet
3. System retrieves the name from Column B (Name column)
4. Displays: **"🎉 Welcome, John Doe! Attendance marked successfully. Redirecting to Meet..."**
5. Redirects to Google Meet after 2 seconds

### For Non-Registered Users
1. User enters mobile number: `9999999999`
2. System doesn't find this number in Registration sheet
3. Displays: **"✅ Welcome! Attendance marked successfully. Redirecting to Meet..."**
4. Redirects to Google Meet after 2 seconds

## Important Notes

✅ **All users can still join** - Registration is NOT required for access  
✅ **Attendance is marked for everyone** - Registered or not  
✅ **Name lookup is optional** - System works even if Registration sheet is empty  
✅ **No errors for missing data** - Gracefully handles missing names or sheets

## Visual Examples

### Registered User Flow
```
┌─────────────────────────────────────────┐
│  User enters: 9876543210                │
│  ↓                                      │
│  System checks Registration sheet       │
│  ↓                                      │
│  Found: Name = "Sarah Khan"             │
│  ↓                                      │
│  Shows: "🎉 Welcome, Sarah Khan!        │
│          Attendance marked successfully.│
│          Redirecting to Meet..."        │
│  ↓                                      │
│  Redirects to Google Meet (2 seconds)   │
└─────────────────────────────────────────┘
```

### Non-Registered User Flow
```
┌─────────────────────────────────────────┐
│  User enters: 9999999999                │
│  ↓                                      │
│  System checks Registration sheet       │
│  ↓                                      │
│  Not Found                              │
│  ↓                                      │
│  Shows: "✅ Welcome!                    │
│          Attendance marked successfully.│
│          Redirecting to Meet..."        │
│  ↓                                      │
│  Redirects to Google Meet (2 seconds)   │
└─────────────────────────────────────────┘
```

## Registration Sheet Requirements

For personalized welcome to work, ensure your Registration sheet has:

| Column | Header         | Purpose                              | Required for Welcome |
|--------|----------------|--------------------------------------|---------------------|
| A      | Timestamp      | Registration date/time               | No                  |
| B      | Name           | **User's full name**                 | **YES** ✅          |
| C      | Campus         | Campus name                          | No                  |
| D      | Course         | Course name                          | No                  |
| E      | Gender         | Gender                               | No                  |
| F      | District       | District                             | No                  |
| G      | Mobile Number  | **10-digit phone number**            | **YES** ✅          |
| H      | Email          | Email address                        | No                  |

### Critical Columns for Welcome Feature:
- **Column B (Name)**: Must contain the user's name
- **Column G (Mobile Number)**: Must contain the 10-digit phone number

## Code Configuration

### In Code.gs
The system uses these constants:
```javascript
const MOBILE_COLUMN_INDEX = 6;  // Column G (0-indexed)
const NAME_COLUMN_INDEX = 1;    // Column B (0-indexed)
```

⚠️ **Important**: If your Name or Mobile Number columns are in different positions, you must update these indices.

### Column Index Reference (0-indexed):
- Column A = 0
- Column B = 1 ← Name (default)
- Column C = 2
- Column D = 3
- Column E = 4
- Column F = 5
- Column G = 6 ← Mobile Number (default)
- Column H = 7

## Testing the Feature

### Test 1: Registered User
1. Add test data to Registration sheet:
   - Mobile Number (Column G): `9876543210`
   - Name (Column B): `Test User`
2. Run `testGetUserName()` function in Apps Script
3. Expected log: `User name for 9876543210: Test User`
4. Access website with this number during allowed time
5. Expected message: `🎉 Welcome, Test User! Attendance marked successfully.`

### Test 2: Non-Registered User
1. Use a mobile number NOT in Registration sheet: `9999999999`
2. Access website with this number during allowed time
3. Expected message: `✅ Welcome! Attendance marked successfully.`

### Test 3: Registered User with Missing Name
1. Add to Registration sheet:
   - Mobile Number (Column G): `8888888888`
   - Name (Column B): *(leave blank)*
2. Access website with this number
3. Expected message: `✅ Welcome! Attendance marked successfully.` (falls back to generic)

## Troubleshooting

### Name not showing for registered user?
**Check:**
- [ ] Mobile number in Registration sheet matches exactly (no spaces)
- [ ] Name exists in Column B of Registration sheet
- [ ] `MOBILE_COLUMN_INDEX = 6` (Column G)
- [ ] `NAME_COLUMN_INDEX = 1` (Column B)
- [ ] Registration Sheet ID is correct in Code.gs
- [ ] Registration Sheet Name matches: `'Registration'`

### Everyone getting generic welcome?
**Check:**
- [ ] Registration sheet exists in the Registration spreadsheet
- [ ] `REGISTRATION_SHEET_ID` is correct
- [ ] Names are in Column B (not another column)
- [ ] Apps Script execution logs for errors

### Check Execution Logs:
1. Go to [script.google.com](https://script.google.com)
2. Open your project
3. Click "Executions" on the left
4. Check for errors in `getUserName` function

## API Response Structure

### Success Response (Registered User)
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "userName": "John Doe"
}
```

### Success Response (Non-Registered User)
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "userName": null
}
```

### Error Response
```json
{
  "success": false,
  "message": "Access is only allowed between 6:15 AM and 7:15 AM",
  "userName": null
}
```

## Customization

### Change Welcome Messages

Edit `index.html`, find this section:
```javascript
if (data.userName) {
    // Registered user message
    welcomeMessage = `🎉 Welcome, ${data.userName}! Attendance marked successfully.`;
} else {
    // Non-registered user message
    welcomeMessage = '✅ Welcome! Attendance marked successfully.';
}
```

#### Example Customizations:

**More Casual:**
```javascript
if (data.userName) {
    welcomeMessage = `👋 Hey ${data.userName}! You're all set.`;
} else {
    welcomeMessage = '👋 Hey there! You're all set.';
}
```

**More Formal:**
```javascript
if (data.userName) {
    welcomeMessage = `Good morning, ${data.userName}. Your attendance has been recorded.`;
} else {
    welcomeMessage = 'Good morning. Your attendance has been recorded.';
}
```

**Include Time:**
```javascript
const now = new Date().toLocaleTimeString();
if (data.userName) {
    welcomeMessage = `🎉 Welcome, ${data.userName}! Logged in at ${now}`;
} else {
    welcomeMessage = `✅ Welcome! Logged in at ${now}`;
}
```

### Change Redirect Delay

Find this line in `index.html`:
```javascript
setTimeout(() => {
    window.location.href = MEET_LINK;
}, 2000);  // ← Change 2000 to milliseconds you want (1000 = 1 second)
```

## Benefits

1. **Better User Experience**: Personalized greeting makes users feel recognized
2. **Confirmation**: Users know they're using the correct phone number
3. **Professional**: Shows attention to detail
4. **Flexible**: Works for both registered and non-registered users
5. **No Blocking**: Never prevents access, only enhances experience

---

**The feature is fully implemented and ready to use! Make sure your Registration sheet has names in Column B for best experience.**
