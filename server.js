const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userid TEXT NOT NULL,
            password TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating table:', err.message);
            }
        });
    }
});

// Routes
app.post('/login', (app_req, app_res) => {
    const { userid, password } = app_req.body;
    
    if (!userid || !password) {
        return app_res.status(400).send('User ID and Password are required.');
    }

    const query = `INSERT INTO users (userid, password) VALUES (?, ?)`;
    db.run(query, [userid, password], function(err) {
        if (err) {
            console.error('Error inserting data:', err.message);
            return app_res.status(500).send('Internal Server Error');
        }
        console.log(`User ${userid} logged in (ID: ${this.lastID})`);
        
        // Show success message with Islamic design (inline or redirect to a success page)
        app_res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Login Successful</title>
                <link rel="stylesheet" href="style.css">
                <style>
                    body { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #004d40; color: #d4af37; font-family: 'Outfit', sans-serif; text-align: center; }
                    .success-card { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); padding: 50px; border-radius: 20px; border: 2px solid #d4af37; box-shadow: 0 0 30px rgba(212, 175, 55, 0.3); }
                    h1 { margin-bottom: 20px; }
                    .icon { font-size: 50px; margin-bottom: 20px; }
                    a { color: #d4af37; text-decoration: none; border: 1px solid #d4af37; padding: 10px 20px; border-radius: 5px; transition: 0.3s; }
                    a:hover { background: #d4af37; color: #004d40; }
                </style>
            </head>
            <body>
                <div class="success-card">
                    <div class="icon">✨</div>
                    <h1>MashaAllah!</h1>
                    <p>Your credentials have been securely stored.</p>
                    <br>
                    <a href="/">Go Back</a>
                </div>
            </body>
            </html>
        `);
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
