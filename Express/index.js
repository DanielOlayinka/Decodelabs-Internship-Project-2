const express = require('express');
const app = express();
const PORT = 3000;
const movies = require('./db/movies');

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.get('./api/movies', (req, res) => {
    res.status(200).json({movies});
});


app.all('*', (req, res) => {
    res.status(404).send('Error page');
});

app.get('/aboutus', (req, res) => {
    res.redirect('/about');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`, "process");
});