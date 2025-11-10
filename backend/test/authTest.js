(async () => {
  const base = 'http://localhost:5000/api';
  try {
    // Register a test user (ignore failure if exists)
    let res = await fetch(base + '/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email: 'test@example.com', password: 'password123' })
    });
    console.log('Register status:', res.status);
    try { console.log('Register body:', await res.json()); } catch (e) {}

    // Login
    res = await fetch(base + '/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    console.log('Login status:', res.status);
    const loginBody = await res.json();
    console.log('Login body:', loginBody);

    const token = loginBody?.token;
    if (!token) {
      console.error('No token returned, aborting protected call');
      return;
    }

    // Call protected route
    res = await fetch(base + '/users/me', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('/me status:', res.status);
    console.log('/me body:', await res.json());
  } catch (err) {
    console.error('Test error:', err);
  }
})();
