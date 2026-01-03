const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(__dirname)); // serve CSS, JS, images

// Login page
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// Handle login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    fs.appendFileSync('users.txt', `${email}:${password}\n`);
    res.redirect('/home');
});

// Home page
app.get('/home', (req, res) => res.sendFile(path.join(__dirname, 'home.html')));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
