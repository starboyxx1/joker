const http = require('http');

const data = new URLSearchParams();
data.append('userid', 'Mustafa');
data.append('password', 'Islam@2024');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': Buffer.byteLength(data.toString())
  }
};

const app_req = http.request(options, (app_res) => {
  let body = '';
  app_res.on('data', (chunk) => body += chunk);
  app_res.on('end', () => {
    console.log('Response Status:', app_res.statusCode);
    console.log('Response Body:', body.includes('MashaAllah!') ? 'Success Message Found' : 'Fail');
  });
});

app_req.on('error', (e) => {
  console.error(`problem with request: ${e.message}`);
});

app_req.write(data.toString());
app_req.end();
