Ethical Hacking Report
Week 5 - Security Testing

 1. SQL Injection Test
- Vulnerable URL:http://localhost:3000/api/user?id=1 OR 1=1
- Result: All users data exposed
- Fix Applied:Prepared statements used in /api/safeuser route
- **Status: FIXED 
 2. CSRF Attack Test
- Vulnerable Route: /api/transfer (POST)
- Result: Without CSRF token, request rejected
- Fix Applied: csurf middleware implemented
- Status: FIXED 

 3. Rate Limiting Test
- Route: /api/
- Result: After 100 requests, access blocked
- Fix Applied: express-rate-limit implemented
- Status:FIXED 