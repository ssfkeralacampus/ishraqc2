// Vercel Serverless Function - works in both Node.js and Edge runtime
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle OPTIONS preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    // Your Google Apps Script URL
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby_xZH4Q-yTfGOrILRiYVNoAG1dLij3qxUz9fkqTi5QhLTc2INhg3bZ-Z21CioPwCs3sA/exec';

    // Get mobile number from query string or body
    let mobile;
    if (req.method === 'GET') {
      mobile = req.query.mobile;
    } else if (req.method === 'POST') {
      mobile = req.body?.mobile || JSON.parse(req.body || '{}').mobile;
    }

    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: 'Mobile number is required',
        userName: null
      });
    }

    // Validate mobile number (10 digits)
    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mobile number format. Must be 10 digits.',
        userName: null
      });
    }

    // Call Google Apps Script with mobile number
    const scriptUrl = `${APPS_SCRIPT_URL}?mobile=${encodeURIComponent(mobile)}`;
    console.log('Calling Apps Script:', scriptUrl);
    
    const scriptResponse = await fetch(scriptUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!scriptResponse.ok) {
      throw new Error(`Apps Script returned ${scriptResponse.status}`);
    }

    const data = await scriptResponse.json();
    console.log('Apps Script response:', data);

    return res.status(200).json(data);

  } catch (error) {
    console.error('Error in API:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message,
      userName: null
    });
  }
}
