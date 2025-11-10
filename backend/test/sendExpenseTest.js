(async () => {
  const base = 'http://localhost:5000/api';
  try {
    // login to get token (assumes test user exists)
    let res = await fetch(base + '/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const login = await res.json();
    const token = login.token;
    console.log('token:', !!token);

    const expense = {
      title: 'Test expense',
      amount: 12.34,
      date: new Date().toISOString(),
      category: 'Food',
      notes: 'from automated test'
    };

    res = await fetch(base + '/expense', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(expense)
    });
    console.log('status:', res.status);
    console.log(await res.json());
  } catch (err) {
    console.error(err);
  }
})();
