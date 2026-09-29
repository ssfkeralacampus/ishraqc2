// ============================================
// CONFIGURATION - Replace with your values
// ============================================

// Replace with your Google Sheet IDs
const REGISTRATION_SHEET_ID = '1anIPJWcCReh9lNXSp4ofHIBRE-NQ-01mMDp1JdV3MW4';
const ATTENDANCE_SHEET_ID = '1LeSHDg6hIernzwQDP-Z_mltqsjkQlebjJbD1WOuKZ9A';

// Sheet names
const REGISTRATION_SHEET_NAME = 'Sheet8';
const ATTENDANCE_SHEET_NAME = 'Sheet1'; // Or whatever the sheet name is in your attendance spreadsheet

// Time restrictions (24-hour format)
const START_HOUR = 6;
const START_MINUTE = 15;
const END_HOUR = 7;
const END_MINUTE = 15;

// Column index for mobile number in Registration sheet (0-indexed)
const MOBILE_COLUMN_INDEX = 6; // Column G (7th column, 0-indexed = 6)

// ============================================
// MAIN FUNCTION - Handles POST requests
// ============================================

function doPost(e) {
  try {
    // Parse incoming data
    const data = JSON.parse(e.postData.contents);
    const mobile = data.mobile;

    // Validate mobile number
    if (!mobile || !/^[0-9]{10}$/.test(mobile)) {
      return createResponse(false, 'Invalid mobile number format', null);
    }

    // Check time restriction
    if (!isWithinAllowedTime()) {
      return createResponse(false, 'Access is only allowed between 6:15 AM and 7:15 AM', null);
    }

    // Check if user is registered and get their name
    const userName = getUserName(mobile);

    // Mark attendance (all users allowed)
    const marked = markAttendance(mobile);
    
    if (marked) {
      // Return success with user name (if found)
      return createResponse(true, 'Attendance marked successfully', userName);
    } else {
      return createResponse(false, 'Failed to mark attendance. Please try again.', null);
    }

  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return createResponse(false, 'Server error: ' + error.toString(), null);
  }
}

// ============================================
// HANDLE GET REQUESTS (with JSONP support)
// ============================================

function doGet(e) {
  try {
    let result;
    
    // Check if mobile parameter is provided
    if (e.parameter && e.parameter.mobile) {
      const mobile = e.parameter.mobile;
      
      // Validate mobile number
      if (!mobile || !/^[0-9]{10}$/.test(mobile)) {
        result = { success: false, message: 'Invalid mobile number format', userName: null };
      } else if (!isWithinAllowedTime()) {
        // Check time restriction
        result = { success: false, message: 'Access is only allowed between 6:15 AM and 7:15 AM', userName: null };
      } else {
        // Check if user is registered and get their name
        const userName = getUserName(mobile);

        // Mark attendance (all users allowed)
        const marked = markAttendance(mobile);
        
        if (marked) {
          result = { success: true, message: 'Attendance marked successfully', userName: userName };
        } else {
          result = { success: false, message: 'Failed to mark attendance. Please try again.', userName: null };
        }
      }
    } else {
      // Default response
      result = { success: true, message: 'Service is running', userName: null };
    }
    
    // Check if JSONP callback is provided
    const callback = e.parameter.callback;
    if (callback) {
      // Return JSONP response
      return ContentService
        .createTextOutput(callback + '(' + JSON.stringify(result) + ')')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    
    // Return regular JSON response
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error in doGet: ' + error.toString());
    const errorResult = { success: false, message: 'Server error: ' + error.toString(), userName: null };
    
    const callback = e.parameter.callback;
    if (callback) {
      return ContentService
        .createTextOutput(callback + '(' + JSON.stringify(errorResult) + ')')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    
    return ContentService
      .createTextOutput(JSON.stringify(errorResult))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================
// TIME CHECK FUNCTION
// ============================================

function isWithinAllowedTime() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // Convert times to minutes for easier comparison
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  const startTimeInMinutes = START_HOUR * 60 + START_MINUTE;
  const endTimeInMinutes = END_HOUR * 60 + END_MINUTE;
  
  return currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes <= endTimeInMinutes;
}

// ============================================
// GET USER NAME FROM REGISTRATION DATA
// ============================================

function getUserName(mobile) {
  try {
    const ss = SpreadsheetApp.openById(REGISTRATION_SHEET_ID);
    const registrationSheet = ss.getSheetByName(REGISTRATION_SHEET_NAME);
    
    if (!registrationSheet) {
      Logger.log('Registration sheet not found');
      return null;
    }

    const data = registrationSheet.getDataRange().getValues();
    
    // Column indices (0-indexed)
    const NAME_COLUMN_INDEX = 1; // Column B (Name)
    
    // Skip header row, start from index 1
    for (let i = 1; i < data.length; i++) {
      const rowMobile = String(data[i][MOBILE_COLUMN_INDEX]).trim();
      if (rowMobile === mobile) {
        const name = String(data[i][NAME_COLUMN_INDEX]).trim();
        return name || null;
      }
    }
    
    return null; // Not found in registration
  } catch (error) {
    Logger.log('Error in getUserName: ' + error.toString());
    return null;
  }
}

// ============================================
// REGISTRATION CHECK FUNCTION (Optional - kept for reference)
// ============================================

function isRegistered(mobile) {
  try {
    const ss = SpreadsheetApp.openById(REGISTRATION_SHEET_ID);
    const registrationSheet = ss.getSheetByName(REGISTRATION_SHEET_NAME);
    
    if (!registrationSheet) {
      Logger.log('Registration sheet not found');
      return false;
    }

    const data = registrationSheet.getDataRange().getValues();
    
    // Skip header row, start from index 1
    for (let i = 1; i < data.length; i++) {
      const rowMobile = String(data[i][MOBILE_COLUMN_INDEX]).trim();
      if (rowMobile === mobile) {
        return true;
      }
    }
    
    return false;
  } catch (error) {
    Logger.log('Error in isRegistered: ' + error.toString());
    return false;
  }
}

// ============================================
// ATTENDANCE MARKING FUNCTION
// ============================================

function markAttendance(mobile) {
  // Use lock to prevent race conditions when multiple users submit simultaneously
  const lock = LockService.getScriptLock();
  
  try {
    // Wait up to 30 seconds for lock
    lock.waitLock(30000);
    
    // Open the SEPARATE attendance spreadsheet
    const ss = SpreadsheetApp.openById(ATTENDANCE_SHEET_ID);
    let attendanceSheet = ss.getSheetByName(ATTENDANCE_SHEET_NAME);
    
    // Create attendance sheet if it doesn't exist
    if (!attendanceSheet) {
      attendanceSheet = ss.insertSheet(ATTENDANCE_SHEET_NAME);
      attendanceSheet.getRange('A1').setValue('Phone Number');
      SpreadsheetApp.flush();
    }

    const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    
    // Get current dimensions - FRESH READ
    const lastRow = attendanceSheet.getLastRow();
    const lastCol = attendanceSheet.getLastColumn();
    
    Logger.log('Last Row: ' + lastRow + ', Last Col: ' + lastCol);
    
    // Read the ENTIRE first row to get all headers
    let headers = [];
    if (lastCol >= 1) {
      headers = attendanceSheet.getRange(1, 1, 1, lastCol).getValues()[0];
    } else {
      headers = ['Phone Number']; // Default if sheet is empty
    }
    
    Logger.log('Headers read: ' + JSON.stringify(headers));
    Logger.log('Today: ' + today);
    
    // Search for today's date in headers
    let dateColumnIndex = -1;
    for (let col = 0; col < headers.length; col++) {
      const headerVal = headers[col];
      
      // Convert header to string in yyyy-MM-dd format (handles both Date objects and strings)
      let headerDateStr = '';
      if (headerVal instanceof Date) {
        headerDateStr = Utilities.formatDate(headerVal, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      } else {
        headerDateStr = String(headerVal).trim();
      }
      
      Logger.log('Comparing column ' + col + ': "' + headerDateStr + '" === "' + today + '"');
      if (headerDateStr === today) {
        dateColumnIndex = col;
        Logger.log('✓ FOUND existing date at column index: ' + dateColumnIndex);
        break;
      }
    }
    
    // If date column not found, create it
    if (dateColumnIndex === -1) {
      dateColumnIndex = lastCol; // Next column after the last one
      const newCol = dateColumnIndex + 1;
      Logger.log('✗ Date NOT found. Creating at column: ' + newCol);
      attendanceSheet.getRange(1, newCol).setValue(today);
      SpreadsheetApp.flush(); // Force write immediately
      Logger.log('Date column created at column: ' + newCol);
    } else {
      Logger.log('Using existing date column: ' + (dateColumnIndex + 1));
    }
    
    // Get all phone numbers in column A
    let phoneNumbers = [];
    if (lastRow > 1) {
      phoneNumbers = attendanceSheet.getRange(2, 1, lastRow - 1, 1).getValues().flat();
    }
    
    Logger.log('Phone numbers in sheet: ' + JSON.stringify(phoneNumbers));
    
    // Find if mobile number already exists
    let phoneRowIndex = -1;
    for (let i = 0; i < phoneNumbers.length; i++) {
      if (String(phoneNumbers[i]).trim() === mobile.trim()) {
        phoneRowIndex = i + 2;
        Logger.log('Found phone at row: ' + phoneRowIndex);
        break;
      }
    }
    
    // If phone doesn't exist, add it
    if (phoneRowIndex === -1) {
      phoneRowIndex = lastRow + 1;
      attendanceSheet.getRange(phoneRowIndex, 1).setValue(mobile);
      Logger.log('Added phone at new row: ' + phoneRowIndex);
    }
    
    // Mark attendance
    const attendanceCol = dateColumnIndex + 1;
    attendanceSheet.getRange(phoneRowIndex, attendanceCol).setValue('true');
    SpreadsheetApp.flush(); // Force write
    
    Logger.log('✓ Marked attendance: Row=' + phoneRowIndex + ', Col=' + attendanceCol);
    
    // Release lock
    lock.releaseLock();
    
    return true;
    
  } catch (error) {
    Logger.log('ERROR: ' + error.toString());
    Logger.log('Error stack: ' + error.stack);
    try {
      lock.releaseLock();
    } catch (e) {
      // Ignore
    }
    return false;
  }
}

// ============================================
// HELPER FUNCTION - Create JSON response
// ============================================

function createResponse(success, message, userName) {
  const output = {
    success: success,
    message: message,
    userName: userName || null
  };
  
  return ContentService
    .createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ============================================
// TEST FUNCTIONS (for debugging)
// ============================================

function testTimeCheck() {
  Logger.log('Current time check: ' + isWithinAllowedTime());
}

function testGetUserName() {
  const testMobile = '9876543210'; // Replace with a test number
  const name = getUserName(testMobile);
  Logger.log('User name for ' + testMobile + ': ' + (name || 'Not found'));
}

function testMarkAttendance() {
  const testMobile = '9876543210'; // Replace with a test number
  Logger.log('Attendance marked: ' + markAttendance(testMobile));
}

function testFullFlow() {
  const testData = {
    postData: {
      contents: JSON.stringify({ mobile: '9876543210' }) // Replace with a test number
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
