// Vercel Serverless Function to relay requests to Google Apps Script
// This bypasses mobile network blocks

export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Your Google Apps Script URL
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwvraxLZt3G3bGtw5jrXpgcTwDS3EVbREfcVb3SHQPMhUlrQdJuarJiRia1Uqw9xnLXkA/exec';

    // Get mobile number from query or body
    let mobile;
    if (req.method === 'GET' && req.query) {
      mobile = req.query.mobile;
    } else if (req.method === 'POST' && req.body) {
      mobile = req.body.mobile;
    }

    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: 'Mobile number is required',
        userName: null
      });
    }

    // Validate mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mobile number format',
        userName: null
      });
    }

    // Call Google Apps Script
    const url = `${APPS_SCRIPT_URL}?mobile=${mobile}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow'
    });

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message,
      userName: null
    });
  }
}
