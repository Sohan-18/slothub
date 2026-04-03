// Test script to verify API endpoints work
async function testAuthAPIs() {
  const baseURL = 'http://localhost:3001';
  
  console.log('Testing Registration...');
  try {
    const registerResponse = await fetch(`${baseURL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'testpass123',
        role: 'ADMIN'
      })
    });
    
    const registerData = await registerResponse.text();
    console.log('Register Response Status:', registerResponse.status);
    console.log('Register Response:', registerData);
  } catch (error) {
    console.error('Registration Error:', error);
  }
  
  console.log('\nTesting Login...');
  try {
    const loginResponse = await fetch(`${baseURL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'testpass123'
      })
    });
    
    const loginData = await loginResponse.text();
    console.log('Login Response Status:', loginResponse.status);
    console.log('Login Response:', loginData);
  } catch (error) {
    console.error('Login Error:', error);
  }
}

// For browser testing, uncomment this:
// testAuthAPIs();

// For Node.js testing, use this:
if (typeof window === 'undefined') {
  const fetch = require('node-fetch');
  testAuthAPIs();
}
