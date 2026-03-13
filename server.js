const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));


app.use(express.static('public'));


app.post('/submit-name', (req, res) => {
    const name = req.body.username;
    
    res.redirect(`/display.html?name=${encodeURIComponent(name)}`);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});